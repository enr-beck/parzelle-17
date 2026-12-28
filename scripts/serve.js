"use strict";
/* Spiel lokal ausprobieren: baut bei jedem Laden der Seite neu. Datei ändern, Seite neu laden, fertig. */
const fs = require("fs"), path = require("path"), http = require("http");
const { build, DIST } = require("./build");

const MIME_TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };

/* dir() liefert bei jeder Anfrage den Ordner mit dem fertigen Spiel, base ist der Pfad davor */
function server(dir, { base = "/", cache = "no-store", beforePage = () => {} } = {}) {
  return http.createServer((request, response) => {
    const reply = (status, type, content) => { response.writeHead(status, { "content-type": type, "cache-control": cache }); response.end(content); };
    try {
      const pathname = decodeURIComponent(request.url.split("?")[0]);
      if (!pathname.startsWith(base)) return reply(404, "text/plain");
      const name = pathname.slice(base.length) || "index.html";
      if (name === "index.html") beforePage();
      const root = path.resolve(dir()), file = path.resolve(root, name);
      if (!file.startsWith(root + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) return reply(404, "text/plain");
      reply(200, MIME_TYPES[path.extname(file)] || "text/plain", fs.readFileSync(file));
    } catch (e) { console.error(e.message); reply(500, "text/plain; charset=utf-8", e.message); }
  });
}

module.exports = { server };
if (require.main === module) {
  const port = Number(process.env.PORT) || 8017;
  server(() => DIST, { beforePage: () => build({ dev: true }) })
    .listen(port, "127.0.0.1", () => console.log(`Parzelle 17 läuft auf http://localhost:${port}/ (beenden mit Strg+C)`));
}
