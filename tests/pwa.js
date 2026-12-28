"use strict";
/* App-Fassung: baut das Spiel wie bei der Veröffentlichung, liefert es unter /parzelle-17/ aus und prüft
   Installierbarkeit, Start ohne Netz und den Wechsel auf eine neue Fassung. */
const fs = require("fs"), os = require("os"), path = require("path");
const { chromium, ok, fertig, bild, dialogDa, taste } = require("./hilfe");
const { baue: baueNach } = require("../werkzeuge/bauen"), { server: liefere } = require("../werkzeuge/starten");

const ORT = "/parzelle-17/";
const baue = fassung => baueNach({ fassung, ziel: fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-")) }).ziel;
const kennung = () => { const { fassung, ziel } = baueNach({ ziel: fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-")) }); fs.rmSync(ziel, { recursive: true }); return fassung; };

(async () => {
  ok("Gleicher Inhalt, gleiche Fassung", kennung() === kennung());
  let seiten = baue("eins"); const abbau = [seiten];
  const server = liefere(() => seiten, { ort: ORT, cache: "max-age=600" });
  await new Promise(f => server.listen(0, "127.0.0.1", f));
  const adresse = `http://localhost:${server.address().port}${ORT}?pwa`;
  const browser = await chromium.launch();
  try {
    const kontext = await browser.newContext({ viewport: { width: 1280, height: 800 } }), seite = await kontext.newPage();
    seite.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
    const geladen = new Set(); seite.on("response", r => { geladen.add(new URL(r.url()).pathname.slice(ORT.length)); if (r.status() >= 400) ok(`${r.url()} antwortet mit ${r.status()}`, false); });
    await seite.goto(adresse); await dialogDa(seite);
    await seite.evaluate(() => Promise.all([navigator.serviceWorker.ready, document.fonts.ready]));

    const cdp = await kontext.newCDPSession(seite), m = await cdp.send("Page.getAppManifest");
    ok("Manifest ohne Fehler", !!m.data && !m.errors.length);
    const maengel = (await cdp.send("Page.getInstallabilityErrors")).installabilityErrors.map(x => x.errorId).filter(x => x !== "in-incognito");
    ok("Installierbar " + maengel.join(", "), !maengel.length);
    const vorrat = () => seite.evaluate(async () => { const n = await caches.keys(); return { n, d: (await (await caches.open(n[0])).keys()).map(r => new URL(r.url).pathname) }; });
    let v = await vorrat();
    ok("Vorrat trägt die Fassung", v.n.join() === "parzelle17-eins");
    const fehlt = [...geladen].filter(d => d !== "sw.js" && !v.d.includes(ORT + d));
    ok("Alle geladenen Dateien im Vorrat " + fehlt.join(", "), geladen.size >= 6 && !fehlt.length);

    await seite.evaluate(() => caches.open("fremde-seite"));
    await taste(seite, "Digit1"); await taste(seite, "Digit1"); // Bescheid und Anleitung
    await seite.evaluate(() => { parzelle17.stand.geld = 77; });

    // Server ganz weg, nicht nur offline geschaltet
    const port = server.address().port; server.closeAllConnections(); await new Promise(f => server.close(f));
    await seite.reload(); await dialogDa(seite);
    ok("Startet ohne Netz", await seite.evaluate(() => !!navigator.serviceWorker.controller));
    ok("Spielstand bleibt erhalten", await seite.evaluate(() => parzelle17.stand.geld) === 77);
    ok("Schriften ohne Netz", await seite.evaluate(async () => (await document.fonts.load("700 20px 'Grenze Gotisch'")).length === 1));
    await seite.goto(adresse.replace("?", "index.html?")); await dialogDa(seite); ok("Auch index.html ohne Netz", true);
    await bild(seite, "pwa-offline");

    seiten = baue("zwei"); abbau.push(seiten); fs.appendFileSync(path.join(seiten, "spiel.js"), "\nwindow.fassungZwei = true;\n");
    await new Promise(f => server.listen(port, "127.0.0.1", f));
    await seite.goto(adresse); await seite.locator("#app").waitFor({ timeout: 9000 });
    ok("Neue Fassung wartet auf den Knopf", await seite.locator("#app").textContent() === "Neue Fassung" && !await seite.evaluate(() => window.fassungZwei));
    await seite.evaluate(() => { document.getElementById("app").click(); });
    await seite.waitForFunction(() => window.fassungZwei, null, { timeout: 9000 }); await dialogDa(seite);
    ok("Knopf übernimmt die neue Fassung", true);
    await seite.waitForFunction(async () => !(await caches.keys()).includes("parzelle17-eins"), null, { timeout: 9000 });
    ok("Alter Vorrat gelöscht, fremder nicht", (await seite.evaluate(() => caches.keys())).sort().join() === "fremde-seite,parzelle17-zwei");
    ok("Spielstand übersteht den Wechsel", await seite.evaluate(() => parzelle17.stand.geld) === 77);
  } finally { await browser.close(); server.closeAllConnections(); server.close(); abbau.forEach(o => fs.rmSync(o, { recursive: true, force: true })); }
  fertig();
})().catch(e => { ok(e.stack, false); fertig(); });
