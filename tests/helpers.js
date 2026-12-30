"use strict";
/* Gemeinsames für alle Tests: Browser, Seite, Prüfliste, Karten-Klicks. */
const path = require("path"), fs = require("fs"), os = require("os");
const { pathToFileURL } = require("url");
const playwright = require("playwright");
/* BROWSER=webkit oder BROWSER=firefox spielt dieselben Tests in der Engine von Safari oder Firefox */
const ENGINE = process.env.BROWSER || "chromium", chromium = playwright[ENGINE];
const { build } = require("../scripts/build");
const TIMEOUT = 120000; // großzügig: Gewartet wird nur, bis es so weit ist

/* Geprüft wird das fertige Spiel, frisch gebaut. Jedes Skript hat seinen eigenen Ordner, damit mehrere gleichzeitig laufen können. */
const OUT_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-"));
build({ target: OUT_DIR });
process.on("exit", () => fs.rmSync(OUT_DIR, { recursive: true, force: true }));
const PAGE_URL = pathToFileURL(path.join(OUT_DIR, "index.html")).href;
const SCREENSHOTS = path.join(__dirname, "screenshots");
fs.mkdirSync(SCREENSHOTS, { recursive: true });

/* Zufall mit Startwert: SEED=17 node tests/weeks.js spielt denselben Zufall noch einmal. Ohne Vorgabe jedes Mal ein neuer, finish() nennt ihn.
   Jede Seite bekommt aus Startwert, Name und Zahl der bisherigen Ladevorgänge ihre eigene Folge, unabhängig davon, was nebenher läuft */
const SEED = process.env.SEED || String(Math.floor(Math.random() * 1e6));
const seedRandom = ([seed, name]) => {
  const loads = +(sessionStorage.getItem("test.loads") || 0); sessionStorage.setItem("test.loads", loads + 1);
  let a = 2166136261; for (const c of `${seed}/${name}/${loads}`) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
};

/* SLOW=4 node tests/rules.js bremst jede Seite auf ein Viertel, wie auf einem ausgelasteten Rechner (nur Chromium) */
const SLOW = +process.env.SLOW || 0;
/* Bis das Spiel die nächste Eingabe annimmt: Dialog lange genug offen, Sperre nach dem letzten Handgriff vorbei, Nacht vorüber.
   Feste Pausen reichen dafür nicht. Die Sperre läuft in Spielzeit, und die hinkt nach, sobald der Rechner ausgelastet ist */
const ready = page => page.waitForFunction(() => window.parzelle17?.ready !== false, null, { timeout: TIMEOUT });
/* Jede Seite in allen Skripten: Tasten warten auf ready(), mit SLOW wird gebremst */
const launch = chromium.launch.bind(chromium);
chromium.launch = async (...options) => {
  const browser = await launch(...options), newContext = browser.newContext.bind(browser);
  browser.newContext = async (...options) => {
    const context = await newContext(...options), newPage = context.newPage.bind(context);
    context.newPage = async () => {
      const page = await newPage(); page.setDefaultTimeout(TIMEOUT); const press = page.keyboard.press.bind(page.keyboard);
      page.keyboard.press = async (...key) => { await ready(page); await press(...key); };
      if (SLOW) await (await context.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: SLOW });
      return page;
    };
    return context;
  };
  return browser;
};

let errors = 0;
function ok(name, passed) {
  if (!passed) errors++;
  console.log((passed ? "ok      " : "FEHLER  ") + name);
}
function finish() {
  console.log(errors ? `\n${errors} Fehler, Zufall wiederholen mit SEED=${SEED}` : "\nAlles bestanden");
  process.exitCode = errors ? 1 : 0;
}

/* Aushänge mit Wirkung und Fundsachen kommen zufällig, Mini-Games unterbrechen: Alle sind deshalb abgeschaltet, außer mit effects */
function withoutEffects() { BALANCE.NOTICE_EFFECTS_PER_WEEK = [0, 0]; BALANCE.FINDS.AFTER_FIELDS = []; BALANCE.MINIGAMES.HEDGE.PER_WEEK = BALANCE.MINIGAMES.FORM.QUESTIONS = BALANCE.MINIGAMES.SCALE.PER_WEEK = BALANCE.MINIGAMES.COMPOSURE.PER_WEEK = 0; BALANCE.MINIGAMES.ROOT.AFTER_FIELDS = []; }
/* Auf dem Startbildschirm Woche (1) oder Saison (2) wählen */
async function start(page, mode = "week", effects = false) {
  await page.waitForFunction(() => parzelle17.startScreen, null, { timeout: TIMEOUT });
  if (!effects) await page.evaluate(withoutEffects);
  await press(page, mode === "season" ? "2" : "1");
}
async function reload(page, mode) { await page.reload(); await start(page, mode); }

/* Neue Seite; ohne mode bleibt sie auf dem Startbildschirm stehen */
async function newPage(browser, name = "", mode = "week", effects = false) {
  const context = await browser.newContext({ locale: "de-DE", viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  await page.addInitScript(seedRandom, [SEED, name]);
  if (!effects) await page.addInitScript(`addEventListener("DOMContentLoaded", ${withoutEffects})`); // auch wenn ein Skript selbst neu lädt, ohne start()
  page.on("pageerror", e => ok(`${name} Skriptfehler: ${e.stack}`, false));
  await page.goto(PAGE_URL);
  if (mode) await start(page, mode, effects);
  return page;
}
const image = (page, name) => page.screenshot({ path: path.join(SCREENSHOTS, name + ".png") });
const dialogShown = page => page.waitForFunction(() => parzelle17.dialogOpen, null, { timeout: TIMEOUT });

/* Ob das Spiel so weit kommt. Es rechnet in Spielzeit, und die hinkt auf einem ausgelasteten Rechner nach: deshalb nicht nach einer festen Pause nachsehen */
const reaches = (page, condition, value = null) => page.waitForFunction(condition, value, { timeout: TIMEOUT }).then(() => true, () => false);

/* Taste, sobald das Spiel sie annimmt, und eine kurze Pause danach */
async function press(page, t) {
  await page.keyboard.press(t);
  await page.waitForTimeout(80);
}
/* Klick auf Kartenkoordinaten (960 × 600) */
async function click(page, x, y) {
  await ready(page);
  const r = await page.locator("#map").boundingBox();
  await page.mouse.click(r.x + x / 960 * r.width, r.y + y / 600 * r.height);
}
const fieldCenter = i => [280 + i % 8 * 60, 186 + Math.floor(i / 8) * 60];

module.exports = { chromium, ENGINE, PAGE_URL, TIMEOUT, ready, reaches, ok, finish, newPage, start, reload, image, dialogShown, press, click, fieldCenter };
