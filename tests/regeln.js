"use strict";
/* Zusatzregeln, Aktenordner und alte Spielstände. Dauer: etwa 25 Sekunden. */
const { chromium, ok, fertig, neueSeite, neuLaden, bild, taste, klick, feldMitte } = require("./hilfe");

async function regelnWerten(seite) {
  const ergebnis = await seite.evaluate(() => {
    const R = "radieschen", S = "salat", T = "tomate";
    const pflanze = (s, liste) => liste.forEach(([i, art]) => s.felder[i].art = art);
    const zaun = [7, 15, 23, 31, 39, 47];
    // je Regel: zuerst ein erlaubter Garten, danach nur verbotene
    const faelle = {
      gerade: [s => pflanze(s, [[0, T], [1, T]]), s => pflanze(s, [[0, T], [1, T], [2, T]]), s => { }],
      rot: [s => { }, s => s.zaehler.rot = 1],
      vielfalt: [s => pflanze(s, [[0, T], [1, S], [2, R]]), s => pflanze(s, [[0, T], [1, S]])],
      rand: [s => zaun.forEach(i => s.felder[i].geerntet = true), s => { }],
      nachbarn: [s => pflanze(s, [[7, R], [8, S], [0, T]]), s => pflanze(s, [[0, R], [1, S]]), s => pflanze(s, [[0, R], [8, S]])],
      sichtschutz: [s => { }, s => s.hecke = 109],
      kasse: [s => s.geld = 20, s => s.geld = 21],
      giessen: [s => s.zaehler.giessen = 1, s => s.zaehler.giessen = 2],
      geschenke: [s => { }, s => s.statistik.geschenke = 1],
      schaukorb: [s => s.lager.salat = 4, s => s.lager.salat = 3],
    };
    const verstoesse = (id, aendere) => {
      const s = JSON.parse(JSON.stringify(parzelle17.stand));
      s.zusatz = [id]; s.hecke = 119;
      s.felder.forEach((f, i) => { f.b = "erde"; if (i < 16) f.geerntet = true; });
      aendere(s);
      return parzelle17.bewerten(s).anzahl;
    };
    return Object.keys(SPIELWERTE.ZUSATZ).map(id => [id, !!faelle[id] && verstoesse(id, faelle[id][0]) === 0 && faelle[id].slice(1).every(f => verstoesse(id, f) === 1)]);
  });
  ergebnis.forEach(([id, gut]) => ok("Regel " + id, gut));
}

async function zaehlerImSpiel(seite) {
  await seite.evaluate(() => {
    const s = parzelle17.stand; s.zusatz = ["rot", "giessen"]; s.tag = 4; s.uhr = 14 * 60;
    Object.assign(s.felder[24], { b: "erde", art: "radieschen", wuchs: 2 });
    Object.assign(s.felder[25], { b: "erde", art: "salat", wuchs: 0 });
    Object.assign(s.felder[26], { b: "erde", art: "salat", wuchs: 0 });
  });
  await taste(seite, "1"); await taste(seite, "1"); await taste(seite, "2");
  for (const i of [24, 25, 26]) { await klick(seite, ...feldMitte(i)); await seite.waitForTimeout(1200); }
  const z = await seite.evaluate(() => parzelle17.stand.zaehler);
  ok("Roter Donnerstag und Wasserzeiten zählen mit", z.rot === 1 && z.giessen === 2);
}

async function aktenordner(seite) {
  const gezogen = [];
  for (let woche = 1; woche <= 5; woche++) {
    gezogen.push(...await seite.evaluate(() => parzelle17.stand.zusatz));
    await taste(seite, "1"); if (woche === 1) await taste(seite, "1");
    await seite.evaluate(() => { const s = parzelle17.stand; s.tag = 7; s.uhr = 18 * 60; });
    for (let i = 0; i < 14 && await seite.evaluate(() => parzelle17.stand.phase) !== "ende"; i++) await taste(seite, "1");
    if (woche === 3) await neuLaden(seite); // beginnt gleich die nächste Woche
    else if (woche < 5) await taste(seite, "1");
  }
  ok("alle zehn Regeln in fünf Wochen", new Set(gezogen).size === 10);
  await seite.reload(); await seite.reload(); await seite.waitForFunction(() => parzelle17.startbildschirm);
  const a = await seite.evaluate(() => parzelle17.akte);
  ok("Akte übersteht Neuladen ohne Doppeleinträge", a.begonnen === 5 && a.wochen.length === 5);
  await seite.waitForTimeout(200); await seite.getByRole("button", { name: "Letzter Bescheid" }).click(); await taste(seite, "2"); await bild(seite, "aktenordner");
  ok("Aktenordner vom Bescheid aus", (await seite.textContent("#dtitel")).startsWith("Aktenordner"));
  await taste(seite, "1");
  ok("zurück zum Bescheid", (await seite.textContent("#dopt")).includes("Neue Woche"));
}

async function alterStand(seite) { // Spielstand von vor den Zusatzregeln
  await seite.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.stand)); delete s.zusatz; delete s.zaehler; delete s.texte; s.tag = 3;
    addEventListener("pagehide", () => { localStorage.clear(); localStorage.setItem("parzelle17.v1", JSON.stringify(s)); });
  });
  await neuLaden(seite);
  const gut = await seite.evaluate(() => parzelle17.stand.tag === 3 && parzelle17.stand.zusatz.length === 0);
  ok("alter Spielstand lädt", gut && !await seite.evaluate(() => parzelle17.dialogOffen));
}

(async () => {
  const browser = await chromium.launch();
  try {
    await Promise.all([regelnWerten, zaehlerImSpiel, aktenordner, alterStand].map(async t => t(await neueSeite(browser, t.name))));
  } catch (e) { ok(e.message, false); }
  await browser.close(); fertig();
})();
