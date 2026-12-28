"use strict";
/* Saisonmodus: drei Wochen am Stück mit Neuladen, Freischaltungen, Dekoration, Nachträge, Abmahnungen, Szenen.
   Alle: node tests/saison.js   (läuft parallel, etwa 1 bis 2 Minuten)
   Einzeln: node tests/saison.js dreiWochen spielstaende
   Die Spieluhr läuft dabei dreimal so schnell. Die Bots versetzen den Spieler direkt an sein Ziel, Werkzeuge und Dialoge bedienen sie mit echten Eingaben. */
const { chromium, ok, fertig, neueSeite, starte, neuLaden, bild, dialogDa, klick, feldMitte } = require("./hilfe");

class Saisonbot {
  constructor(seite) { this.seite = seite; }
  stand() { return this.seite.evaluate(() => ({ ...parzelle17.stand, offen: parzelle17.dialogOffen })); }
  titel() { return this.seite.textContent("#dtitel"); }
  text() { return this.seite.textContent("#dtext"); }
  setze(aenderung) { return this.seite.evaluate(a => { Object.assign(parzelle17.stand, a); parzelle17.anzeige(); }, aenderung); }
  async option(text) {
    await dialogDa(this.seite); await this.seite.waitForTimeout(200);
    const liste = await this.seite.$$eval("#dopt button", l => l.map(b => [b.textContent, b.disabled]));
    const i = text ? liste.findIndex(([t, aus]) => t.includes(text) && !aus) : 0;
    if (i < 0) throw Error(`Option „${text}“ fehlt in „${await this.titel()}“: ${JSON.stringify(liste)}`);
    await this.seite.keyboard.press(String(i + 1)); await this.seite.waitForTimeout(60);
  }
  async beginne() { await starte(this.seite, "saison"); await this.option("acht Wochen"); if ((await this.stand()).offen) await this.option("An die Arbeit"); }
  neuLaden(modus = "saison") { return neuLaden(this.seite, modus); }
  async zumStart() { await this.seite.keyboard.press("r"); await this.option("Startbildschirm"); }
  /* Wartet, bis das Spiel die nächste Eingabe annimmt: in Bildern statt Millisekunden, damit es auch unter Last stimmt */
  bereit() { return this.seite.evaluate(() => new Promise(f => { let n = 9; const zaehle = () => n-- ? requestAnimationFrame(zaehle) : f(); zaehle(); })); }
  /* Werkzeug (Taste) auf einem Feld benutzen */
  async nutze(taste, i) {
    if (taste) await this.seite.keyboard.press(taste);
    const [x, y] = feldMitte(i); await this.setze({ x, y: y + 10 }); await this.seite.keyboard.press("e"); await this.bereit();
  }
  async saee(i, sorte) { await this.setze({ werkzeug: "saat", sorte }); await this.nutze("", i); }
  async laube() { await this.setze({ x: 114, y: 290 }); await this.seite.keyboard.press("e"); await dialogDa(this.seite); }
  async kowalke() { await this.seite.evaluate(() => { const s = parzelle17.stand; s.x = 775; s.y = parzelle17.nachbarin.y; }); await this.seite.keyboard.press("e"); await dialogDa(this.seite); }
  /* Schlafen gehen, unterwegs eine fällige Szene mit der gewünschten Antwort; liefert deren Text */
  async schlafe(antwort) {
    const tag = (await this.stand()).tag, szene = []; await this.laube(); await this.option("Schlafen");
    for (let i = 0; i < 14 && (await this.stand()).tag === tag; i++) {
      await dialogDa(this.seite); szene.push(await this.text());
      const da = antwort && (await this.seite.textContent("#dopt")).includes(antwort); await this.option(da ? antwort : undefined);
    }
    await this.seite.waitForTimeout(800); await this.option(); return szene;
  }
  /* Durch die Begehung bis zum Bescheid */
  async begehung() {
    await this.laube(); await this.option("Begehung");
    for (let i = 0; i < 14; i++) { await dialogDa(this.seite); const s = await this.stand(); if (s.phase === "ende") return s.ende; await this.option(); }
    throw Error("Begehung endet nicht");
  }
  /* Woche ohne Spielen zu Ende bringen: gut = alles erfüllt */
  async kurzeWoche(gut, aenderung = {}) {
    await this.seite.evaluate(([gut, a]) => {
      const s = parzelle17.stand; s.tag = 7; s.hecke = gut ? 119 : 140; s.geld = Math.min(s.geld, 20); s.lager.radieschen = 4;
      s.felder.forEach((f, i) => { delete f.art; f.b = "erde"; f.alt = false; f.geerntet = gut; if (gut && !f.deko && i < 3) Object.assign(f, { art: ["radieschen", "tomate", "salat"][i], wuchs: 0 }); if (gut && i === 9) Object.assign(f, { art: "tomate", wuchs: 0 }); });
      Object.assign(s, a); parzelle17.anzeige();
    }, [gut, aenderung]);
    return this.begehung();
  }
  async bisWoche(n, gut = true) { for (let s; (s = await this.stand()).saison.woche < n;) { await this.kurzeWoche(gut); await this.option(); if (gut) await this.option(); await this.option("beginnen"); } }
}
const bestellt = s => s.felder.filter(f => (f.art || f.geerntet) && !f.alt).length;

/* Drei Wochen wirklich spielen, mit Neuladen mitten in der Woche, auf dem Bescheid, zwischen zwei Wochen und in der Pause */
async function dreiWochen(b) {
  await b.beginne(); const gespraeche = [], sorten = { radieschen: 2, salat: 3, tomate: 5, moehre: 4, zucchini: 4 };
  const antworten = { 1: "hereinkommen", 2: "sammeln", 3: "Plane" }, szenen = {};
  for (let woche = 1; woche <= 3; woche++) {
    let s = await b.stand();
    ok(`Woche ${woche}: ${woche - 1} Nachträge, Zähler auf null`, s.saison.woche === woche && s.zusatz.length === woche - 1 && s.stoerungen === 0 && s.statistik.geschenke === 0 && bestellt(s) === 0);
    await b.setze({ zusatz: ["schaukorb", "sichtschutz"].slice(0, woche - 1) }); // feste statt zufällige Nachträge
    for (let tag = 1; tag <= 7; tag++) {
      await b.kowalke(); gespraeche.push(await b.text()); await b.option(); await b.option(); if ((await b.stand()).offen) await b.option(await b.seite.textContent("#dopt").then(t => t.includes("geordneten") ? "geordneten" : "Später"));
      s = await b.stand();
      for (let i = 0; i < 48; i++) if (s.felder[i].art && s.felder[i].wuchs >= sorten[s.felder[i].art]) await b.nutze("1", i);
      for (let i = 0; i < 48; i++) { s = await b.stand(); if (s.energie < 1) break; if (s.felder[i].art && !s.felder[i].nass) await b.nutze("2", i); }
      s = await b.stand(); if (s.hecke + (7 - tag) * 4 > 125 && s.energie && s.hecke >= 115) { await b.setze({ x: 500, y: 138 }); await b.seite.keyboard.press("4"); await b.seite.keyboard.press("e"); await b.bereit(); }
      if (woche === 2 && tag === 1) { // Dekoration per Taste auf ein Feld und per Mausklick auf den Rasen
        await b.setze({ geld: 60 }); await b.seite.evaluate(() => { Object.assign(parzelle17.stand.felder[20], { b: "erde", art: undefined }); });
        await b.nutze("5", 20); await b.setze({ dekoArt: "zwerg", x: 460, y: 530 }); await klick(b.seite, 460, 562); await b.seite.waitForTimeout(400);
        s = await b.stand(); ok("Dekoration auf Feld und Rasen, bezahlt", s.felder[20].deko === "topf" && s.saison.rasen[3] === "zwerg" && s.geld === 32); await bild(b.seite, "saison_deko");
      }
      const plan = woche === 3 ? ["zucchini", "salat", "tomate"] : ["radieschen", "salat", "radieschen"];
      for (let i = 0; i < 48; i++) {
        s = await b.stand(); if (s.energie < 4 || bestellt(s) >= 18 || (s.uhr > 760 && s.uhr < 900)) break;
        const f = s.felder[i]; if (f.art || f.deko || f.b === "dornen" || (f.geerntet && !f.alt)) continue;
        const sorte = [plan[i % 3], "radieschen"].find(a => ({ radieschen: 1, salat: 2, tomate: 3, zucchini: 4 })[a] <= s.geld); if (!sorte) break;
        if (f.b === "wild") await b.nutze("1", i); await b.saee(i, sorte); await b.nutze("2", i);
      }
      s = await b.stand(); if (tag < 6 && Object.values(s.lager).some(Boolean)) { await b.laube(); await b.option("Ernte verkaufen"); await b.option("verkaufen"); await b.option("hinaus"); }
      if (woche === 2 && tag === 3) { // mitten in der Woche
        const vorher = await b.stand(); await b.neuLaden(); const nachher = await b.stand();
        ok("Neuladen mitten in der Woche", !nachher.offen && nachher.saison.woche === 2 && nachher.tag === 3 && ["geld", "hecke", "bez", "zusatz", "felder", "saison"].every(k => JSON.stringify(vorher[k]) === JSON.stringify(nachher[k])));
      }
      if (tag < 7) { const t = await b.schlafe(antworten[woche]); if (t.length) szenen[woche] = t; }
    }
    if (woche > 1) await b.setze({ lager: { ...(await b.stand()).lager, salat: 4 } });
    if ((await b.stand()).hecke > 125) throw Error("Heckenplan reicht nicht: " + (await b.stand()).hecke);
    const vor = await b.stand(), ende = await b.begehung(); ok(`Woche ${woche} ohne Abmahnung (${ende}, ${bestellt(vor)} Felder, ${vor.geld} €, Beziehung ${vor.bez})`, ende !== "abmahnung");
    await bild(b.seite, `saison_bescheid${woche}`); await b.neuLaden();
    s = await b.stand(); ok(`Woche ${woche}: Neuladen auf dem Bescheid zählt nicht doppelt`, s.phase === "ende" && s.saison.chronik.length === woche);
    await b.option("Vergünstigung"); await bild(b.seite, `saison_wahl${woche}`);
    const wahl = { 1: "zwerg", 2: "Zucchini", 3: "Gartenbank" }[woche], id = { 1: "zwerg", 2: "zucchini", 3: "bank" }[woche];
    ok(`Woche ${woche}: genau zwei Freischaltungen zur Wahl`, await b.seite.locator("#dopt button").count() === 2); await b.option(wahl);
    const alt = s; await b.neuLaden(); s = await b.stand(); ok(`Woche ${woche}: Freischaltung übersteht Neuladen`, s.saison.frei[woche - 1] === id && s.saison.frei.length === woche);
    if (woche < 3) {
      ok(`Übergang nach Woche ${woche}: Garten, Korb, Geld, Hecke und Kürbis bleiben`, s.phase === "uebergang" && s.saison.woche === woche + 1 && s.hecke === alt.hecke + 4 && s.geld === Math.max(10, alt.geld) && s.kuerbis === alt.kuerbis
        && Object.keys(alt.lager).every(k => s.lager[k] === alt.lager[k]) && s.felder.every((f, i) => f.art === alt.felder[i].art && (!f.art || f.alt) && f.deko === alt.felder[i].deko));
      await bild(b.seite, `saison_wechsel${woche}`); await b.option("beginnen");
    }
  }
  const s = await b.stand(); ok("nach Woche 3 ruht die Saison", s.phase === "pause" && await b.titel() === "Zwischenbescheid"); await bild(b.seite, "saison_pause");
  ok("21 verschiedene Gespräche", new Set(gespraeche).size === 21);
  ok("je Woche eine Szene, die auf frühere Antworten eingeht", [1, 2, 3].every(w => szenen[w]?.length >= 4) && szenen[2][0].includes("Wasserwaage") && s.saison.szenen[1] === "eingeladen");
  ok("keine Platzhalter im Text", ![...gespraeche, ...Object.values(szenen).flat()].some(t => /undefined|NaN|\{/.test(t)));
}

/* Beide Modi haben getrennte Spielstände, ein vorhandener Stand samt Ordner bleibt unberührt */
async function spielstaende(b) {
  await starte(b.seite); await b.option(); await b.option(); await b.setze({ tag: 4, geld: 77 }); await b.zumStart(); await starte(b.seite, "saison"); await b.option("acht Wochen"); if ((await b.stand()).offen) await b.option();
  await b.setze({ tag: 2, geld: 33 }); await b.seite.reload();
  const karten = await b.seite.textContent("#startwahl"); ok("Startbildschirm zeigt beide Stände", karten.includes("Tag 4 von 7") && karten.includes("Woche 1, Tag 2 von 7")); await bild(b.seite, "start");
  await starte(b.seite, "saison"); let s = await b.stand(); ok("Saison geht direkt weiter", !!s.saison && !s.offen && s.geld === 33);
  await b.zumStart(); await starte(b.seite); s = await b.stand(); ok("Einzelwoche liegt daneben unverändert", !s.saison && s.tag === 4 && s.geld === 77 && !s.offen);
  await b.zumStart(); await starte(b.seite, "saison"); s = await b.stand(); ok("und zurück in die Saison", !!s.saison && s.geld === 33);
  const a = await b.seite.evaluate(() => parzelle17.akte); ok("Ordner zählt Wochen und Saisons getrennt", a.begonnen === 1 && a.saison.begonnen === 1);
  await b.zumStart(); await b.seite.getByRole("button", { name: "Woche neu beginnen" }).click(); await b.option("Ja"); await b.option("Zurück"); // Übergabe nicht angenommen
  ok("nicht angenommene Einzelwoche zählt nicht", await b.seite.evaluate(() => parzelle17.akte.begonnen === 1 && JSON.parse(localStorage.getItem("parzelle17.v1")).geld === 77));
  // Ordner aus der Zeit vor der Saison
  await b.seite.evaluate(() => { addEventListener("pagehide", () => { const w = { ende: "vorbildlich", regeln: [["rot", true]], verstoesse: 0, ernte: 5, geld: 9 }; localStorage.clear(); localStorage.setItem("parzelle17.akte.v1", JSON.stringify({ begonnen: 2, gesehen: { rot: 1 }, texte: {}, wochen: [w, w] })); }); });
  await b.neuLaden("woche"); await b.option("nehme die Parzelle an"); await b.seite.keyboard.press("f"); await dialogDa(b.seite);
  ok("alter Aktenordner funktioniert weiter", (await b.text()).includes("abgeschlossen: 2")); await b.option();
}

/* Dritte Abmahnung: Parzelle weg. Vorher keine Freischaltung, aber es geht weiter */
async function abmahnungen(b) {
  await b.beginne();
  for (let woche = 1; woche <= 3; woche++) {
    ok(`Abmahnung ${woche}`, await b.kurzeWoche(false) === "abmahnung" && (await b.titel()).includes(["Erste", "Zweite", "Dritte"][woche - 1]));
    if (woche < 3) { await b.option("aufhängen"); const s = await b.stand(); ok(`nach Abmahnung ${woche} geht es ohne Freischaltung weiter`, s.phase === "uebergang" && !s.saison.frei.length); await b.option("beginnen"); }
  }
  await bild(b.seite, "saison_abmahnung3"); await b.option("Schlüssel"); await dialogDa(b.seite);
  ok("Parzelle weg", await b.titel() === "Neuvergabe der Parzelle 17"); await bild(b.seite, "saison_verloren");
  await b.seite.reload(); ok("auch nach Neuladen", (await b.seite.textContent("#startsaison")).includes("Die letzte Parzelle ist weg")); await starte(b.seite, "saison"); await b.option("acht Wochen"); const s = await b.stand(); ok("neue Saison beginnt bei null", s.saison.woche === 1 && s.saison.abmahnungen === 0 && s.saison.nr === 2);
}

/* Nachträge über alle acht Wochen und der Beweis, dass jede Kombination erfüllbar ist */
async function nachtraege(b) {
  await b.beginne(); await b.seite.evaluate(() => { SPIELWERTE.SAISON.SPIELBAR = 8; }); const verlauf = [];
  for (let woche = 1; woche <= 8; woche++) {
    const s = await b.stand(); verlauf.push(s.zusatz); if (woche === 8) break;
    await b.kurzeWoche(true); await b.option("Vergünstigung"); if ((await b.stand()).phase === "ende") await b.option(); await b.option("beginnen");
  }
  ok("0, 1, 2, 3, 3, 3, 3, 3 Nachträge", verlauf.map(z => z.length).join() === "0,1,2,3,3,3,3,3");
  ok("der älteste läuft aus, einer kommt dazu", verlauf.slice(4).every((z, i) => z.slice(0, 2).join() === verlauf[3 + i].slice(1).join() && !verlauf[3 + i].includes(z[2])));
  ok("sieben verschiedene Nachträge", new Set(verlauf.flat()).size === 7);
  // Ein Garten, der alle zehn zugleich erfüllt, erfüllt auch jede Auswahl daraus
  const r = await b.seite.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.stand)), ids = Object.keys(SPIELWERTE.ZUSATZ);
    s.hecke = 119; s.geld = 20; s.stoerungen = 0; s.zaehler = { rot: 0, giessen: 0 }; s.statistik.geschenke = 0; Object.keys(s.lager).forEach(k => s.lager[k] = k === "radieschen" ? 4 : 0);
    s.felder = s.felder.map((_, i) => ({ b: "erde", ...(i % 8 === 7 ? { art: "tomate", wuchs: 0 } : i < 5 ? { art: "salat", wuchs: 0 } : i >= 40 && i < 45 ? { art: "radieschen", wuchs: 0 } : {}) }));
    let falsch = 0, anzahl = 0; const pruefe = z => { anzahl++; if (parzelle17.bewerten({ ...s, zusatz: z }).anzahl) falsch++; };
    ids.forEach((a, i) => { pruefe([a]); ids.slice(i + 1).forEach((c, j) => { pruefe([a, c]); ids.slice(i + j + 2).forEach(d => pruefe([a, c, d])); }); });
    const W = SPIELWERTE; return { falsch, anzahl, hecke: W.SAISON.HECKE_MONTAG_MIN + (W.TAGE - 1) * W.HECKE_WUCHS >= W.ZUSATZ.sichtschutz.min, saat: W.SAISON.GELD_MONTAG_MIN >= W.SORTEN.radieschen.saat, max: W.REGEL_HECKE_MAX - W.HECKE_SCHNITT >= W.ZUSATZ.sichtschutz.min };
  });
  ok(`alle ${r.anzahl} Kombinationen aus einem bis drei Nachträgen erfüllbar`, r.anzahl === 175 && !r.falsch);
  ok("Mindestsichtschutz auch nach tiefstem Schnitt erreichbar, Fenster trifft jeder Schnitt", r.hecke && r.max); ok("montags reicht das Geld immer für Saatgut", r.saat);
}

/* Kürbis wirkt einmal, Duldung kostet Wohlwollen, Beziehung hat eine Obergrenze */
async function wohlwollen(b) {
  await b.beginne(); await b.setze({ kuerbis: "druck" });
  const bruch = async () => b.kurzeWoche(true, { stoerungen: 5 });
  ok("Kürbis deckt den ersten Verstoß", await bruch() === "patt"); await b.option(); await b.option(); await b.option("beginnen");
  ok("den zweiten nicht mehr", await bruch() === "abmahnung"); await b.option(); await b.option("beginnen");
  await b.setze({ bez: 70 }); ok("Wohlwollen deckt einen Verstoß", await bruch() === "geduldet"); const nach = (await b.stand()).bez; ok("und ist danach verbraucht", nach < 60);
  await b.option(); await b.option(); await b.seite.reload(); await b.seite.getByRole("button", { name: "Saison neu beginnen" }).click(); await b.option("Ja"); await b.option("acht Wochen"); if ((await b.stand()).offen) await b.option();
  await b.setze({ bez: 53 }); await b.kowalke(); await b.option(); await b.option(); let s = await b.stand(); ok("Obergrenze der Woche hält", s.bez === await b.seite.evaluate(() => SPIELWERTE.SAISON.BEZIEHUNG_HOECHSTENS[0]));
}

/* Neue Sorten, Vorwochenpflanzen, Zwerg, Bank, Spendendose, Umgraben */
async function sortenUndDeko(b) {
  await b.beginne(); await b.bisWoche(3); let s = await b.stand(); ok("gewählte Sorten stehen in der Leiste", s.saison.frei.join() === "moehre,zucchini" && await b.seite.locator("#saaten button.saat:visible").count() === 5);
  await b.seite.evaluate(() => {
    const s = parzelle17.stand; s.felder.forEach(f => { delete f.art; f.geerntet = false; f.b = "erde"; }); s.saison.frei.push("erbse", "bank", "zwerg"); s.geld = 200; s.zusatz = []; Object.keys(s.lager).forEach(k => s.lager[k] = 0); s.lager.erbse = s.lager.zucchini = 0;
    Object.assign(s.felder[0], { art: "salat", wuchs: 3, alt: true }); Object.assign(s.felder[1], { art: "zucchini", wuchs: 4, alt: false }); Object.assign(s.felder[2], { art: "tomate", wuchs: 1, alt: true });
  }); await b.nutze("1", 0); s = await b.stand(); ok("Ernte aus der Vorwoche zählt nicht als bestellt", s.lager.salat === 1 && bestellt(s) === 1);
  await b.saee(0, "salat"); ok("neu gesät zählt das Feld", bestellt(await b.stand()) === 2);
  await b.nutze("1", 1); s = await b.stand(); ok("Zucchini bleibt nach der Ernte stehen", s.lager.zucchini === 1 && s.felder[1].art === "zucchini" && s.felder[1].wuchs === 2);
  await b.nutze("1", 2); await b.option("Umgraben"); ok("Umgraben räumt das Feld", !(await b.stand()).felder[2].art);
  await b.seite.evaluate(() => { const s = parzelle17.stand; s.saison.frei.push("moehre"); Object.assign(s.felder[3], { art: "erbse", wuchs: 3, alt: false }); }); await b.nutze("1", 3); await b.saee(3, "tomate");
  s = await b.stand(); ok("nach Erbsen wächst die nächste Aussaat schneller", s.felder[3].art === "tomate" && s.felder[3].wuchs === 1 && !s.felder[3].bodengut);
  await b.saee(4, "moehre"); await b.nutze("2", 4); await b.schlafe(); await b.schlafe(); s = await b.stand(); ok("einmal gießen reicht der Möhre zwei Nächte", s.felder[4].wuchs === 2 && !s.felder[4].nass);
  await b.setze({ werkzeug: "deko", dekoArt: "bank", geld: 100, energie: 5 }); await b.nutze("", 30); await b.setze({ werkzeug: "hacke" }); await b.nutze("", 30); s = await b.stand(); ok("Bank gibt einmal Energie zurück", s.energie === 8 && s.geld === 60); await b.nutze("", 30); ok("aber nur einmal am Tag", (await b.stand()).energie === 8);
  await b.setze({ werkzeug: "deko" }); await b.nutze("", 30); s = await b.stand(); ok("einpacken legt sie in den Schuppen", !s.felder[30].deko && s.saison.dekoLager.bank === 1); await b.nutze("", 30); ok("erneut aufstellen ist kostenlos", (await b.stand()).geld === 60);
  await b.laube(); await b.option("Spendendose"); await bild(b.seite, "saison_dose"); await b.option("danach bleiben 20"); await b.option("Zurück"); await b.option("hinaus"); s = await b.stand(); ok("Spende bringt die Kasse auf die erlaubten 20 €", s.geld === 20 && s.saison.fonds === 40);
  await b.setze({ dekoArt: "zwerg" }); await b.nutze("", 18); await b.seite.evaluate(() => { SPIELWERTE.SAISON.SPIELBAR = 8; SPIELWERTE.SAISON.UNKRAUT = 1; });
  await b.seite.evaluate(() => { const s = parzelle17.stand; s.tag = 7; s.hecke = 140; }); await b.begehung(); await b.option("aufhängen"); s = await b.stand();
  ok("rund um den Zwerg verwildert nichts", [9, 10, 11, 17, 19, 25, 26, 27].every(i => s.felder[i].b === "erde") && s.felder[46].b === "wild");
}

/* Jede Lage ergibt in jeder Szene eine lesbare Folge mit mindestens zwei Antworten; Listen sind vollständig */
async function texte(b) {
  const fehler = await b.seite.evaluate(() => {
    const T = SAISONTEXTE, A = SPIELWERTE.SAISON, f = [], passt = (w, l) => !w || w.split(" ").every(x => x[0] === "!" ? !l.has(x.slice(1)) : l.has(x));
    const merke = n => T.szenen[n].antworten.map(a => a.merke), stichworte = new Set(["warm", "kalt", "unbekannt", "entdeckt", "freund", "druck", "gespendet", "tischGerettet", "abgemahnt", ...Object.keys(A.DEKO), ...Object.keys(T.szenen).flatMap(merke)]);
    for (const [n, z] of Object.entries(T.szenen)) {
      [...z.seiten, ...z.antworten, ...z.nach].forEach(x => (x.wenn || "").split(" ").filter(Boolean).forEach(w => stichworte.has(w.replace("!", "")) || f.push(`Szene ${n}: unbekanntes Stichwort ${w}`)));
      for (const waerme of ["warm", "kalt"]) for (const k of ["unbekannt", "entdeckt", "freund", "druck"]) for (const m1 of merke(1)) for (const m2 of merke(2)) for (const geld of [[], ["gespendet"], ["gespendet", "tischGerettet"]]) {
        const l = new Set([waerme, k, ...(n > 1 ? [m1] : []), ...(n > 2 ? [m2, ...geld] : [])]), s = z.seiten.filter(x => passt(x.wenn, l)).length, a = z.antworten.filter(x => passt(x.wenn, l)).length;
        if (s < 2 || a < 2 || a > 4) f.push(`Szene ${n} (${[...l]}): ${s} Seiten, ${a} Antworten`);
        z.antworten.forEach(x => z.nach.some(y => passt(y.wenn, new Set([...l, x.merke]))) || f.push(`Szene ${n}: kein Nachsatz nach ${x.merke}`));
      }
    }
    Object.keys(A.SORTEN).forEach(s => T.geschenk[s] && T.freischaltung[s] || f.push("Text fehlt: " + s)); Object.keys(A.DEKO).forEach(d => T.deko[d]?.zuruf && T.deko[d].ansehen || f.push("Text fehlt: " + d));
    Object.keys(TEXTE.enden).forEach(e => T.bescheide[e]?.length || f.push("Bescheid fehlt: " + e)); for (let w = 1; w <= A.SPIELBAR; w++) if (!T.ausblick[w] || !T.szenen[w] || (w > 1 && !T.wochenwechsel[w])) f.push("Texte fehlen für Woche " + w);
    Object.values(T.montag).flat().forEach(g => g.antworten.length === 3 || f.push(g.sagt)); return f;
  });
  ok("Szenen und Texte vollständig" + (fehler.length ? ": " + fehler.slice(0, 5).join("; ") : ""), !fehler.length);
}

const LAEUFE = { dreiWochen, spielstaende, abmahnungen, nachtraege, wohlwollen, sortenUndDeko, texte };
(async () => {
  const wunsch = process.argv.slice(2), unbekannt = wunsch.filter(n => !LAEUFE[n]);
  if (unbekannt.length) { console.log(`Unbekannt: ${unbekannt}. Möglich: ${Object.keys(LAEUFE).join(", ")}`); process.exitCode = 1; return; }
  const browser = await chromium.launch();
  await Promise.all((wunsch.length ? wunsch : Object.keys(LAEUFE)).map(async name => {
    const seite = await neueSeite(browser, name, null);
    await seite.addInitScript(() => { const echt = window.requestAnimationFrame.bind(window); let t = 0; window.requestAnimationFrame = f => echt(() => f(t += 48)); });
    await seite.evaluate(() => localStorage.clear()); await seite.reload();
    try { await LAEUFE[name](new Saisonbot(seite)); } catch (e) { ok(`${name}: ${e.message}`, false); await bild(seite, name + "_fehler"); }
    await seite.context().close();
  }));
  await browser.close(); fertig();
})();
