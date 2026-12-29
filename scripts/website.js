"use strict";
/* Legt in dist/website/ ab, was softcapgames.com über das Spiel zeigt: Texte, Bilder und Höhepunkte aus den Changelogs.
   Es geht mit dem Spiel online, und die Website holt es sich jede Nacht. Das Format beschreibt das README von softcapgames-website.
   Läuft nach dem Build: So steht nichts davon in der Dateiliste für das Spielen ohne Netz. */
const fs = require("fs"), os = require("os"), path = require("path");
const esbuild = require("esbuild"), { chromium } = require("playwright");
const { DIST, LOADER } = require("./build"), { DESKTOP, PHONE, open, settle, play, plantGarden, talk } = require("./play");

const ROOT = path.join(__dirname, ".."), OUT = path.join(DIST, "website"), LOCALES = { de: "de-DE", en: "en-GB" };

/* Skripte des Spiels laufen nicht direkt in Node, weil sie Markdown einbinden */
function load(file) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-website-")), outfile = path.join(dir, "module.js");
  try { esbuild.buildSync({ entryPoints: [path.join(ROOT, "src/js", file)], outfile, bundle: true, format: "cjs", loader: LOADER, logLevel: "silent" }); return require(outfile); } finally { fs.rmSync(dir, { recursive: true }); }
}
const { parseChangelog, highlights } = load("changelog.ts"), texts = require("./website-texts")(load("balance.ts"));

/* Der Browser macht aus den Bildern WebP, das ist viel kleiner */
async function save(converter, png, name) {
  const { url, width, height } = await converter.evaluate(async data => {
    const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode();
    const canvas = document.createElement("canvas"); canvas.width = image.width; canvas.height = image.height; canvas.getContext("2d").drawImage(image, 0, 0);
    return { url: canvas.toDataURL("image/webp", .85), width: image.width, height: image.height };
  }, png.toString("base64"));
  fs.writeFileSync(path.join(OUT, `${name}.webp`), Buffer.from(url.split(",")[1], "base64")); return { file: `${name}.webp`, width, height };
}

const back = async page => { while (await page.evaluate(() => parzelle17.dialogOpen)) { await settle(page); await page.locator("#dialog-options button:enabled").last().click(); await settle(page); } };
const setState = (page, changes) => page.evaluate(a => { Object.assign(parzelle17.state, a); parzelle17.render(); }, changes);

async function pageOf(browser, converter, language) {
  const locale = LOCALES[language], { alt, screens, gallery, pictures, ...rest } = texts[language], taken = {};
  const shoot = async (page, name) => { await settle(page); taken[name] = await save(converter, await page.screenshot(), `${name}-${language}`); };
  const desktop = async () => {
    const page = await open(browser, { ...DESKTOP, locale }); await shoot(page, "start");
    await page.evaluate(() => { BALANCE.MINIGAMES.HEDGE.PER_WEEK = 2; });
    await play(page, "season"); await plantGarden(page); await shoot(page, "garden");
    await talk(page); await shoot(page, "talk"); await back(page);

    await setState(page, { x: 500, y: 136, tool: "shears", energy: 20, hedge: 125 }); await settle(page); await page.keyboard.press("e"); await page.waitForFunction(() => parzelle17.game);
    await settle(page); await page.keyboard.down("ArrowRight"); await page.waitForFunction(() => parzelle17.game.shears.x > 260); await page.keyboard.up("ArrowRight"); await shoot(page, "hedge"); await page.keyboard.press("1"); await back(page);

    await setState(page, { x: 114, y: 290, application: null, money: 50 }); await settle(page); await page.keyboard.press("e");
    for (const name of [/Antrag stellen|application/i, /Meinungsfreiheit|Hecke|hedge/i]) { await settle(page); await page.locator("#dialog-options button:enabled", { hasText: name }).first().click(); }
    await page.locator(".form").waitFor(); await page.mouse.move(0, 0); await shoot(page, "form"); await page.context().close();
  };
  const phone = async () => {
    const page = await open(browser, { ...PHONE, locale }); await play(page, "season"); await plantGarden(page); await page.waitForTimeout(1000); await shoot(page, "mobile-garden");
    await talk(page); await shoot(page, "mobile-talk"); await page.context().close();
  };
  /* Gespeicherter Stand nach einer tadellosen Einzelwoche */
  const ruling = async () => {
    const page = await open(browser, { ...PHONE, locale }); await play(page, "week");
    await page.evaluate(() => {
      const key = "parzelle17.week.v2", crops = ["radish", "lettuce", "tomato"]; const s = Object.assign(parzelle17.state, { phase: "ended", filed: true, day: 7, hedge: 119, relationship: 90, outcome: "exemplary", money: 18, extraRules: ["privacy", "cash"] }); s.stats.harvest = 26;
      s.fields = s.fields.map((f, i) => ({ soil: "tilled", crop: crops[Math.floor(i / 8) % 3], growth: 2 })); const saved = JSON.stringify(s);
      addEventListener("pagehide", () => localStorage.setItem(key, saved));
    });
    await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await settle(page);
    await page.locator("#start-week button", { hasText: /[Bb]escheid|ruling/ }).first().click(); await page.waitForFunction(() => parzelle17.dialogOpen); await shoot(page, "mobile-ruling"); await page.context().close();
  };
  await Promise.all([desktop(), phone(), ruling()]);

  const captioned = (name, caption) => ({ ...taken[name], alt: caption, caption });
  return {
    ...rest, picture: { ...taken.garden, alt },
    screens: Object.entries(screens).map(([name, caption]) => captioned(`mobile-${name}`, caption)),
    gallery: { ...gallery, pictures: Object.entries(pictures).map(([name, caption]) => captioned(name, caption)) },
    highlights: highlights(language),
  };
}

(async () => {
  if (!fs.existsSync(path.join(DIST, "index.html"))) throw Error("dist/ fehlt, erst „npm run build“ ausführen");
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
  const browser = await chromium.launch();
  try {
    const converter = await browser.newPage(), languages = Object.keys(LOCALES), pages = await Promise.all(languages.map(language => pageOf(browser, converter, language)));
    const updated = parseChangelog(fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8"))[0].time;
    fs.writeFileSync(path.join(OUT, "page.json"), JSON.stringify({ format: 1, updated, languages, ...Object.fromEntries(languages.map((language, i) => [language, pages[i]])) }, null, 2) + "\n");
    console.log(`dist/website/: Texte, Bilder und ${pages[0].highlights.length} Höhepunkte`);
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message); process.exitCode = 1; });
