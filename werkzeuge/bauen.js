"use strict";
/* Baut das fertige Spiel aus src/ und public/ nach dist/:
   Skripte und CSS werden je eine Datei, public/ wird unverändert kopiert,
   der Service Worker bekommt die Dateiliste und die Kennung der Fassung. */
const fs = require("fs"), path = require("path"), { createHash } = require("crypto");
const esbuild = require("esbuild");

const WURZEL = path.join(__dirname, ".."), DIST = path.join(WURZEL, "dist");
const quelle = p => path.join(WURZEL, "src", p);

/* Alle Dateien eines Ordners als Pfade mit /, sortiert, damit die Fassung überall gleich ausfällt */
const dateien = ordner => fs.readdirSync(ordner, { recursive: true, withFileTypes: true })
  .filter(d => d.isFile()).map(d => path.relative(ordner, path.join(d.parentPath, d.name)).split(path.sep).join("/")).sort();

/* entwicklung: lesbar statt verkleinert, Fehlermeldungen zeigen auf die Dateien in src/ */
function baue({ ziel = DIST, fassung, entwicklung = false } = {}) {
  const optionen = { bundle: true, minify: !entwicklung, sourcemap: entwicklung && "inline", charset: "utf8", target: "es2022", logLevel: "silent" };
  const skript = esbuild.buildSync({ ...optionen, entryPoints: [quelle("js/start.js")], format: "iife", write: false });
  // Schriften liegen in public/ und stehen im CSS mit ihrem Pfad in dist/
  const stil = esbuild.buildSync({ ...optionen, entryPoints: [quelle("css/stil.css")], external: ["fonts/*"], write: false });

  fs.rmSync(ziel, { recursive: true, force: true });
  fs.cpSync(path.join(WURZEL, "public"), ziel, { recursive: true });
  fs.copyFileSync(quelle("index.html"), path.join(ziel, "index.html"));
  fs.writeFileSync(path.join(ziel, "spiel.js"), skript.outputFiles[0].contents);
  fs.writeFileSync(path.join(ziel, "stil.css"), stil.outputFiles[0].contents);

  const alle = dateien(ziel), sw = fs.readFileSync(quelle("js/sw.js"), "utf8");
  if (!fassung) { // gleicher Inhalt, gleiche Kennung: Nur echte Änderungen am Spiel melden eine neue Fassung
    const summe = createHash("sha256").update(sw);
    for (const d of alle) summe.update(`\0${d}\0`).update(fs.readFileSync(path.join(ziel, d)));
    fassung = summe.digest("hex").slice(0, 12);
  }
  const vorrat = alle.filter(d => !d.endsWith(".txt")).map(d => d === "index.html" ? "./" : d);
  fs.writeFileSync(path.join(ziel, "sw.js"), esbuild.transformSync(sw, {
    minify: !entwicklung, charset: "utf8", define: { __FASSUNG__: JSON.stringify(fassung), __DATEIEN__: JSON.stringify(vorrat) },
  }).code);
  return { ziel, fassung, dateien: vorrat.length };
}

module.exports = { baue, DIST };
if (require.main === module) {
  const { fassung, dateien } = baue();
  console.log(`dist/ gebaut: Fassung ${fassung}, ${dateien} Dateien offline verfügbar`);
}
