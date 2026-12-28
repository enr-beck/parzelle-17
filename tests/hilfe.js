"use strict";
/* Gemeinsames für alle Tests: Browser, Seite, Prüfliste, Karten-Klicks. */
const path = require("path"), fs = require("fs"), os = require("os");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");
const { baue } = require("../werkzeuge/bauen");

/* Geprüft wird das fertige Spiel, frisch gebaut. Jedes Skript hat seinen eigenen Ordner, damit mehrere gleichzeitig laufen können. */
const ORDNER = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-"));
baue({ ziel: ORDNER });
process.on("exit", () => fs.rmSync(ORDNER, { recursive: true, force: true }));
const SEITE = pathToFileURL(path.join(ORDNER, "index.html")).href;
const BILDER = path.join(__dirname, "bilder");
fs.mkdirSync(BILDER, { recursive: true });

let fehler = 0;
function ok(name, bestanden) {
  if (!bestanden) fehler++;
  console.log((bestanden ? "ok      " : "FEHLER  ") + name);
}
function fertig() {
  console.log(fehler ? `\n${fehler} Fehler` : "\nAlles bestanden");
  process.exitCode = fehler ? 1 : 0;
}

/* Auf dem Startbildschirm Woche (1) oder Saison (2) wählen */
async function starte(seite, modus = "woche") {
  await seite.waitForFunction(() => parzelle17.startbildschirm, null, { timeout: 9000 });
  await taste(seite, modus === "saison" ? "2" : "1");
}
async function neuLaden(seite, modus) { await seite.reload(); await starte(seite, modus); }

/* Neue Seite; ohne modus bleibt sie auf dem Startbildschirm stehen */
async function neueSeite(browser, name = "", modus = "woche") {
  const kontext = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const seite = await kontext.newPage();
  seite.on("pageerror", e => ok(`${name} Skriptfehler: ${e.stack}`, false));
  await seite.goto(SEITE);
  if (modus) await starte(seite, modus);
  return seite;
}
const bild = (seite, name) => seite.screenshot({ path: path.join(BILDER, name + ".png") });
const dialogDa = seite => seite.waitForFunction(() => parzelle17.dialogOffen, null, { timeout: 9000 });

/* Taste mit kurzer Pause davor und danach (Dialoge nehmen Tasten erst nach 180 ms an) */
async function taste(seite, t) {
  await seite.waitForTimeout(200);
  await seite.keyboard.press(t);
  await seite.waitForTimeout(80);
}
/* Klick auf Kartenkoordinaten (960 × 600) */
async function klick(seite, x, y) {
  const r = await seite.locator("#karte").boundingBox();
  await seite.mouse.click(r.x + x / 960 * r.width, r.y + y / 600 * r.height);
}
const feldMitte = i => [280 + i % 8 * 60, 186 + Math.floor(i / 8) * 60];

module.exports = { chromium, SEITE, ok, fertig, neueSeite, starte, neuLaden, bild, dialogDa, taste, klick, feldMitte };
