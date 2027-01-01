"use strict";
/* Beide Sprachen: Übersetzung vollständig, Auswahl nach Browsersprache, Umschalten, englisches Spiel ohne deutsche Reste. */
const fs = require("fs"), os = require("os"), path = require("path");
const esbuild = require("esbuild");
const { chromium, PAGE_URL, ok, finish, image, press, dialogShown } = require("./helpers");

const TEXT_FILES = [["texts", "TEXTS"], ["conversations", "TEXT_POOL"], ["season-texts", "SEASON_TEXTS"], ["second-year", "SECOND_YEAR"], ["ui", "UI"]];
/* Diese Angaben stehen nur in der deutschen Fassung und gelten für beide */
const SHARED = { image: 1, when: 1, remember: 1, pumpkin: 1, mood: 1, style: 1, p: 1 };

function loadTexts() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-texts-")), src = path.join(__dirname, "../src/js/texts");
  const read = (file, i) => { const outfile = path.join(dir, `${i}.js`); esbuild.buildSync({ entryPoints: [path.join(src, file)], outfile, bundle: true, format: "cjs", logLevel: "silent" }); return require(outfile); };
  try { return TEXT_FILES.map(([file, name], i) => [file, read(`${file}.ts`, `de${i}`)[name], read(`en/${file}.ts`, `en${i}`)[`${name}_EN`]]); } finally { fs.rmSync(dir, { recursive: true }); }
}
const placeholders = t => [...new Set([...t.matchAll(/\{(\w+)\}/g)].map(m => m[1]))].sort().join();
const numbersOnly = x => typeof x === "number" || (!!x && typeof x === "object" && Object.values(x).every(numbersOnly)); // Punkte und Positionen
/* Liefert alle Stellen, an denen Englisch fehlt, zu viel ist oder nicht zum Deutschen passt */
function differences(de, en, at, key) {
  if (numbersOnly(de) || (typeof de !== "object" && SHARED[key] && en === undefined)) return [];
  if (en === undefined) return [`${at} fehlt`];
  if (typeof de !== typeof en || Array.isArray(de) !== Array.isArray(en)) return [`${at} hat eine andere Form`];
  if (typeof de === "string") return placeholders(de) === placeholders(en) ? [] : [`${at} hat andere Platzhalter`];
  if (typeof de === "function") return de.length === en.length ? [] : [`${at} erwartet andere Angaben`];
  if (Array.isArray(de) && de.length !== en.length) return [`${at} hat ${en.length} statt ${de.length} Einträge`];
  return [...Object.keys(en).filter(k => !(k in de)).map(k => `${at}.${k} gibt es im Deutschen nicht`), ...Object.keys(de).flatMap(k => differences(de[k], en[k], `${at}.${k}`, k))];
}

const GERMAN = /[äöüßÄÖÜ„]|\b(der|das|und|nicht|ist|Sie|Woche|Tag|Uhr|von|mit|noch|Hecke|Laube|undefined|NaN)\b/;
const NAMES = /Günther|Büsum/g; // Eigennamen bleiben

const strings = x => typeof x === "string" ? [x] : x && typeof x === "object" ? Object.values(x).flatMap(strings) : [];

async function open(browser, options, before) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options }), page = await context.newPage();
  page.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
  if (before) await page.addInitScript(before);
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen); return page;
}
const language = page => page.evaluate(() => document.documentElement.lang);

async function detection(browser) {
  for (const [locale, expected] of [["de-DE", "de"], ["de-AT", "de"], ["en-US", "en"], ["fr-FR", "en"]]) {
    const page = await open(browser, { locale }); ok(`Browser auf ${locale} startet auf ${expected}`, await language(page) === expected); await page.context().close();
  }
  const several = await open(browser, {}, () => Object.defineProperty(navigator, "languages", { get: () => ["fr-FR", "de-CH", "en"] }));
  ok("Die erste verfügbare Sprache aus der Liste zählt", await language(several) === "de"); await several.context().close();

  const old = await open(browser, { locale: "en-US" }, () => { if (!sessionStorage.seen) { sessionStorage.seen = 1; localStorage.setItem("parzelle17.records.v2", JSON.stringify({ started: 1, seen: {}, weeks: [] })); } });
  ok("Wer schon auf Deutsch gespielt hat, behält Deutsch", await language(old) === "de"); await old.context().close();
}

async function switching(browser) {
  const page = await open(browser, { locale: "de-DE" });
  await press(page, "1"); await dialogShown(page); await press(page, "1"); await press(page, "1");
  await page.evaluate(() => { parzelle17.state.money = 77; }); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  await Promise.all([page.waitForEvent("load"), page.locator("#language").click()]); await page.waitForFunction(() => parzelle17.startScreen);
  ok("Knopf schaltet auf Englisch", await language(page) === "en" && (await page.textContent("#start-week .primary")) === "Carry on gardening");
  ok("Spielstand bleibt beim Umschalten", await page.evaluate(() => parzelle17.state.money === 77));
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); ok("Die Wahl gilt auch nach dem Neuladen", await language(page) === "en");
  await Promise.all([page.waitForEvent("load"), page.locator("#language").click()]); await page.waitForFunction(() => parzelle17.startScreen); ok("Knopf schaltet zurück auf Deutsch", await language(page) === "de");
  await page.context().close();
}

/* Spielt auf Englisch und liest dabei alles mit, was auf dem Bildschirm steht */
async function englishGame(browser, mode) {
  const page = await open(browser, { locale: "en-GB" }), found = new Set();
  const read = async () => { for (const t of await page.evaluate(() => [document.body.innerText, ...[...document.querySelectorAll("[title],[aria-label]")].map(e => `${e.title} ${e.getAttribute("aria-label") || ""}`)])) for (const l of t.replace(/Deutsch/, "").replace(NAMES, "").split("\n")) if (GERMAN.test(l)) found.add(l); };
  await read(); await page.waitForTimeout(200); await page.getByRole("button", { name: "How to play" }).click(); await dialogShown(page); await read(); await image(page, `english-${mode}-guide`); await press(page, "1");
  await page.waitForTimeout(200); await page.getByRole("button", { name: "Settings" }).click(); await dialogShown(page); await read(); await press(page, "3"); await read(); await press(page, "3"); await press(page, "1"); await dialogShown(page); await read(); await press(page, "4"); await press(page, "4"); await page.waitForTimeout(200); await page.getByRole("button", { name: "Switch device" }).click(); await dialogShown(page); await read(); await press(page, "3");
  await press(page, mode === "season" ? "2" : "1"); await dialogShown(page); await read();
  while (await page.evaluate(() => parzelle17.dialogOpen)) { await press(page, "1"); await read(); }
  const goTo = (x, y) => page.evaluate(([x, y]) => { parzelle17.state.x = x; parzelle17.state.y = y ?? parzelle17.neighbor.y; }, [x, y]);
  await press(page, "r"); await read(); await image(page, `english-${mode}-rules`); await press(page, "1");
  const morning = await page.evaluate(() => { const { day, clock, energy, pumpkin } = parzelle17.state; Object.assign(parzelle17.state, { day: 2, clock: 965, pumpkin: "friend" }); return { day, clock, energy, pumpkin }; }); // Vorlesestunde
  await goTo(776, 520); await press(page, "e"); await dialogShown(page); await read(); await press(page, "1"); await read(); await image(page, `english-${mode}-reading`); await press(page, "1"); await page.evaluate(a => Object.assign(parzelle17.state, a), morning);
  await press(page, "f"); await read(); await press(page, "1");
  await page.evaluate(() => Object.assign(parzelle17.state.stock, { radish: 1, tomato: 2, lettuce: 1 }));
  for (let day = 1; day <= 7; day++) {
    await goTo(775); await press(page, "e"); await dialogShown(page); await read(); if (day === 1) await image(page, `english-${mode}-talk`);
    await press(page, String(1 + day % 3)); await read(); await press(page, "1"); await read(); await page.keyboard.press("Escape");
    for (let i = 0; i < 4 && await page.evaluate(() => parzelle17.dialogOpen); i++) await page.locator("#dialog-options button:enabled").last().click();
    for (const tool of ["1", "2", "3", "4"]) { await press(page, tool); await goTo(280, 200); await page.waitForTimeout(80); await read(); await goTo(500, 136); await page.waitForTimeout(80); await read(); }
    if (day === 5) { // Hecke nach Augenmaß
      await page.evaluate(() => Object.assign(parzelle17.state, { hedge: 125, energy: 20, clock: 600 })); await page.waitForTimeout(300); await press(page, "e"); await dialogShown(page); await read(); await image(page, `english-${mode}-hedge`); await press(page, "1");
    }
    await goTo(114, 290); await press(page, "e"); await dialogShown(page); await read();
    if (day === 5) { // Antrag stellen
      await page.waitForTimeout(200); await page.locator("#dialog-options button:enabled", { hasText: "Back outside" }).click(); await page.evaluate(() => { parzelle17.state.money = 50; parzelle17.state.clock = 600; }); await press(page, "e"); await page.waitForTimeout(200);
      await page.locator("#dialog-options button", { hasText: "File an application" }).click(); await read(); await image(page, `english-${mode}-application`); await press(page, "1"); await read(); await image(page, `english-${mode}-form`); await press(page, "1"); await read(); await image(page, `english-${mode}-stamp`); await press(page, "1"); await page.waitForFunction(() => !parzelle17.game); await read(); await image(page, `english-${mode}-decision`); await press(page, "1"); await page.waitForTimeout(200);
    }
    await page.locator("#dialog-options button", { hasText: day < 7 ? "Go to sleep" : "Wait for the inspection" }).click();
    for (let i = 0; i < 12 && await page.evaluate(day => parzelle17.state.day === day && !(document.getElementById("night").className), day) && day < 7; i++) { await read(); await press(page, "1"); } // Szene der Woche
    if (day < 7) { await page.waitForTimeout(800); await dialogShown(page); await read(); await press(page, "1"); }
  }
  for (let i = 0; i < 14 && await page.evaluate(() => parzelle17.state.phase) === "playing"; i++) { await read(); await press(page, "1"); }
  await page.waitForTimeout(200); await read(); await image(page, `english-${mode}-verdict`);
  ok(`${mode}: englisches Spiel bis zum Bescheid`, await page.evaluate(() => parzelle17.state.phase) === "ended");
  ok(`${mode}: keine deutschen Reste ${[...found].join(" | ")}`, !found.size);
  if (mode === "season") await englishFinale(page, read, found);
  await page.context().close();
}

/* Letzter Saisonabend mit allen Entscheidungen, von der Spendendose bis zum Saisonbescheid */
async function englishFinale(page, read, found) {
  await page.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.state)), q = s.season, week = q.chronicle[0];
    Object.assign(q, { week: 8, chosen: 7, unlocked: Object.keys(BALANCE.SEASON.CROPS).concat("lantern", "roseArch"), fund: 60, pumpkinFund: 40, warnings: 0, lawn: { 1: "pot", 4: "lantern", 5: "roseArch" }, chronicle: Array.from({ length: 7 }, (_, i) => ({ ...week, week: i + 1 })),
      scenes: { 1: "asked", 2: "collect", 3: "promised", 4: "searched", 5: "building", 6: "satDown", 7: "honest", 8: "contact" } });
    Object.assign(s, { phase: "playing", day: 7, clock: 10 * 60, relationship: 95, money: 50, pumpkin: "friend", filed: false, extraRules: ["cash", "privacy", "variety"], tool: "seed" }); delete s.outcome;
    addEventListener("pagehide", () => localStorage.setItem("parzelle17.season.v2", JSON.stringify(s)));
  });
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await read(); await press(page, "2"); await read(); await image(page, "english-season-week-8");
  await page.evaluate(() => { parzelle17.state.x = 114; parzelle17.state.y = 290; }); await press(page, "e"); await dialogShown(page); await read();
  await page.locator("#dialog-options button", { hasText: "Donation tin" }).click(); await read(); await image(page, "english-donation"); await page.waitForTimeout(200); await page.locator("#dialog-options button").last().click();
  await page.waitForTimeout(200); await page.locator("#dialog-options button", { hasText: "Wait for the inspection" }).click();
  for (let i = 0; i < 30 && await page.evaluate(() => parzelle17.state.phase) !== "finished"; i++) { await read(); await press(page, "1"); }
  await page.waitForTimeout(200); await read(); await image(page, "english-ending");
  ok("season: englisches Finale bis zum Saisonbescheid", (await page.textContent("#dialog-title")) === "First-Name Ruling");
  await page.locator("#dialog-options button", { hasText: "View the folder" }).click(); await read(); await image(page, "english-records");
  ok(`season: Finale ohne deutsche Reste ${[...found].join(" | ")}`, !found.size);
}

(async () => {
  const texts = loadTexts(), [, uiDe, uiEn] = texts.find(([file]) => file === "ui");
  ok("Zitat im Zitat bekommt halbe Anführungszeichen", uiDe.quote("„Wir.“ Das „Wir“.") === "„‚Wir.‘ Das ‚Wir‘.“" && uiEn.quote("“We.” It’s “we”.") === "“‘We.’ It’s ‘we’.”");
  for (const [file, de, en] of texts) { const d = differences(de, en, file); ok(`${file}: Übersetzung vollständig ${d.join(", ")}`, !d.length);
    const left = strings(en).filter(t => GERMAN.test(t.replace(NAMES, "").replace("Deutsch", ""))); ok(`${file}: keine deutschen Reste ${left.join(" | ")}`, !left.length); }
  const browser = await chromium.launch();
  try { await Promise.all([detection(browser), switching(browser), englishGame(browser, "week"), englishGame(browser, "season")]); } catch (e) { ok(e.stack, false); }
  await browser.close(); finish();
})();
