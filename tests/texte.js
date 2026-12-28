"use strict";
/* Vier Wochen am Stück: Gespräche, Aushänge und Kommentare der Begehung dürfen sich nicht wiederholen. Dauer: etwa 70 Sekunden. */
const { chromium, ok, fertig, neueSeite, dialogDa, taste } = require("./hilfe");

async function vierWochen(seite, mitAltemStand) {
  const gespraeche = [], aushaenge = [], begehung = [], offen = () => seite.evaluate(() => parzelle17.dialogOffen);
  if (mitAltemStand) { // Stand und Ordner aus der Zeit, als es nur eine Textwoche gab
    await seite.evaluate(() => {
      const s = JSON.parse(JSON.stringify(parzelle17.stand)); delete s.texte; s.tag = 2;
      addEventListener("pagehide", () => {
        localStorage.clear(); localStorage.setItem("parzelle17.v1", JSON.stringify(s));
        localStorage.setItem("parzelle17.akte.v1", JSON.stringify({ begonnen: 1, gesehen: {}, wochen: [] }));
      });
    });
    await seite.reload(); await seite.getByRole("button", { name: "Woche neu beginnen" }).click(); await taste(seite, "2"); // Ja
  }
  for (let woche = 1; woche <= 4; woche++) {
    await dialogDa(seite); await taste(seite, "1"); if (await offen()) await taste(seite, "1");
    for (let tag = 1; tag <= 7; tag++) {
      await seite.evaluate(() => { const s = parzelle17.stand; s.x = 775; s.y = parzelle17.nachbarin.y; });
      await taste(seite, "e"); await dialogDa(seite); gespraeche.push(await seite.textContent("#dtext"));
      await taste(seite, String(1 + (tag + woche) % 3)); await taste(seite, "1");
      await seite.evaluate(() => { const s = parzelle17.stand; s.x = 114; s.y = 290; });
      await taste(seite, "e"); await dialogDa(seite); await taste(seite, "3"); // schlafen oder Begehung
      if (tag < 7) { await seite.waitForTimeout(800); await dialogDa(seite); aushaenge.push(await seite.textContent("#dtext p")); await taste(seite, "1"); }
    }
    for (let i = 0; i < 14 && await seite.evaluate(() => parzelle17.stand.phase) !== "ende"; i++) {
      if (!(await seite.textContent("#dtitel")).startsWith("Nachtrag")) begehung.push(await seite.textContent("#dtext .rede"));
      await taste(seite, "1");
    }
    if (woche < 4) await taste(seite, "1");
  }
  return { gespraeche, aushaenge, begehung };
}

(async () => {
  const browser = await chromium.launch();
  try {
    const seite = await neueSeite(browser), altSeite = await neueSeite(browser);
    const bekannt = await seite.evaluate(() => VORRAT.gespraeche.mitte.slice(0, 5).map(g => g.sagt));
    const [neu, alt] = await Promise.all([vierWochen(seite, false), vierWochen(altSeite, true)]);
    ok("28 verschiedene Gespräche", new Set(neu.gespraeche).size === 28);
    ok("24 verschiedene Aushänge", new Set(neu.aushaenge).size === 24);
    ok("20 verschiedene Kommentare in vier Begehungen", neu.begehung.length === 20 && new Set(neu.begehung).size === 20);
    ok("Kommentare: mehrere Fassungen, nur bekannte Platzhalter", await seite.evaluate(() => {
      const erlaubt = { hecke: ["h", "luft"], beet: ["n", "soll"], ruhe: ["n"], eindruck: ["sorte"] };
      const pruefe = (o, erlaubte) => Array.isArray(o) ? o.length >= 3 && new Set(o).size === o.length && o.every(t => [...t.matchAll(/\{(\w*)\}/g)].every(m => erlaubte.includes(m[1]))) : Object.values(o).every(x => pruefe(x, erlaubte));
      return Object.entries(TEXTE.begehung).every(([k, o]) => pruefe(o, erlaubt[k] || []));
    }));
    ok("erste Woche beginnt mit der Vorstellung", neu.gespraeche[0].includes("Sie sind also die neue 17"));
    ok("keine Platzhalter im Text", ![...neu.gespraeche, ...neu.aushaenge, ...neu.begehung].some(t => /undefined|\{/.test(t)));
    const drei = alt.gespraeche.slice(0, 21);
    ok("mit altem Stand drei Wochen nur Neues", new Set(drei).size === 21 && !drei.some(t => bekannt.some(b => t.includes(b))));
  } catch (e) { ok(e.message, false); }
  await browser.close(); fertig();
})();
