"use strict";
/* Bescheid als Bild: jeder Ausgang in beiden Sprachen, Zeilen und Zitate passen aufs Blatt, Speichern und Teilen. */
const fs = require("fs"), path = require("path");
const { chromium, PAGE_URL, ok, finish, dialogShown, image } = require("./helpers");

const SCREENSHOTS = path.join(__dirname, "screenshots"), LONGEST_RULES = ["gifts", "watering", "showBasket"], FOUR_RULES = [...LONGEST_RULES, "edge"]; // vier gibt es nur in der Einzelwoche

async function open(browser, locale, mobile) {
  const context = await browser.newContext({ locale, acceptDownloads: true, viewport: mobile || { width: 1280, height: 800 }, isMobile: !!mobile, hasTouch: !!mobile }), page = await context.newPage(); page.setDefaultTimeout(9000);
  page.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
  await page.addInitScript(() => { // merkt sich, was auf das Bild geschrieben wird
    window.written = []; const original = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (t, x, y) {
      if (this.canvas.width === 1080 && this.canvas.height === 1350) { const w = this.measureText(t).width, left = this.textAlign === "center" ? x - w / 2 : this.textAlign === "right" ? x - w : x; window.written.push({ t: String(t), left, right: left + w, y, stamp: y === 2 }); }
      return original.apply(this, arguments);
    };
    window.shared = []; window.answer = null;
    navigator.canShare = o => !!o.files?.length && !window.unsupported;
    navigator.share = o => { window.shared.push({ name: o.files[0].name, type: o.files[0].type, size: o.files[0].size, text: o.text, active: navigator.userActivation.isActive }); return window.answer ? Promise.reject(new DOMException("", window.answer)) : Promise.resolve(); };
  });
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen); return page;
}
/* Fertigen Stand hineinlegen, wie er nach der Begehung gespeichert wird, und den Bescheid öffnen */
async function showVerdict(page, mode, changes, seasonChanges) {
  if (!await page.evaluate(mode => localStorage.getItem(`parzelle17.${mode}.v2`), mode)) { // einmal beginnen, damit alle Felder da sind
    await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
    await page.locator(`#start-${mode} .primary`).click();
    while (await page.evaluate(() => parzelle17.dialogOpen)) await page.locator("#dialog-options button").first().click();
  }
  await page.evaluate(([mode, changes, seasonChanges]) => {
    const key = `parzelle17.${mode}.v2`, s = JSON.parse(localStorage.getItem(key)); Object.assign(s, { phase: "ended", filed: true, day: 7, hedge: 119, relationship: 90 }, changes); if (s.season) Object.assign(s.season, seasonChanges);
    Object.assign(parzelle17.state, s); // beim Verlassen speichert auch das Spiel noch einmal
    addEventListener("pagehide", () => localStorage.setItem(key, JSON.stringify(s)));
  }, [mode, changes, seasonChanges]);
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  await page.locator(`#start-${mode} button`, { hasText: /[Bb]escheid|ruling|Saison fortsetzen|Continue/ }).first().click(); await dialogShown(page);
}
const OPEN = /Bescheid als Bild|Ruling as a picture/, option = (page, text) => page.locator("#dialog-options button", { hasText: text });
async function openCertificate(page) {
  await page.evaluate(() => { window.written = []; }); await option(page, OPEN).click();
  await page.waitForFunction(() => document.querySelector("img.certificate")?.naturalWidth === 1080);
}
/* Liefert alles, was über den Rand ragt oder sich in einer Zeile überschneidet */
const misplaced = page => page.evaluate(() => {
  const l = window.written.filter(x => !x.stamp), out = l.filter(x => x.left < 90 || x.right > 990 || /undefined|NaN|\{/.test(x.t)).map(x => x.t);
  l.forEach((a, i) => l.slice(i + 1).forEach(b => { if (Math.abs(a.y - b.y) < 30 && a.left < b.right + 12 && b.left < a.right + 12) out.push(`${a.t} / ${b.t}`); }));
  return out;
});
async function saveImage(page, name) { fs.writeFileSync(path.join(SCREENSHOTS, `${name}.png`), Buffer.from((await page.getAttribute("img.certificate", "src")).split(",")[1], "base64")); }

async function allOutcomes(browser, locale) {
  const page = await open(browser, locale), language = locale.slice(0, 2), bad = [];
  const outcomes = await page.evaluate(() => Object.entries(TEXTS.certificate.outcomes).map(([id, l]) => [id, l.length])), endings = await page.evaluate(() => Object.keys(TEXTS.certificate.endings));
  ok(`${language}: Zitate für jeden Ausgang`, await page.evaluate(() => Object.keys(TEXTS.outcomes).join() === Object.keys(TEXTS.certificate.outcomes).join() && Object.keys(SEASON_TEXTS.endings).sort().join() === Object.keys(TEXTS.certificate.endings).sort().join()));
  for (const [id, count] of outcomes) for (let i = 0; i < count; i++) {
    await showVerdict(page, "week", { outcome: id, money: i, extraRules: FOUR_RULES, disturbances: 2 }); await openCertificate(page); bad.push(...await misplaced(page));
    if (!i) await saveImage(page, `certificate-${language}-${id}`);
    const quote = await page.evaluate(([id, i]) => { const l = TEXTS.certificate.outcomes[id]; return l[(119 + i) % l.length]; }, [id, i]); if (!(await page.getAttribute("img.certificate", "alt")).includes(quote)) bad.push(`${id}: anderes Zitat`);
  }
  ok(`${language}: Einzelwoche passt aufs Blatt ${bad.join(" | ")}`, !bad.length);
  const text = await page.evaluate(() => window.written.map(x => x.t).join("\n")); ok(`${language}: Heckenhöhe, Stempel und Adresse stehen darauf`, /1[,.]19 m/.test(text) && (await page.evaluate(() => TEXTS.outcomes.warning.stamp)).split().every(t => text.includes(t)) && text.includes("enr-beck.github.io/parzelle-17"));

  const week = { number: 1, week: 1, outcome: "exemplary", rules: [], violations: 0, harvest: 12, money: 20, relationship: 60 }, chronicle = Array.from({ length: 8 }, (_, i) => ({ ...week, week: i + 1 })); bad.length = 0;
  await showVerdict(page, "season", { outcome: "warning", extraRules: LONGEST_RULES }, { week: 3, warnings: 2, chronicle: chronicle.slice(0, 3) }); await openCertificate(page); bad.push(...await misplaced(page)); await saveImage(page, `certificate-${language}-season`);
  ok(`${language}: Saisonwoche nennt Saison und Woche`, await page.evaluate(() => window.written.some(x => /(Saison|Season) 1, (Woche|Week) 3/.test(x.t))));
  for (const ending of endings) { await showVerdict(page, "season", { phase: "finished", outcome: "exemplary", pumpkin: "friend" }, { week: 8, warnings: 0, chronicle, ending }); await openCertificate(page); bad.push(...await misplaced(page)); await saveImage(page, `certificate-${language}-ending-${ending}`); }
  ok(`${language}: Saison und alle Ausgänge passen aufs Blatt ${bad.join(" | ")}`, !bad.length);
  await page.context().close();
}

async function sharing(browser) {
  const page = await open(browser, "de-DE", { width: 390, height: 664 }); await showVerdict(page, "week", { outcome: "tolerated", extraRules: FOUR_RULES });
  const before = await page.evaluate(() => localStorage.getItem("parzelle17.records.v2")); await openCertificate(page); await page.waitForTimeout(400); await image(page, "certificate-mobile");
  ok("Handy: Bild und Knöpfe ohne Scrollen", await page.evaluate(() => { const e = document.getElementById("dialog"); return e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth; }));
  await option(page, "Teilen").click(); const [s] = await page.evaluate(() => window.shared);
  ok("Teilen übergibt Bild und Adresse noch im Klick", s.name === "bescheid-parzelle-17.png" && s.type === "image/png" && s.size > 50000 && s.active && s.text.includes("Duldungsbescheid") && s.text.includes("https://enr-beck.github.io/parzelle-17/"));
  let downloads = 0; page.on("download", () => downloads++);
  await page.evaluate(() => { window.answer = "AbortError"; }); await option(page, "Teilen").click(); await page.waitForTimeout(400); ok("Abbrechen speichert nichts", !downloads && await option(page, "Teilen").isVisible());
  await page.evaluate(() => { window.answer = "NotAllowedError"; }); const [fallback] = await Promise.all([page.waitForEvent("download"), option(page, "Teilen").click()]); ok("Lehnt das Gerät ab, wird gespeichert", fallback.suggestedFilename() === "bescheid-parzelle-17.png");
  await page.evaluate(() => { window.unsupported = true; }); await option(page, "Zurück").click(); await openCertificate(page); ok("Ohne Unterstützung bleibt nur Speichern", !await option(page, "Teilen").count());
  const [file] = await Promise.all([page.waitForEvent("download"), option(page, "speichern").click()]), saved = fs.readFileSync(await file.path());
  ok("Gespeichert wird ein PNG in voller Größe", saved.readUInt32BE(16) === 1080 && saved.readUInt32BE(20) === 1350);
  await option(page, "Zurück").click(); ok("Zurück führt zum Bescheid, der Aktenordner bleibt gleich", (await page.textContent("#dialog-title")) === "Duldungsbescheid" && before === await page.evaluate(() => localStorage.getItem("parzelle17.records.v2")));
  await page.setViewportSize({ width: 667, height: 331 }); await openCertificate(page); await page.waitForTimeout(400); await image(page, "certificate-landscape"); await page.context().close();
  const desktop = await open(browser, "de-DE"); await showVerdict(desktop, "week", { outcome: "exemplary", extraRules: LONGEST_RULES }); await desktop.waitForTimeout(400); await image(desktop, "certificate-verdict"); await openCertificate(desktop); await desktop.waitForTimeout(400); await image(desktop, "certificate-desktop"); await desktop.context().close();
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all([allOutcomes(browser, "de-DE"), allOutcomes(browser, "en-GB"), sharing(browser)]); } catch (e) { ok(e.stack, false); }
  await browser.close(); finish();
})();
