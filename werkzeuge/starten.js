"use strict";
/* Spiel lokal ausprobieren: baut bei jedem Laden der Seite neu. Datei ändern, Seite neu laden, fertig. */
const fs = require("fs"), path = require("path"), http = require("http");
const { baue, DIST } = require("./bauen");

const ARTEN = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };

/* ordner() liefert bei jeder Anfrage den Ordner mit dem fertigen Spiel, ort ist der Pfad davor */
function server(ordner, { ort = "/", cache = "no-store", vorSeite = () => {} } = {}) {
  return http.createServer((anfrage, antwort) => {
    const ende = (status, art, inhalt) => { antwort.writeHead(status, { "content-type": art, "cache-control": cache }); antwort.end(inhalt); };
    try {
      const pfad = decodeURIComponent(anfrage.url.split("?")[0]);
      if (!pfad.startsWith(ort)) return ende(404, "text/plain");
      const name = pfad.slice(ort.length) || "index.html";
      if (name === "index.html") vorSeite();
      const wurzel = path.resolve(ordner()), datei = path.resolve(wurzel, name);
      if (!datei.startsWith(wurzel + path.sep) || !fs.statSync(datei, { throwIfNoEntry: false })?.isFile()) return ende(404, "text/plain");
      ende(200, ARTEN[path.extname(datei)] || "text/plain", fs.readFileSync(datei));
    } catch (e) { console.error(e.message); ende(500, "text/plain; charset=utf-8", e.message); }
  });
}

module.exports = { server };
if (require.main === module) {
  const port = Number(process.env.PORT) || 8017;
  server(() => DIST, { vorSeite: () => baue({ entwicklung: true }) })
    .listen(port, "127.0.0.1", () => console.log(`Parzelle 17 läuft auf http://localhost:${port}/ (beenden mit Strg+C)`));
}
