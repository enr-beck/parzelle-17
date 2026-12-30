"use strict";
/* Gemeinsames für alle Tests: Browser, Seite, Prüfliste, Karten-Klicks. */
const path = require("path"), fs = require("fs"), os = require("os");
const { pathToFileURL } = require("url");
const playwright = require("playwright");
/* BROWSER=webkit oder BROWSER=firefox spielt dieselben Tests in der Engine von Safari oder Firefox */
const ENGINE = process.env.BROWSER || "chromium", chromium = playwright[ENGINE];
const { build } = require("../scripts/build");

/* Geprüft wird das fertige Spiel, frisch gebaut. Jedes Skript hat seinen eigenen Ordner, damit mehrere gleichzeitig laufen können. */
const OUT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-"));
build({ target: OUT_DIR });
process.on("exit", () => fs.rmSync(OUT_DIR, { recursive: true, force: true }));
const PAGE_URL = pathToFileURL(path.join(OUT_DIR, "index.html")).href;
const SCREENSHOTS = path.join(__dirname, "screenshots");
fs.mkdirSync(SCREENSHOTS, { recursive: true });

let errors = 0;
function ok(name, passed) {
  if (!passed) errors++;
  console.log((passed ? "ok      " : "FEHLER  ") + name);
}
function finish() {
  console.log(errors ? `\n${errors} Fehler` : "\nAlles bestanden");
  process.exitCode = errors ? 1 : 0;
}

/* Auf dem Startbildschirm Woche (1) oder Saison (2) wählen. Aushänge mit Wirkung und Fundsachen kommen zufällig, Mini-Games unterbrechen: Alle sind deshalb abgeschaltet, außer mit effects */
async function start(page, mode = "week", effects = false) {
  await page.waitForFunction(() => parzelle17.startScreen, null, { timeout: 9000 });
  if (!effects) await page.evaluate(() => { BALANCE.NOTICE_EFFECTS_PER_WEEK = [0, 0]; BALANCE.FINDS.AFTER_FIELDS = []; BALANCE.MINIGAMES.HEDGE.PER_WEEK = BALANCE.MINIGAMES.FORM.QUESTIONS = BALANCE.MINIGAMES.SCALE.PER_WEEK = BALANCE.MINIGAMES.COMPOSURE.PER_WEEK = 0; BALANCE.MINIGAMES.ROOT.AFTER_FIELDS = []; });
  await press(page, mode === "season" ? "2" : "1");
}
async function reload(page, mode) { await page.reload(); await start(page, mode); }

/* Neue Seite; ohne mode bleibt sie auf dem Startbildschirm stehen */
async function newPage(browser, name = "", mode = "week", effects = false) {
  const context = await browser.newContext({ locale: "de-DE", viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  page.on("pageerror", e => ok(`${name} Skriptfehler: ${e.stack}`, false));
  await page.goto(PAGE_URL);
  if (mode) await start(page, mode, effects);
  return page;
}
const image = (page, name) => page.screenshot({ path: path.join(SCREENSHOTS, name + ".png") });
const dialogShown = page => page.waitForFunction(() => parzelle17.dialogOpen, null, { timeout: 9000 });

/* Taste mit kurzer Pause davor und danach (Dialoge nehmen Tasten erst nach 180 ms an) */
async function press(page, t) {
  await page.waitForTimeout(200);
  await page.keyboard.press(t);
  await page.waitForTimeout(80);
}
/* Klick auf Kartenkoordinaten (960 × 600) */
async function click(page, x, y) {
  const r = await page.locator("#map").boundingBox();
  await page.mouse.click(r.x + x / 960 * r.width, r.y + y / 600 * r.height);
}
const fieldCenter = i => [280 + i % 8 * 60, 186 + Math.floor(i / 8) * 60];

module.exports = { chromium, ENGINE, PAGE_URL, ok, finish, newPage, start, reload, image, dialogShown, press, click, fieldCenter };
