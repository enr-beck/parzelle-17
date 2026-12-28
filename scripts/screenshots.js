"use strict";
/* Bilder für das README: spielt das fertige Spiel aus dist/ im Browser an und legt die Bilder in dist/screenshots/ ab.
   GitHub nimmt sie bei jeder Veröffentlichung neu auf (pages.yml), deshalb zeigen sie immer den aktuellen Stand.
   Läuft nach dem Build: So stehen die Bilder nicht in der Dateiliste für das Spielen ohne Netz. */
const fs = require("fs"), path = require("path");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");
const { DIST } = require("./build");

const OUT = path.join(DIST, "screenshots");
const DESKTOP = { viewport: { width: 1280, height: 800 } };
const PHONE = { viewport: { width: 390, height: 763 }, hasTouch: true, isMobile: true };

/* Neue Seite auf dem Startbildschirm. Der Zufall ist festgelegt, damit sich Bilder nur mit dem Spiel ändern. */
async function open(browser, options) {
  const context = await browser.newContext({ locale: "de-DE", ...options, deviceScaleFactor: 2, reducedMotion: "reduce" }), page = await context.newPage();
  page.on("pageerror", e => { console.error(e.stack); process.exitCode = 1; });
  await page.addInitScript(() => { let n = 17; Math.random = () => (n = n * 16807 % 2147483647) / 2147483647; });
  await page.goto(pathToFileURL(path.join(DIST, "index.html")).href);
  await page.waitForFunction(() => parzelle17.startScreen); await page.evaluate(() => document.fonts.ready);
  return page;
}
const settle = page => page.waitForTimeout(400); // Dialoge nehmen Eingaben erst nach 180 ms an, die Karte gleitet nach
async function shoot(page, name) {
  await settle(page); await page.screenshot({ path: path.join(OUT, `${name}.png`) }); console.log(`screenshots/${name}.png`);
}
/* Modus wählen und alle Dialoge bis zum Garten bestätigen */
async function play(page, mode) {
  await settle(page); await page.locator(`#start-${mode} .primary`).click();
  for (await settle(page); await page.evaluate(() => parzelle17.dialogOpen); await settle(page)) await page.locator("#dialog-options button:enabled").first().click();
}

/* Saisongarten in Woche 3: alle Sorten in verschiedenen Größen, dazu Dekoration */
const plantGarden = page => page.evaluate(() => {
  const s = parzelle17.state, rows = ["carrot", "zucchini", "lettuce", "radish", "lettuce", "tomato"], growth = [0, 1, 2, 3, 5, 5];
  s.season.week = 3; s.season.unlocked = ["carrot", "zucchini", "gnome", "bench"]; s.season.lawn = { 1: "pot", 2: "pot", 4: "bench", 11: "pot" };
  s.fields = s.fields.map((f, i) => {
    const row = Math.floor(i / 8), column = i % 8;
    return column < 6 ? { soil: "tilled", crop: rows[row], growth: growth[column], wet: column === 2 || column === 3 } : { soil: "tilled" };
  });
  Object.assign(s.fields[14], { decor: "pot" }); Object.assign(s.fields[15], { decor: "pot" }); Object.assign(s.fields[30], { decor: "gnome" });
  Object.assign(s, { day: 4, clock: 11 * 60, money: 18, hedge: 119, relationship: 62, extraRules: ["privacy", "cash"], x: 220, y: 330, steps: { talk: true, sleep: true } });
  Object.assign(s.stock, { radish: 3, lettuce: 2 }); parzelle17.render();
});

(async () => {
  if (!fs.existsSync(path.join(DIST, "index.html"))) throw Error("dist/ fehlt, erst „npm run build“ ausführen");
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
  const browser = await chromium.launch();
  try {
    const desktop = await open(browser, DESKTOP);
    await shoot(desktop, "start");
    await play(desktop, "season"); await plantGarden(desktop); await shoot(desktop, "garden");
    await desktop.evaluate(() => { const s = parzelle17.state; s.x = 775; s.y = parzelle17.neighbor.y; });
    await desktop.keyboard.press("e"); await desktop.waitForFunction(() => parzelle17.dialogOpen);
    await desktop.mouse.move(0, 0); await shoot(desktop, "talk");

    // Hauptweg im zweiten Pachtjahr: Der Aktenordner enthält dafür eine abgeschlossene erste Saison
    const second = await open(browser, DESKTOP);
    await second.evaluate(() => localStorage.setItem("parzelle17.records.v2", JSON.stringify({ started: 0, seen: {}, texts: {}, finds: {}, weeks: [], season: { started: 1, weeks: [], endings: ["deputy"], last: { ending: "deputy", pumpkin: "building", table: true, decor: [] } } })));
    await second.reload(); await second.waitForFunction(() => parzelle17.startScreen); await play(second, "season");
    await second.evaluate(() => { const s = parzelle17.state; Object.assign(s.season, { week: 3, pathSeen: true, fund: 60 }); Object.assign(s, { day: 3, clock: 11 * 60, place: "path", x: 640, y: 440 }); parzelle17.render(); });
    await shoot(second, "path");

    const phone = await open(browser, PHONE);
    await play(phone, "season"); await plantGarden(phone); await phone.waitForTimeout(1000); await shoot(phone, "mobile");
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message); process.exitCode = 1; });
