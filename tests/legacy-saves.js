"use strict";
/* Spielstände von vor der Umstellung auf englische Namen (fixtures/saves-v1.json stammt aus der damaligen Fassung):
   Sie müssen vollständig laden, genau einmal übernommen werden und unverändert liegen bleiben. */
const { chromium, PAGE_URL, ok, finish, start, press, dialogShown } = require("./helpers");
const OLD = require("./fixtures/saves-v1.json");

/* Neue Seite mit alten Einträgen im Speicher, die schon vor dem ersten Start da sind */
async function openWith(browser, entries) {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  page.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
  await page.addInitScript(l => { if (!localStorage.getItem("prepared")) { l.forEach(([k, v]) => localStorage.setItem(k, v)); localStorage.setItem("prepared", "1"); } },
    Object.entries(entries).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen);
  return page;
}
const stored = (page, key) => page.evaluate(k => localStorage.getItem(k), key);

/* Alle deutschen Schlüssel und Kennungen des alten Stands müssen verschwunden sein */
const words = x => new Set(JSON.stringify(x).match(/[a-z]{3,}/gi));
const SAME = new Set(["phase", "wild", "zucchini", "mono", "normal", "true", "false", "null", "horst"]);

async function everything(browser) {
  const page = await openWith(browser, { ...OLD, "parzelle17.modus": "saison", "parzelle17.ton": "aus" });
  const cards = await page.textContent("#start-choices");
  ok("Startbildschirm zeigt beide alten Stände", cards.includes("Tag 5 von 7") && cards.includes(`Woche ${OLD["parzelle17.saison.v1"].saison.woche}, Tag 4 von 7`));
  ok("Ton bleibt aus", await page.textContent("#sound") === "Ton aus");
  for (const [from, to] of [["parzelle17.v1", "parzelle17.week.v2"], ["parzelle17.saison.v1", "parzelle17.season.v2"], ["parzelle17.akte.v1", "parzelle17.records.v2"]]) {
    const now = words(JSON.parse(await stored(page, to))), left = [...words(OLD[from])].filter(w => !SAME.has(w) && now.has(w));
    ok(`${to}: nichts Deutsches übrig ${left.join(", ")}`, !left.length);
    ok(`${from} liegt unverändert da`, await stored(page, from) === JSON.stringify(OLD[from]));
  }

  await start(page, "season");
  let s = await page.evaluate(() => parzelle17.state); const o = OLD["parzelle17.saison.v1"];
  ok("Saison: Garten, Geld und Beziehung", s.money === 33 && s.hedge === o.hecke && s.relationship === o.bez && s.fields.filter(f => f.crop).length === o.felder.filter(f => f.art).length && s.fields.filter(f => f.soil === "tilled").length === o.felder.filter(f => f.b === "erde").length);
  ok("Saison: Geschichte und Dekoration", s.pumpkin === "friend" && s.season.scenes[1] === "turnedAway" && s.season.unlocked.join() === "carrot,zucchini" && s.stock.carrot === 2 && s.season.lawn[3] === "pot" && s.season.fund === 25 && s.season.chronicle.length === o.saison.chronik.length);
  await page.keyboard.press("f"); await dialogShown(page); const folder = await page.textContent("#dialog-text");
  ok("Aktenordner zeigt die alten Wochen", folder.includes(`darin abgeschlossene Wochen: ${OLD["parzelle17.akte.v1"].saison.wochen.length}`) && !/undefined/.test(folder));

  // Einmal übernommen, danach zählt nur noch der neue Stand
  await page.evaluate(() => { parzelle17.state.money = 99; }); await page.reload(); await start(page, "season");
  s = await page.evaluate(() => parzelle17.state); ok("Neuladen holt nicht den alten Stand zurück", s.money === 99);
  await page.evaluate(() => { localStorage.setItem("parzelle17.mode", "week"); }); await page.reload(); await start(page);
  s = await page.evaluate(() => parzelle17.state); ok("Einzelwoche geht weiter", !s.season && s.day === 5 && s.money === 42 && s.stock.tomato === 3);
}

/* Ganz frühe Stände kannten weder Zusatzregeln noch wechselnde Texte noch die Saison */
async function earliest(browser) {
  const { zusatz, zaehler, texte, ...week } = OLD["parzelle17.v1"], w = { ende: "vorbildlich", regeln: [["rot", true]], verstoesse: 0, ernte: 5, geld: 9 };
  const page = await openWith(browser, { "parzelle17.v1": week, "parzelle17.akte.v1": { begonnen: 3, gesehen: { rot: 1 }, wochen: [w, w] } });
  await start(page); const s = await page.evaluate(() => parzelle17.state);
  ok("früher Stand lädt ohne Zusatzregeln", s.day === 5 && s.extraRules.length === 0 && s.texts.talks.middle.length === 5);
  await page.keyboard.press("f"); await dialogShown(page); const folder = await page.textContent("#dialog-text");
  ok("früher Ordner: Wochen und Regeln", folder.includes("abgeschlossen: 2") && folder.includes("Roter Donnerstag2 mal eingehalten"));
}

/* Ein beschädigter Eintrag darf das Spiel nicht aufhalten */
async function damaged(browser) {
  const page = await openWith(browser, { "parzelle17.v1": "{kaputt", "parzelle17.akte.v1": "null" });
  await start(page); await dialogShown(page); await press(page, "1");
  ok("beschädigter Stand: neue Woche beginnt", await page.evaluate(() => parzelle17.records.started) === 1);
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all([everything, earliest, damaged].map(t => t(browser).catch(e => ok(`${t.name}: ${e.message}`, false)))); } finally { await browser.close(); }
  finish();
})();
