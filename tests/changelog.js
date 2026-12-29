"use strict";
/* „Was ist neu?“: Format der beiden Changelogs, sichere Ausgabe und die Ansicht im Spiel. */
const fs = require("fs"), os = require("os"), path = require("path");
const esbuild = require("esbuild");
const { chromium, PAGE_URL, ok, finish, image, press, dialogShown } = require("./helpers");
const { LOADER } = require("../scripts/build");

const FILES = { "CHANGELOG.md": ["Added", "Changed", "Fixed"], "CHANGELOG.de.md": ["Neu", "Geändert", "Behoben"] };
const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const PER_PAGE = 10, KEY = "parzelle17.seenVersion";

function loadParser() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-changelog-")), outfile = path.join(dir, "changelog.js");
  try { esbuild.buildSync({ entryPoints: [path.join(__dirname, "../src/js/changelog.ts")], outfile, bundle: true, format: "cjs", loader: LOADER, logLevel: "silent" }); return require(outfile); } finally { fs.rmSync(dir, { recursive: true }); }
}
const { parseChangelog, entryHtml, isNewer, highlights, markedVersions, HIGHLIGHT } = loadParser();

/* Liefert alles, was an einer Datei nicht stimmt */
function problems(text, allowed) {
  const found = [], headings = text.match(/^##(?!#).*$/gm) || []; let above = null;
  for (const h of headings) {
    const m = h.match(/^## \[(\d+)\.(\d+)\.(\d+)\] - (\d{4}-\d\d-\d\d) (\d\d:\d\d) UTC - \S.*$/); if (!m) { found.push(`Überschrift „${h}“`); continue; }
    const [major, minor, patch] = m.slice(1, 4).map(Number), time = Date.parse(`${m[4]}T${m[5]}Z`);
    if (isNaN(time) || time > Date.now() + 5 * 60000) found.push(`${h}: Zeit ungültig oder in der Zukunft`);
    if (above) { // nächste Patch-Version, oder eine neue Minor-Version ab Patch 0
      if (!(above.major === major && (above.minor === minor ? above.patch === patch + 1 : above.minor === minor + 1 && above.patch === 0))) found.push(`${h}: Lücke oder falsche Reihenfolge`);
      if (time > above.time) found.push(`${h}: später als die Version darüber`);
    }
    above = { major, minor, patch, time };
  }
  if (!headings.length || !headings.at(-1).startsWith("## [0.1.0]")) found.push("beginnt nicht mit 0.1.0");
  for (const part of text.split(/^## /m).slice(1)) {
    const lines = part.split("\n").slice(1).filter(l => l.trim()), groups = lines.filter(l => l.startsWith("### ")).map(l => l.slice(4)), at = `[${part.slice(1, 8)}…`;
    if (lines[0] === HIGHLIGHT && allowed.includes("Added")) lines.shift(); // nur in der englischen Datei, direkt unter der Überschrift
    const order = groups.map(g => allowed.indexOf(g)); if (!groups.length || order.some((n, i) => n < 0 || (i && n <= order[i - 1]))) found.push(`${at} Gruppen ${groups.join(", ")}`);
    if (lines.some((l, i) => !/^(### |- \S)/.test(l) || (l.startsWith("### ") && !lines[i + 1]?.startsWith("- ")))) found.push(`${at} enthält etwas anderes als Gruppen mit Einträgen`);
  }
  return found;
}

function files() {
  for (const [file, allowed] of Object.entries(FILES)) { const l = problems(read(file), allowed); ok(`${file}: Format und Reihenfolge ${l.join(" | ")}`, !l.length); }
  const shape = file => parseChangelog(read(file)).map(v => `${v.version} ${v.time} ${v.groups.map(g => `${g.kind} ${g.entries.length}`).join(", ")}`), en = shape("CHANGELOG.md"), de = shape("CHANGELOG.de.md");
  const different = en.filter((x, i) => x !== de[i]).concat(de.filter((x, i) => x !== en[i])); ok(`Beide Dateien stimmen überein ${different.join(" | ")}`, !different.length);
  ok("Keine Verweise auf Pull Requests in der deutschen Fassung", !/\/pull\//.test(read("CHANGELOG.de.md")));

  const [german, english] = ["de", "en"].map(l => highlights(l)); ok("Höhepunkte für softcapgames.com: höchstens drei, in beiden Sprachen dieselben", english.length > 0 && english.length <= 3 && english.every((h, i) => h.time === german[i].time && h.title !== german[i].title && h.text && german[i].text));
  ok("Höhepunkte werden nur an der Markierung erkannt", markedVersions(`# Kopf\n${HIGHLIGHT}\n## [0.1.2] - x\n\n${HIGHLIGHT}\n\n### Added\n- A\n## [0.1.1] - x\n- ${HIGHLIGHT}\n`).join() === "0.1.2");

  const allowed = FILES["CHANGELOG.md"], entry = (v, time, group = "Added") => `## [${v}] - 2026-12-0${time} 10:00 UTC - Titel\n\n### ${group}\n- Text\n`;
  ok("Prüfung lässt Richtiges durch", !problems(entry("0.2.0", 3) + entry("0.1.1", 2) + entry("0.1.0", 1), allowed).length);
  ok("Prüfung erkennt Lücken, Reihenfolge, Gruppen und Überschriften", [entry("0.1.2", 2) + entry("0.1.0", 1), entry("0.1.1", 1) + entry("0.1.0", 2), entry("0.1.0", 1) + entry("0.1.1", 1), entry("0.1.0", 1, "Removed"), "## 0.1.0 Titel\n"].every(t => problems(t, allowed).length));
}

function parser() {
  const [v, ...others] = parseChangelog("# Kopf\n- Einleitung\n## [0.1.1] - 2026-12-24 09:30 UTC - Fett & <neu>\n\n### Added\n- **Neu** <img src=x onerror=alert(1)> & `Code`, [Verweis](javascript:alert). ([#1](https://example.org/1), [#2](https://example.org/2))\n### Fixed\n- Behoben (wirklich).\n");
  ok("Einleitung ist keine Version", v.version === "0.1.1" && !others.length && v.time === "2026-12-24T09:30Z");
  ok("Verweise auf Pull Requests entfallen, andere Klammern bleiben", !v.groups[0].entries[0].includes("#1") && v.groups[1].entries[0] === "Behoben (wirklich).");
  ok("HTML wird maskiert", entryHtml(v.groups[0].entries[0]) === "<b>Neu</b> &lt;img src=x onerror=alert(1)&gt; &amp; Code, Verweis." && entryHtml(v.title) === "Fett &amp; &lt;neu&gt;");
  ok("Versionen werden als Zahlen verglichen", isNewer("0.1.100", "0.1.99") && isNewer("0.2.0", "0.1.140") && !isNewer("0.1.9", "0.1.10") && !isNewer("0.1.9", "0.1.9"));
}

async function view(browser, locale) {
  const german = locale === "de-DE", timezoneId = "Pacific/Kiritimati", all = parseChangelog(read(german ? "CHANGELOG.de.md" : "CHANGELOG.md")), pages = Math.ceil(all.length / PER_PAGE), check = (t, x) => ok(`${locale}: ${t}`, x); // UTC+14: dort ist oft schon der nächste Tag
  const context = await browser.newContext({ locale, timezoneId, viewport: { width: 1280, height: 800 } }), page = await context.newPage();
  page.on("pageerror", e => check(`Skriptfehler ${e.stack}`, false));
  const day = 86400000, newest = Date.parse(all[0].time), setTime = t => page.clock.setFixedTime(new Date(t)), started = () => page.waitForFunction(() => parzelle17.startScreen), back = async () => { await page.waitForTimeout(200); await page.locator("#dialog-options button").last().click(); };
  await setTime(newest); await page.goto(PAGE_URL); await started();
  check("Erster Besuch: nichts ist ungelesen", !await page.locator("#news b").count() && await page.evaluate(k => localStorage.getItem(k), KEY) === all[0].version);

  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, all[2].version]); await page.reload(); await started();
  check("Knopf nennt zwei ungelesene Versionen", await page.textContent("#news b") === "2" && /2 (ungelesene Versionen|unread versions)/.test(await page.getAttribute("#news", "aria-label")));
  await image(page, `news-start-${locale}`); await page.locator("#news").click(); await dialogShown(page);
  check("Ungelesene Versionen sind markiert", await page.locator(".news details.unread").count() === 2);
  const shown = () => page.$$eval(".news details", l => l.map(d => ({ open: d.open, title: d.querySelector("h4").textContent, time: d.querySelector("time").textContent, version: d.querySelector("summary p").textContent, icons: d.querySelectorAll("summary .kind").length })));
  let l = await shown();
  check("Eine Seite zeigt höchstens zehn Versionen, neueste zuerst", l.length === Math.min(PER_PAGE, all.length) && l.every((d, i) => d.version.includes(all[i].version) && d.icons === all[i].groups.length));
  check("Nur die neueste Version ist offen", l.every((d, i) => d.open === !i));
  check("Uhrzeit in der Zeitzone des Spielers", l.every((d, i) => d.time.includes(new Date(all[i].time).toLocaleTimeString("de-DE", { timeZone: timezoneId, hour: "2-digit", minute: "2-digit" }))));
  const heading = () => page.locator(".news section h3").first().textContent();
  check("Überschrift „Heute“", await heading() === (german ? "Heute" : "Today"));
  check("Farbe einer Art ist zu- und aufgeklappt gleich", await page.evaluate(() => { const c = e => getComputedStyle(e).backgroundColor, d = document.querySelector(".news details"), kind = d.querySelector("h5").className; return c(d.querySelector(`summary .kind.${kind}`)) === c(d.querySelector(`h5 .kind`)); }));
  await image(page, `news-${locale}`);

  await page.locator(".news summary").nth(1).click(); await page.locator(".news summary").nth(0).click(); l = await shown(); check("Klick klappt auf und zu", !l[0].open && l[1].open);
  await page.locator("#dialog-options button").last().focus(); await press(page, "Tab"); await press(page, "Enter"); await press(page, "Tab"); await press(page, "Space"); l = await shown(); check("Tastatur klappt auf und zu", l[0].open && !l[1].open);

  if (pages > 1) {
    const newer = page.locator("#dialog-options button").nth(0), older = page.locator("#dialog-options button").nth(1), label = n => german ? `Seite ${n} von ${pages}` : `Page ${n} of ${pages}`, seen = [...l];
    check("Erste Seite: nur ältere Versionen", await newer.isDisabled() && await older.isEnabled() && await page.textContent("#news-page") === label(1));
    await older.focus();
    for (let n = 2; n <= pages; n++) { await press(page, "Enter"); await dialogShown(page); seen.push(...await shown()); check(`${label(n)}`, await page.textContent("#news-page") === label(n)); }
    check("Blättern zeigt jede Version genau einmal, ältere sind zu", seen.map(d => d.title).join() === all.map(v => v.title).join() && !(await shown()).some(d => d.open));
    check("Letzte Seite: nur neuere Versionen, Knopf ausgewählt", await older.isDisabled() && await newer.evaluate(e => e === document.activeElement));
    await image(page, `news-last-${locale}`);
    for (let n = pages; n > 1; n--) { await page.waitForTimeout(200); await newer.click(); } check("Zurück auf der ersten Seite", await page.textContent("#news-page") === label(1) && await page.locator(".news details.unread").count() === 2);
  } else check("Eine Seite: keine Navigation", !await page.locator("#news-page").count() && await page.locator("#dialog-options button").count() === 1);

  await back(); check("Danach ist alles gelesen", await page.evaluate(() => parzelle17.startScreen && document.getElementById("dialog").hidden) && !await page.locator("#news b").count());
  await setTime(newest + day); await page.locator("#news").click(); check("Überschrift „Gestern“", await heading() === (german ? "Gestern" : "Yesterday")); await back();
  await setTime(newest + 9 * day); await page.waitForTimeout(200); await page.locator("#news").click(); check("Sonst steht das Datum da", await heading() === new Date(newest).toLocaleDateString(german ? "de-DE" : "en-GB", { timeZone: timezoneId, dateStyle: "long" }));
  await context.close();
}

async function phone(browser, width, height) {
  const context = await browser.newContext({ locale: "de-DE", viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }), page = await context.newPage(), check = (t, x) => ok(`${width} × ${height}: ${t}`, x);
  await page.addInitScript(([k]) => localStorage.setItem(k, "0.1.0"), [KEY]); await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen); await image(page, `news-start-${width}`);
  await page.waitForTimeout(200); await page.locator("#news").tap(); await dialogShown(page); await page.locator(".news summary").nth(1).tap(); check("Tippen klappt auf", await page.locator(".news details").nth(1).evaluate(d => d.open));
  await page.locator(".news details").evaluateAll(l => l.forEach(d => { d.open = true; }));
  check("nichts ragt seitlich hinaus", await page.evaluate(() => { const e = document.getElementById("dialog"); return e.scrollWidth <= e.clientWidth && [...e.querySelectorAll(".news *")].every(x => { const r = x.getBoundingClientRect(); return r.right <= innerWidth + 1 && r.left >= -1; }); }));
  check("Flächen zum Tippen groß genug", await page.evaluate(() => [...document.querySelectorAll(".news summary, .news button")].every(e => e.getBoundingClientRect().height >= 44)));
  await image(page, `news-${width}`); await context.close();
}

(async () => {
  files(); parser();
  const browser = await chromium.launch();
  try { for (const locale of ["de-DE", "en-GB"]) await view(browser, locale); for (const size of [[320, 568], [390, 763], [667, 331]]) await phone(browser, ...size); } catch (e) { ok(e.stack, false); }
  await browser.close(); finish();
})();
