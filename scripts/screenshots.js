"use strict";
/* Bilder für das README: spielt das fertige Spiel aus dist/ im Browser an und legt die Bilder in dist/screenshots/ ab.
   GitHub nimmt sie bei jeder Veröffentlichung neu auf (pages.yml), deshalb zeigen sie immer den aktuellen Stand.
   Läuft nach dem Build: So stehen die Bilder nicht in der Dateiliste für das Spielen ohne Netz. */
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { DIST } = require("./build"), { DESKTOP, PHONE, open, settle, play, plantGarden, talk } = require("./play");

const OUT = path.join(DIST, "screenshots");
async function shoot(page, name) {
  await settle(page); await page.screenshot({ path: path.join(OUT, `${name}.png`) }); console.log(`screenshots/${name}.png`);
}

(async () => {
  if (!fs.existsSync(path.join(DIST, "index.html"))) throw Error("dist/ fehlt, erst „npm run build“ ausführen");
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
  const browser = await chromium.launch();
  try {
    const desktop = await open(browser, DESKTOP);
    await shoot(desktop, "start");
    await play(desktop, "season"); await plantGarden(desktop); await shoot(desktop, "garden");
    await talk(desktop); await shoot(desktop, "talk");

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
