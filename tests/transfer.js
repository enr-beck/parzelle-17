"use strict";
/* Spielstand mitnehmen: Datei auf einem Gerät erzeugen, auf einem anderen einlesen, falsche Dateien ablehnen. */
const fs = require("fs"), os = require("os"), path = require("path");
const { chromium, PAGE_URL, ok, finish, newPage, start, press, image, dialogShown } = require("./helpers");

const KEYS = ["parzelle17.week.v2", "parzelle17.season.v2", "parzelle17.records.v2"];
const stored = page => page.evaluate(keys => keys.map(k => JSON.parse(localStorage.getItem(k))), KEYS);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const title = page => page.textContent("#dialog-title");
const startScreen = page => page.waitForFunction(() => parzelle17.startScreen);
const option = async (page, text) => { await page.waitForTimeout(200); await page.locator("#dialog-options button", { hasText: text }).click(); };
const openTransfer = async page => { await page.waitForTimeout(200); await page.getByRole("button", { name: "Gerät wechseln" }).click(); await dialogShown(page); };
async function choose(page, file) { // Datei über den echten Auswahldialog
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), option(page, "Spielstand einlesen")]); await chooser.setFiles(file);
  await page.waitForFunction(() => document.getElementById("dialog-title").textContent !== "Umzug der Akte");
}
const textFile = (content, name = "test.txt") => ({ name, mimeType: "text/plain", buffer: Buffer.from(typeof content === "string" ? content : JSON.stringify(content)) });

/* Ein Gerät mit laufender Woche, laufender Saison und gefülltem Ordner */
async function usedDevice(browser) {
  const page = await newPage(browser, "Rechner"); await dialogShown(page); await press(page, "1"); await press(page, "1");
  await page.evaluate(() => { const s = parzelle17.state; s.day = 4; s.money = 41; s.fields[3] = { soil: "tilled", crop: "tomato", growth: 2 }; s.futureField = { x: 1 };
    parzelle17.records.weeks.push({ outcome: Object.keys(TEXTS.outcomes)[0], rules: [["red", true]], violations: 0, harvest: 12, money: 30 }); parzelle17.records.futureRegister = ["Knopf"];
    addEventListener("pagehide", () => localStorage.setItem("parzelle17.records.v2", JSON.stringify(parzelle17.records))); });
  await page.reload(); await start(page, "season"); await dialogShown(page); await press(page, "1");
  await page.evaluate(() => { const s = parzelle17.state; s.season.week = 3; s.season.unlocked = ["carrot", "gnome"]; s.day = 5; s.money = 88; });
  await page.reload(); await startScreen(page); return page;
}

async function moving(browser) {
  const from = await usedDevice(browser), before = await stored(from), dir = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-save-")), file = path.join(dir, "save.txt");
  try {
    await openTransfer(from); await from.waitForTimeout(250); await image(from, "transfer");
    const [download] = await Promise.all([from.waitForEvent("download"), option(from, "Spielstand mitnehmen")]); await download.saveAs(file);
    ok("Datei heißt nach Spiel und Tag", /^parzelle17-\d{4}-\d\d-\d\d\.txt$/.test(download.suggestedFilename()));
    await from.waitForFunction(() => document.getElementById("dialog-title").textContent === "Akte ausgehändigt"); await option(from, "Zur Kenntnis");
    ok("Mitnehmen verändert das alte Gerät nicht", same(before, await stored(from)));

    const to = await newPage(browser, "Handy", null); await openTransfer(to);
    ok("Neues Gerät: nichts zum Mitnehmen", await to.locator("#dialog-options button").first().isDisabled());
    await choose(to, file); const text = await to.textContent("#dialog-text");
    ok("Vorschau zeigt Woche, Saison und Ordner", text.includes("Tag 4 von 7") && text.includes("Woche 3, Tag 5 von 7") && text.includes("1 Bescheid") && !text.includes("Bisher auf diesem Gerät"));
    await option(to, "Ja, Spielstand übernehmen"); ok("Übernommen", await title(to) === "Akte übernommen"); await option(to, "Zum Garten");
    ok("Beide Stände und Ordner vollständig, auch unbekannte Felder", same(before, await stored(to)));
    ok("Startbildschirm zeigt die neuen Stände", (await to.textContent("#start-week")).includes("Tag 4 von 7") && (await to.textContent("#start-season")).includes("Woche 3"));
    await press(to, "2"); ok("Saison läuft weiter", await to.evaluate(() => parzelle17.state.money === 88 && parzelle17.state.season.week === 3));
    await to.reload(); await start(to); ok("Woche läuft nach dem Neuladen weiter", await to.evaluate(() => parzelle17.state.money === 41 && parzelle17.state.fields[3].crop === "tomato" && parzelle17.records.weeks.length === 1));

    // Rückweg: Hier liegt schon etwas, also erst zeigen und fragen
    await to.evaluate(() => { parzelle17.state.day = 6; }); await to.reload(); await startScreen(to); const old = await stored(to);
    await openTransfer(to); await choose(to, file); await to.waitForTimeout(250); await image(to, "transfer-replace");
    ok("Vergleich mit dem bisherigen Stand", /In der Datei.*Tag 4 von 7.*Bisher auf diesem Gerät.*Tag 6 von 7/s.test(await to.textContent("#dialog-text")));
    await press(to, "1"); ok("Erste Antwort lässt alles so", same(old, await stored(to)));

    // Eine Datei ohne Saison lässt die Saison auf dem Gerät stehen
    await choose(to, textFile({ ...JSON.parse(fs.readFileSync(file, "utf8")), season: null })); await option(to, "Ja, Spielstand übernehmen");
    const now = await stored(to); ok("Fehlende Teile bleiben, wie sie sind", now[0].day === 4 && same(now[1], old[1]));
  } finally { fs.rmSync(dir, { recursive: true }); }
}

async function refusing(browser) {
  const page = await usedDevice(browser), before = await stored(page), [week, season, records] = before, good = { game: "parzelle17", format: 1, saved: "2026-12-28T20:00:00Z", mode: "week", week, season, records };
  const cases = [["Unsinn", "kein Spielstand", "kein Spielstand"], ["abgeschnitten", JSON.stringify(good).slice(0, 900), "kein Spielstand"], ["fremdes JSON", { a: 1 }, "kein Spielstand"],
    ["eingeschleustes HTML", { ...good, week: { ...week, money: "<img src=x onerror=alert(1)>" } }, "kein Spielstand"],
    ["andere Formatnummer", { ...good, week: { ...week, v: 99 } }, "andere"], ["Ordner fehlt", { ...good, records: null }, "andere"],
    ["unbekannter Bescheid", { ...good, records: { ...records, weeks: [{ outcome: "neu", rules: [] }] } }, "andere"]];
  await openTransfer(page);
  for (const [name, content, reason] of cases) {
    await choose(page, textFile(content)); ok(`${name}: abgelehnt mit Grund`, await title(page) === "Annahme verweigert" && (await page.textContent("#dialog-text")).includes(reason)); await option(page, "Zurück");
  }
  // besteht die Prüfung, lässt sich aber nicht zeichnen
  await choose(page, textFile({ ...good, week: { ...week, stock: null, day: 2 } })); await option(page, "Ja, Spielstand übernehmen");
  ok("Unbrauchbarer Stand: alter Stand kommt zurück", await title(page) === "Annahme verweigert" && same(before, await stored(page)));
  await option(page, "Zurück"); await option(page, "Zurück"); await press(page, "1"); ok("Danach geht es normal weiter", await page.evaluate(() => parzelle17.state.day === 4));
}

async function sharing(browser) { // Handy: über „Teilen“; Abbrechen führt zurück, Verweigern zum Download
  const context = await browser.newContext({ locale: "de-DE", viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true }), page = await context.newPage();
  page.on("pageerror", e => ok(`Handy Skriptfehler: ${e.stack}`, false));
  await page.addInitScript(() => { navigator.canShare = () => true; navigator.share = async d => { if (window.refuse) throw new DOMException("", window.refuse); window.shared = { name: d.files[0].name, type: d.files[0].type, text: await d.files[0].text() }; }; });
  await page.goto(PAGE_URL); await start(page); await dialogShown(page); await press(page, "1"); await press(page, "1"); await page.reload(); await startScreen(page);
  await openTransfer(page); await image(page, "transfer-mobile"); await page.evaluate(() => { window.refuse = "AbortError"; }); await option(page, "Spielstand mitnehmen"); await page.waitForTimeout(300);
  ok("Teilen abgebrochen: Auswahl bleibt offen", await title(page) === "Umzug der Akte");
  await page.evaluate(() => { window.refuse = "NotAllowedError"; }); const [download] = await Promise.all([page.waitForEvent("download"), option(page, "Spielstand mitnehmen")]); ok("Teilen verweigert: Download", !!download.suggestedFilename()); await option(page, "Zur Kenntnis");
  await page.evaluate(() => { window.refuse = null; }); await openTransfer(page); await option(page, "Spielstand mitnehmen"); await page.waitForFunction(() => window.shared);
  const shared = await page.evaluate(() => window.shared); ok("Handy teilt den Stand als Textdatei", shared.name.endsWith(".txt") && shared.type === "text/plain" && JSON.parse(shared.text).week.v === 2);
  await option(page, "Zur Kenntnis"); await openTransfer(page); await choose(page, textFile(shared.text)); await page.waitForTimeout(250); await image(page, "transfer-replace-mobile");
  ok("Vergleich passt auf das Handy", await page.evaluate(() => { const e = document.getElementById("dialog"); return e.scrollWidth <= e.clientWidth; }));
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all([moving, refusing, sharing].map(t => t(browser).catch(e => ok(`${t.name}: ${e.message}`, false)))); } finally { await browser.close(); }
  finish();
})();
