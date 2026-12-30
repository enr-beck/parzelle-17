"use strict";
/* App-Fassung: baut das Spiel wie bei der Veröffentlichung, liefert es unter /parzelle-17/ aus und prüft
   Installierbarkeit, Start ohne Netz und den Wechsel auf eine neue Fassung. */
const fs = require("fs"), os = require("os"), path = require("path");
const { chromium, ok, finish, image, start, press, TIMEOUT } = require("./helpers");
const { build: buildTo } = require("../scripts/build"), { server: serve } = require("../scripts/serve");

const BASE_PATH = "/parzelle-17/";
const build = version => buildTo({ version, target: fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-")) }).target;
const versionId = () => { const { version, target } = buildTo({ target: fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-")) }); fs.rmSync(target, { recursive: true }); return version; };

(async () => {
  ok("Gleicher Inhalt, gleiche Fassung", versionId() === versionId());
  let pages = build("one"); const cleanup = [pages];
  const server = serve(() => pages, { base: BASE_PATH, cache: "max-age=600" });
  await new Promise(f => server.listen(0, "127.0.0.1", f));
  const address = `http://localhost:${server.address().port}${BASE_PATH}?pwa`;
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ locale: "de-DE", viewport: { width: 1280, height: 800 } }), page = await context.newPage();
    page.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
    const loaded = new Set(); page.on("response", r => { loaded.add(new URL(r.url()).pathname.slice(BASE_PATH.length)); if (r.status() >= 400) ok(`${r.url()} antwortet mit ${r.status()}`, false); });
    await page.goto(address); await start(page);
    await page.evaluate(() => Promise.all([navigator.serviceWorker.ready, document.fonts.ready]));

    const cdp = await context.newCDPSession(page), m = await cdp.send("Page.getAppManifest");
    ok("Manifest ohne Fehler", !!m.data && !m.errors.length);
    const problems = (await cdp.send("Page.getInstallabilityErrors")).installabilityErrors.map(x => x.errorId).filter(x => x !== "in-incognito");
    ok("Installierbar " + problems.join(", "), !problems.length);
    const cached = () => page.evaluate(async () => { const n = await caches.keys(); return { n, d: (await (await caches.open(n[0])).keys()).map(r => new URL(r.url).pathname) }; });
    let v = await cached();
    ok("Vorrat trägt die Fassung", v.n.join() === "parzelle17-one");
    const missing = [...loaded].filter(d => d !== "sw.js" && !v.d.includes(BASE_PATH + d));
    ok("Alle geladenen Dateien im Vorrat " + missing.join(", "), loaded.size >= 6 && !missing.length);

    await page.evaluate(() => caches.open("foreign-site"));
    await press(page, "Digit1"); await press(page, "Digit1"); // Bescheid und Anleitung
    await page.evaluate(() => { parzelle17.state.money = 77; });

    // Server ganz weg, nicht nur offline geschaltet
    const port = server.address().port; server.closeAllConnections(); await new Promise(f => server.close(f));
    await page.reload(); await start(page);
    ok("Startet ohne Netz", await page.evaluate(() => !!navigator.serviceWorker.controller));
    ok("Spielstand bleibt erhalten", await page.evaluate(() => parzelle17.state.money) === 77);
    ok("Schriften ohne Netz", await page.evaluate(async () => (await document.fonts.load("700 20px 'Grenze Gotisch'")).length === 1));
    await page.goto(address.replace("?", "index.html?")); await start(page); ok("Auch index.html ohne Netz", true);
    await image(page, "pwa-offline");
    const visit = await context.newPage(); await visit.addInitScript(() => Object.defineProperty(navigator, "webdriver", { get: () => false }));
    await visit.goto(address); ok("Intro ohne Netz", await visit.locator("#softcap-splash").isVisible()); await visit.close();

    pages = build("two"); cleanup.push(pages); fs.appendFileSync(path.join(pages, "game.js"), "\nwindow.versionTwo = true;\n");
    await new Promise(f => server.listen(port, "127.0.0.1", f));
    // Von selbst fragt der Browser erst nach, wenn er Zeit hat, unter Last manchmal gar nicht. Wie beim Zurückkommen in die App nachsehen lassen
    await page.goto(address); await page.waitForFunction(() => { document.dispatchEvent(new Event("visibilitychange")); return !document.getElementById("app").hidden; }, null, { timeout: TIMEOUT, polling: 1000 });
    ok("Neue Fassung wartet auf den Knopf", await page.locator("#app").textContent() === "Update laden" && !await page.evaluate(() => window.versionTwo));
    ok("Startbildschirm erklärt das Update", await page.locator("#update-hint").isVisible());
    await image(page, "pwa-update-start");
    await page.setViewportSize({ width: 390, height: 763 }); await image(page, "pwa-update-mobile");
    await start(page); await press(page, "Digit1"); await image(page, "pwa-update-game-mobile");
    ok("Knopf bleibt im Spiel sichtbar", await page.locator("#app").isVisible() && !await page.locator("#update-hint").isVisible());
    await page.setViewportSize({ width: 800, height: 360 }); await image(page, "pwa-update-landscape");
    await page.evaluate(() => { document.getElementById("app").click(); });
    await page.waitForFunction(() => window.versionTwo, null, { timeout: TIMEOUT }); await start(page);
    ok("Knopf übernimmt die neue Fassung", true);
    await page.waitForFunction(async () => !(await caches.keys()).includes("parzelle17-one"), null, { timeout: TIMEOUT });
    ok("Alter Vorrat gelöscht, fremder nicht", (await page.evaluate(() => caches.keys())).sort().join() === "foreign-site,parzelle17-two");
    ok("Spielstand übersteht den Wechsel", await page.evaluate(() => parzelle17.state.money) === 77);
  } finally { await browser.close(); server.closeAllConnections(); server.close(); cleanup.forEach(o => fs.rmSync(o, { recursive: true, force: true })); }
  finish();
})().catch(e => { ok(e.stack, false); finish(); });
