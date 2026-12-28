"use strict";
/* App-Fassung: baut das Spiel wie pages.yml, liefert es unter /parzelle-17/ aus und prüft
   Installierbarkeit, Start ohne Netz und den Wechsel auf eine neue Fassung. */
const fs = require("fs"), os = require("os"), path = require("path"), http = require("http");
const { execFileSync } = require("child_process");
const { chromium, ok, fertig, bild, dialogDa, taste } = require("./hilfe");

const WURZEL = path.join(__dirname, ".."), ORT = "/parzelle-17/";
const ARTEN = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };

function baue(fassung) { // führt den Kopierschritt aus pages.yml in einem Wegwerfordner aus
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-"));
  for (const d of execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { cwd: WURZEL, encoding: "utf8" }).trim().split("\n")) fs.cpSync(path.join(WURZEL, d), path.join(ordner, d));
  const schritt = fs.readFileSync(path.join(WURZEL, ".github/workflows/pages.yml"), "utf8").match(/run: \|\n((?: {10}.*\n)+)/)[1];
  execFileSync("bash", ["-ec", schritt], { cwd: ordner, env: { ...process.env, GITHUB_SHA: fassung } });
  return path.join(ordner, "_site");
}

(async () => {
  let seiten = baue("eins"); const abbau = [path.dirname(seiten)];
  const server = http.createServer((q, a) => {
    const p = decodeURIComponent(q.url.split("?")[0]), datei = path.join(seiten, p.slice(ORT.length) || "index.html");
    if (!p.startsWith(ORT) || !fs.existsSync(datei)) { a.writeHead(404); return a.end(); }
    a.writeHead(200, { "content-type": ARTEN[path.extname(datei)] || "text/plain", "cache-control": "max-age=600" }); a.end(fs.readFileSync(datei));
  });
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
    ok("Alle geladenen Dateien im Vorrat " + fehlt.join(", "), geladen.size > 10 && !fehlt.length);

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

    seiten = baue("zwei"); abbau.push(path.dirname(seiten)); fs.appendFileSync(path.join(seiten, "texte.js"), "\nwindow.fassungZwei = true;\n");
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
