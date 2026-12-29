"use strict";
/* Veröffentlichung auf dem Server: deploy/deploy.sh in einem eigenen Ordner, und mit CADDY=<Pfad> die Seite
   aus deploy/setup.sh in einem echten Caddy. Braucht bash, deshalb nicht Teil von npm test. */
const fs = require("fs"), os = require("os"), path = require("path"), { execFileSync, spawn, spawnSync } = require("child_process");

const script = name => path.join(__dirname, "../deploy", name), work = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-deploy-")), web = path.join(work, "web");
const env = { ...process.env, TEST_WEB_DIR: web }, PORT = 18083, HOST = "parzelle-17.softcapgames.com";
let errors = 0;
const ok = (name, passed) => { if (!passed) errors++; console.log((passed ? "ok      " : "FEHLER  ") + name); };

const version = n => String(n).repeat(40);
function deploy(n, { name = version(n), without = "" } = {}) {
  const build = fs.mkdtempSync(path.join(work, "build-")), files = { "version.txt": name, "index.html": `Fassung ${n}`, "game.js": "x", "style.css": "x", "sw.js": "x" };
  for (const [file, text] of Object.entries(files)) if (file !== without) fs.writeFileSync(path.join(build, file), text);
  execFileSync("tar", ["-czf", `${build}.tgz`, "-C", build, "."]);
  return spawnSync("bash", [script("deploy.sh"), version(n), `${build}.tgz`], { env, encoding: "utf8" }).status === 0;
}
const live = () => fs.readFileSync(path.join(web, "current/index.html"), "utf8"), kept = () => fs.readdirSync(path.join(web, "releases")).length;

async function checkCaddy(caddy) {
  const site = execFileSync("bash", [script("setup.sh")], { env: { ...env, PRINT: "site" }, encoding: "utf8" }), file = path.join(work, "Caddyfile");
  ok("Server und Spiel nennen dieselbe Adresse", site.startsWith(`${HOST} {`) && fs.readFileSync(path.join(__dirname, "../src/js/address.ts"), "utf8").includes(`"https://${HOST}/"`));
  fs.writeFileSync(file, `{\n\tadmin off\n\tauto_https off\n}\n${site.replace(HOST, `http://localhost:${PORT}`)}`);
  const server = spawn(caddy, ["run", "--config", file, "--adapter", "caddyfile"], { stdio: "ignore" });
  try {
    const get = name => fetch(`http://localhost:${PORT}/${name}`);
    for (let i = 0; i < 50 && !await get("").catch(() => null); i++) await new Promise(f => setTimeout(f, 100));
    const page = await get("");
    ok("Caddy liefert die aktuelle Fassung", await page.text() === "Fassung 4");
    ok("Browser fragen immer nach", page.headers.get("cache-control") === "no-cache" && (await get("sw.js")).headers.get("cache-control") === "no-cache");
    ok("Fremde Skripte sind gesperrt", /script-src 'self';/.test(page.headers.get("content-security-policy")));
  } finally { server.kill(); }
}

(async () => {
  try {
    fs.mkdirSync(path.join(web, "releases"), { recursive: true });
    for (const n of [1, 2, 3, 4]) ok(`Fassung ${n} veröffentlicht`, deploy(n) && live() === `Fassung ${n}`);
    ok("Nur die drei neuesten bleiben", kept() === 3);
    ok("Falsche Fassung im Archiv: nichts ändert sich", !deploy(5, { name: version(9) }) && live() === "Fassung 4" && kept() === 3);
    ok("Unvollständiges Archiv: nichts ändert sich", !deploy(5, { without: "sw.js" }) && live() === "Fassung 4" && kept() === 3);
    if (process.env.CADDY) await checkCaddy(process.env.CADDY);
  } finally { fs.rmSync(work, { recursive: true, force: true }); }
  console.log(errors ? `\n${errors} Fehler` : "\nAlles bestanden"); process.exitCode = errors ? 1 : 0;
})();
