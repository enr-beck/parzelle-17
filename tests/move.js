"use strict";
/* Umzug: Die alte Adresse gibt Spielstand und Einstellungen mit, die neue übernimmt sie oder fragt, installierte Apps finden den Weg. */
const fs = require("fs"), os = require("os"), path = require("path");
const { chromium, ok, finish, image, start, press, dialogShown, TIMEOUT } = require("./helpers");
const { build, buildMove } = require("../scripts/build"), { server: serve } = require("../scripts/serve");

const ADDRESS = "https://parzelle-17.softcapgames.com/", BASE = "/parzelle-17/", folder = () => fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-"));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2" };
const game = build({ target: folder() }).target, move = buildMove({ target: folder() }).target;
let old = move; const server = serve(() => old, { base: BASE }); // was die alte Adresse gerade ausliefert
const oldAddress = () => `http://localhost:${server.address().port}${BASE}`;
const startScreen = page => page.waitForFunction(() => window.parzelle17?.startScreen, null, { timeout: TIMEOUT });
const item = (page, name) => page.evaluate(name => localStorage.getItem(`parzelle17.${name}`), name);
const title = page => page.textContent("#dialog-title");

/* Neuer Browser, in dem die neue Adresse das eben gebaute Spiel liefert. saved: was an der alten Adresse schon im Speicher liegt */
async function visitor(browser, saved, options = {}) {
  const context = await browser.newContext({ locale: "de-DE", viewport: { width: 1280, height: 800 }, ...options }), page = await context.newPage();
  page.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
  await context.route(`${ADDRESS}**`, route => {
    const file = path.join(game, new URL(route.request().url()).pathname.replace(/\/$/, "/index.html"));
    // Ein Service Worker ginge an dieser Umleitung vorbei ins echte Netz
    return file.endsWith("sw.js") || !fs.existsSync(file) ? route.fulfill({ status: 404 }) : route.fulfill({ body: fs.readFileSync(file), contentType: TYPES[path.extname(file)] || "text/plain" });
  });
  if (saved) { await page.goto(oldAddress() + "fonts/LICENSE.txt"); await page.evaluate(s => Object.entries(s).forEach(([k, x]) => localStorage.setItem(`parzelle17.${k}`, x)), saved); }
  return page;
}

/* Ein echter Stand, wie ihn das Spiel speichert */
async function savedGame(browser) {
  const page = await visitor(browser); await page.goto(ADDRESS); await start(page); await dialogShown(page); await press(page, "1"); await press(page, "1");
  await page.evaluate(() => { parzelle17.state.day = 4; parzelle17.state.money = 41; }); await page.reload(); await startScreen(page);
  const saved = await page.evaluate(() => Object.fromEntries(["week.v2", "records.v2", "mode"].map(k => [k, localStorage.getItem(`parzelle17.${k}`)]))); await page.context().close();
  return { ...saved, language: "en", sound: "off", backgroundMusic: "on", pace: "leisurely", amendments: "many", seenVersion: "0.1.29" };
}

async function moving(browser, saved) {
  const page = await visitor(browser, saved); await page.goto(oldAddress()); await page.locator("#go", { hasText: "Move with my progress" }).waitFor(); await image(page, "move");
  ok("Umzugsseite in der gewählten Sprache", await page.textContent("h1") === "Notice of Relocation");
  await page.locator("#go").click(); await page.waitForURL(`${ADDRESS}**`); await startScreen(page); await dialogShown(page);
  ok("Spielstand übernommen, Adresse aufgeräumt", await title(page) === "File Accepted" && page.url() === ADDRESS);
  ok("Woche und Ordner vollständig", await item(page, "week.v2") === saved["week.v2"] && await item(page, "records.v2") === saved["records.v2"]);
  ok("Einstellungen kommen mit", (await Promise.all(["language", "sound", "backgroundMusic", "pace", "amendments", "seenVersion"].map(k => item(page, k)))).join() === "en,off,on,leisurely,many,0.1.29");
  await page.waitForTimeout(250); await page.locator("#dialog-options button").click(); await press(page, "1"); ok("Die Woche geht weiter", await page.evaluate(() => parzelle17.state.day === 4 && parzelle17.state.money === 41));

  // Wer zurückkommt, soll seinen neueren Stand nicht aus Versehen ersetzen
  await page.evaluate(() => { parzelle17.state.day = 6; }); await page.goto(oldAddress()); await page.locator("#again").waitFor(); await image(page, "move-again");
  ok("Danach führt der große Knopf ohne Spielstand hinüber", await page.getAttribute("#go", "href") === ADDRESS);
  await page.locator("#again").click(); await page.waitForURL(`${ADDRESS}**`); await startScreen(page); await dialogShown(page);
  ok("Liegt dort schon etwas, wird gefragt", /From the old address.*Day 4 of 7.*On this device so far.*Day 6 of 7/s.test(await page.textContent("#dialog-text")));
  await press(page, "1"); ok("Erste Antwort lässt alles so", JSON.parse(await item(page, "week.v2")).day === 6 && await page.evaluate(() => parzelle17.startScreen));
}

/* Das Spiel bleibt stehen, die Website kommt in einen eigenen Tab (in der installierten App: in den Browser) */
async function legalLinksOpenOutside(page, where) {
  await page.context().route("https://www.softcapgames.com/**", route => route.fulfill({ body: "Soft Cap Games" }));
  const before = page.url(), opened = [];
  for (const link of await page.locator(".legal a:visible").all()) { const [tab] = await Promise.all([page.waitForEvent("popup"), link.click()]); await tab.waitForURL("https://www.softcapgames.com/**"); opened.push(new URL(tab.url()).pathname); await tab.close(); }
  ok(`${where}: Impressum und Datenschutz öffnen außerhalb des Spiels`, opened.join() === "/de/imprint/,/de/privacy/" && page.url() === before);
}

async function newcomer(browser) {
  const page = await visitor(browser); await page.goto(oldAddress()); await page.waitForURL(ADDRESS); await startScreen(page);
  ok("Ohne Spielstand geht es sofort zur neuen Adresse", await page.locator("#dialog").isHidden());
  ok("Impressum und Datenschutz am Startbildschirm", (await page.locator("#start .legal a").evaluateAll(l => l.map(a => a.href))).join() === "https://www.softcapgames.com/de/imprint/,https://www.softcapgames.com/de/privacy/");
  for (const [width, height] of [[1280, 800], [1080, 661], [768, 1024], [390, 763], [844, 390]]) {
    await page.setViewportSize({ width, height });
    ok(`Startbildschirm ${width} × ${height}: Knöpfe mittig, Impressum und Datenschutz darunter, ohne Scrollen`, await page.evaluate(() => {
      const start = document.getElementById("start"), legal = document.getElementById("legal").getBoundingClientRect(), rows = {};
      for (const b of document.querySelectorAll("#start-footer button")) if (b.offsetParent) { const r = b.getBoundingClientRect(); (rows[Math.round(r.top)] ??= []).push(r); }
      const centered = l => Math.abs((l[0].left + l.at(-1).right) / 2 - start.clientWidth / 2) <= 1;
      return Object.values(rows).every(l => centered(l) && l.every(r => r.bottom <= legal.top)) && centered([legal]) && start.scrollHeight <= start.clientHeight + 1;
    }));
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  await legalLinksOpenOutside(page, "Startbildschirm");
  await page.goto("about:blank"); await page.goto(ADDRESS + "#progress=Unsinn&language=%3Cb%3E&pace=brisk"); await dialogShown(page);
  ok("Beschädigter Link: abgelehnt, Sprache bleibt", await title(page) === "Annahme verweigert" && await item(page, "language") === "de" && await item(page, "week.v2") === null);
}

/* Die App zeigt noch das Spiel aus ihrem Vorrat, bis „Update laden“ sie zur Umzugsseite bringt */
async function installed(browser, saved) {
  const other = serve(() => folderNow, { base: BASE }); let folderNow = game; await new Promise(f => other.listen(0, "127.0.0.1", f));
  try {
    const address = `http://localhost:${other.address().port}${BASE}?pwa`, page = await visitor(browser);
    await page.goto(address); await startScreen(page); await page.evaluate(() => navigator.serviceWorker.ready);
    await page.evaluate(s => Object.entries(s).forEach(([k, x]) => localStorage.setItem(`parzelle17.${k}`, x)), { ...saved, language: "de" });
    folderNow = move; await page.goto(address); await page.locator("#app", { hasText: "Update laden" }).click(); await page.locator("#go", { hasText: "Mit Spielstand umziehen" }).waitFor();
    ok("Installierte App: „Update laden“ führt zur Umzugsseite", await page.textContent("h1") === "Umzugsbescheid");
    ok("Der alte Vorrat ist gelöscht", !(await page.evaluate(() => caches.keys())).length);
  } finally { other.closeAllConnections(); other.close(); }
}

async function phone(browser, saved) {
  const page = await visitor(browser, { ...saved, language: "de" }, { viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true });
  await page.goto(oldAddress()); await page.locator("#go", { hasText: "Mit Spielstand umziehen" }).waitFor(); await image(page, "move-mobile");
  ok("Umzugsseite passt auf das Handy", await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await legalLinksOpenOutside(page, "Umzugsseite");
  const [file] = await Promise.all([page.waitForEvent("download"), page.locator("#save").tap()]); ok("Spielstand auch als Datei", JSON.parse(fs.readFileSync(await file.path(), "utf8")).week.day === 4);
}

(async () => {
  await new Promise(f => server.listen(0, "127.0.0.1", f)); const browser = await chromium.launch();
  try {
    const saved = await savedGame(browser);
    await Promise.all([moving, newcomer, installed, phone].map(t => t(browser, saved).catch(e => ok(`${t.name}: ${e.message}`, false))));
  } finally { await browser.close(); server.closeAllConnections(); server.close(); [game, move].forEach(d => fs.rmSync(d, { recursive: true, force: true })); }
  finish();
})();
