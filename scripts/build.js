"use strict";
/* Baut das fertige Spiel aus src/ und public/ nach dist/:
   Skripte und CSS werden je eine Datei, public/ wird unverändert kopiert,
   der Service Worker bekommt die Dateiliste und die Kennung der Fassung. */
const fs = require("fs"), path = require("path"), { createHash } = require("crypto");
const esbuild = require("esbuild");

const ROOT = path.join(__dirname, ".."), DIST = path.join(ROOT, "dist");
const src = p => path.join(ROOT, "src", p);

/* Alle Dateien eines Ordners als Pfade mit /, sortiert, damit die Fassung überall gleich ausfällt */
const files = dir => fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(d => d.isFile()).map(d => path.relative(dir, path.join(d.parentPath, d.name)).split(path.sep).join("/")).sort();

/* Die beiden Changelogs landen als Text im Spiel („Was ist neu?“). tests/changelog.js bündelt damit denselben Code */
const LOADER = { ".md": "text" };

/* dev: lesbar statt verkleinert, Fehlermeldungen zeigen auf die Dateien in src/ */
function build({ target = DIST, version, dev = false } = {}) {
  const options = { bundle: true, minify: !dev, sourcemap: dev && "inline", charset: "utf8", target: "es2022", loader: LOADER, logLevel: "silent" };
  const script = esbuild.buildSync({ ...options, entryPoints: [src("js/main.ts")], format: "iife", write: false });
  // Schriften liegen in public/ und stehen im CSS mit ihrem Pfad in dist/
  const style = esbuild.buildSync({ ...options, entryPoints: [src("css/style.css")], external: ["fonts/*"], write: false });

  fs.rmSync(target, { recursive: true, force: true });
  fs.cpSync(path.join(ROOT, "public"), target, { recursive: true });
  fs.copyFileSync(src("index.html"), path.join(target, "index.html"));
  fs.writeFileSync(path.join(target, "game.js"), script.outputFiles[0].contents);
  fs.writeFileSync(path.join(target, "style.css"), style.outputFiles[0].contents);

  const all = files(target), sw = fs.readFileSync(src("js/sw.ts"), "utf8");
  if (!version) { // gleicher Inhalt, gleiche Kennung: Nur echte Änderungen am Spiel melden eine neue Fassung
    const hash = createHash("sha256").update(sw);
    for (const d of all) hash.update(`\0${d}\0`).update(fs.readFileSync(path.join(target, d)));
    version = hash.digest("hex").slice(0, 12);
  }
  const precache = all.filter(d => !d.endsWith(".txt")).map(d => d === "index.html" ? "./" : d);
  fs.writeFileSync(path.join(target, "sw.js"), esbuild.transformSync(sw, {
    loader: "ts",
    minify: !dev, charset: "utf8", define: { __VERSION__: JSON.stringify(version), __FILES__: JSON.stringify(precache) },
  }).code);
  return { target, version, files: precache.length };
}

module.exports = { build, DIST, LOADER };
if (require.main === module) {
  const { version, files } = build();
  console.log(`dist/ gebaut: Fassung ${version}, ${files} Dateien offline verfügbar`);
}
