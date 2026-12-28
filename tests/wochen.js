"use strict";
/* Bots spielen ganze Wochen mit echten Tastatur- und Mauseingaben und prüfen den Ausgang.
   Alle: node tests/wochen.js   (läuft parallel, etwa 4 bis 5 Minuten)
   Einzeln: node tests/wochen.js faul kuerbisFreund */
const { chromium, ok, fertig, neueSeite, neuLaden, bild, dialogDa, klick, feldMitte } = require("./hilfe");
const REIF = { radieschen: 2, salat: 3, tomate: 5 };

class Bot {
  constructor(seite, name) { this.seite = seite; this.name = name; }
  stand() { return this.seite.evaluate(() => ({ ...parzelle17.stand, offen: parzelle17.dialogOffen, kowalkeY: parzelle17.nachbarin.y })); }
  warte(ms) { return this.seite.waitForTimeout(ms); }
  async taste(t) { await this.seite.keyboard.press(t); await this.warte(300); }

  /* Dialogoption nach Text wählen, ohne Text die erste */
  async option(text) {
    await dialogDa(this.seite); await this.warte(200);
    const liste = await this.seite.$$eval("#dopt button", l => l.map(b => [b.textContent, b.disabled]));
    const i = text ? liste.findIndex(([t, aus]) => t.includes(text) && !aus) : 0;
    if (i < 0) throw Error(`Option „${text}“ fehlt: ${JSON.stringify(liste)}`);
    await this.seite.keyboard.press(String(i + 1)); await this.warte(60);
  }
  /* Neue Partie annehmen, mit festen statt zufälligen Zusatzregeln */
  async beginne(zusatz = []) {
    await this.seite.evaluate(z => { parzelle17.stand.zusatz = z; parzelle17.anzeige(); }, zusatz);
    await this.option(); await this.option();
  }
  /* Mit gehaltenen Lauftasten zu einem Punkt */
  async gehe(x, y) {
    for (const [achse, soll, minus, plus] of [["x", x, "a", "d"], ["y", y, "w", "s"]]) {
      let zuletzt = null, fest = 0;
      for (let i = 0; i < 300; i++) {
        const s = await this.stand(), d = soll - s[achse];
        if (s.offen || Math.abs(d) < 10) break;
        if (zuletzt !== null && Math.abs(zuletzt - s[achse]) < .5 && ++fest > 4) break;
        zuletzt = s[achse];
        const t = d < 0 ? minus : plus;
        await this.seite.keyboard.down(t); await this.warte(Math.min(120, Math.abs(d) * 4)); await this.seite.keyboard.up(t);
      }
    }
  }
  async zumFeld(i) { const [x, y] = feldMitte(i); await this.gehe(x, y + 10); }
  async inDieLaube() { await this.gehe(218, 320); await this.gehe(114, 290); await this.taste("e"); }
  async schlafe() { await this.inDieLaube(); await this.option("Schlafen"); await this.warte(900); await this.option(); }
  async schneideHecke(n = 1) { await this.gehe(500, 138); await this.taste("4"); for (let i = 0; i < n; i++) await this.taste("e"); }
  /* Tagesgespräch mit der jeweils freundlichsten Antwort */
  async rede() {
    await this.gehe(775, Math.max(200, Math.min(430, (await this.stand()).kowalkeY)));
    await this.gehe(775, (await this.stand()).kowalkeY); await this.taste("e"); await dialogDa(this.seite);
    const i = await this.seite.evaluate(() => {
      const text = document.querySelector("#dtext").textContent, g = Object.values(VORRAT.gespraeche).flat().find(x => text.includes(x.sagt));
      return g.antworten.map((a, k) => [a.p, k]).sort((a, b) => b[0] - a[0])[0][1];
    });
    await this.warte(200); await this.seite.keyboard.press(String(i + 1)); await this.warte(100); await this.option("Weiter");
    await this.warte(100); if ((await this.stand()).offen) await this.option("geordneten");
  }
  /* Durch die Begehung bis zum Bescheid; „einwand“ wird in der Anhörung gewählt */
  async bisZumBescheid(einwand) {
    for (let i = 0; i < 18; i++) {
      await dialogDa(this.seite); await this.warte(200);
      const s = await this.stand(); if (s.phase === "ende") { await bild(this.seite, this.name + "_ende"); return s.ende; }
      const da = einwand && (await this.seite.textContent("#dopt")).includes(einwand);
      await this.option(da ? einwand : undefined);
    }
    throw Error("Begehung endet nicht");
  }
  async begehung(einwand) { await this.inDieLaube(); await this.option("Begehung"); return this.bisZumBescheid(einwand); }
}
const bestellt = s => s.felder.filter(f => f.art || f.geerntet).length;
const kurzVorRuhe = s => s.uhr >= 770 && s.uhr < 900;

/* Sorgfältig, nur Tastatur: 16 Felder, zwei Heckenschnitte, kein Lärm */
async function vorbildlich(b) {
  await b.beginne();
  // Brombeeren liegen jede Partie anders: 16 Felder ohne sie wählen, sonst reicht die Energie nicht sicher
  const plan = (await b.stand()).felder.map((f, i) => f.b === "wild" ? i : -1).filter(i => i >= 0).slice(0, 16);
  const sorte = i => plan.indexOf(i) < 8 ? "radieschen" : "salat";
  for (let tag = 1; tag <= 7; tag++) {
    let s; await b.rede(); if (tag === 3 || tag === 6) await b.schneideHecke();
    for (const i of plan) { const f = (await b.stand()).felder[i]; if (f.art && f.wuchs >= REIF[f.art]) { await b.zumFeld(i); await b.taste("e"); } }
    for (const i of plan) { s = await b.stand(); if (s.energie < 1) break; if (s.felder[i].art && !s.felder[i].nass) { await b.zumFeld(i); await b.taste("2"); await b.taste("e"); } }
    s = await b.stand();
    if (Object.values(s.lager).some(Boolean)) { await b.inDieLaube(); await b.option("verkaufen"); await b.option("verkaufen"); await b.warte(150); await b.option("hinaus"); }
    const offeneZuerst = (await b.stand()).felder, reihenfolge = [...plan].sort((x, y) => !!offeneZuerst[x].geerntet - !!offeneZuerst[y].geerntet);
    for (const i of reihenfolge) {
      s = await b.stand(); if (s.energie < 2) break;
      if (s.felder[i].art || (s.felder[i].geerntet && tag > 5)) continue;
      for (let k = 0; k < 3; k++) { s = await b.stand(); if (s.energie < 1 || s.felder[i].b === "erde" || kurzVorRuhe(s)) break; await b.zumFeld(i); await b.taste("1"); await b.taste("e"); }
      s = await b.stand(); if (s.felder[i].b !== "erde" || s.energie < 1 || s.geld < (sorte(i) === "salat" ? 2 : 1)) continue;
      await b.zumFeld(i); if (s.werkzeug !== "saat") await b.taste("3");
      while ((await b.stand()).sorte !== sorte(i)) await b.taste("3");
      await b.taste("e"); if (s.energie > 1) { await b.taste("2"); await b.taste("e"); }
    }
    if (tag < 7) await b.schlafe();
  }
  return b.begehung();
}
/* Schläft die ganze Woche */
async function faul(b) { await b.beginne(); for (let t = 1; t < 7; t++) await b.schlafe(); return b.begehung(); }

/* Zu wenige Felder und einmal Lärm, dafür jeden Tag ein gutes Gespräch */
async function geduldet(b) {
  await b.beginne();
  for (let tag = 1; tag <= 7; tag++) {
    await b.rede();
    if (tag <= 2) for (let i = 0; i < 16; i++) {
      const s = await b.stand(); if (s.energie < 3 || s.geld < 1) break; if (s.felder[i].art || s.felder[i].b === "dornen") continue;
      await b.zumFeld(i); for (const t of ["1", "e", "3", "e", "2", "e"]) await b.taste(t);
    }
    if (tag === 2) {
      while ((await b.stand()).uhr < 780) { await b.inDieLaube(); await b.option("Kaffee"); }
      await b.zumFeld((await b.stand()).felder.findIndex((f, i) => i > 15 && f.b !== "erde")); await b.taste("1"); await b.taste("e");
      if ((await b.stand()).stoerungen !== 1) throw Error("Lärm in der Mittagsruhe wurde nicht gezählt");
      await bild(b.seite, "laerm");
    }
    if (tag === 5) await b.schneideHecke(2);
    if (tag < 7) await b.schlafe();
  }
  return b.begehung();
}
/* Nur Maus. Findet in der Mittagsruhe den Kürbis und bestellt 16 Felder. art: freund, druck oder spaet */
async function kuerbis(b, art, hecke, zusatz) {
  await b.beginne(zusatz); const p = b.seite;
  const laube = async () => { await klick(p, 114, 200); await dialogDa(p); }, luecke = async () => { await klick(p, 790, 520); await dialogDa(p); };
  const nutze = async (werkzeug, i) => {
    await p.click(`#werkzeuge>button:has-text("${werkzeug}")`);
    const vorher = await b.stand(), korb = l => Object.values(l).reduce((x, y) => x + y);
    await klick(p, ...feldMitte(i));
    await p.waitForFunction(([e, k]) => parzelle17.stand.energie < e || Object.values(parzelle17.stand.lager).reduce((x, y) => x + y) > k, [vorher.energie, korb(vorher.lager)], { timeout: 9000 });
    await b.warte(290);
  };
  await luecke(); if ((await b.stand()).kuerbis !== "unbekannt") throw Error("Kürbis schon entdeckt, obwohl Frau Kowalke wach ist"); await b.option();
  await klick(p, 110, 460); await p.waitForFunction(() => parzelle17.stand.kompost, null, { timeout: 9000 });
  while ((await b.stand()).uhr < 780) { await laube(); await b.option("Kaffee"); }
  await luecke(); await b.warte(200); await bild(p, "kuerbis"); await b.option();
  for (let tag = 1; tag <= 7; tag++) {
    let s;
    if (tag === 2 && art !== "spaet") { s = await b.stand(); await klick(p, 840, s.kowalkeY - 25); await b.option("Riesenkürbis"); await b.option(art === "freund" ? "wunderschön" : "14 b"); await b.option(); }
    if (tag === 3) {
      for (let i = 0; i < 48; i++) { const f = (await b.stand()).felder[i]; if (f.art && f.wuchs >= REIF[f.art]) await nutze("Hacke", i); }
      await laube(); await b.option("verkaufen"); await b.option("verkaufen"); await b.warte(150); await b.option("hinaus");
    }
    if (tag >= 2 && tag <= 5) for (let i = 0, neu = 0; i < 48; i++) {
      s = await b.stand(); if (s.energie < 3 || s.uhr > 765 || bestellt(s) >= 16 || (tag === 2 && neu >= 3)) break;
      if (s.felder[i].b !== "wild") continue;
      neu++; await nutze("Hacke", i); await nutze("Saatgut", i); if (tag === 2) await nutze("Gießkanne", i);
    }
    if (hecke && tag === 6) {
      await p.click('#werkzeuge>button:has-text("Heckenschere")');
      for (let k = 0; k < 2; k++) { const h = (await b.stand()).hecke; await klick(p, 500, 70); await p.waitForFunction(x => parzelle17.stand.hecke < x, h); await b.warte(400); }
    }
    await laube(); if (tag < 7) { await b.option("Schlafen"); await b.warte(900); await b.option(); } else await b.option("Begehung");
  }
  return b.bisZumBescheid(art === "spaet" ? "Riesenkürbis" : undefined);
}
/* Mehrfach Lärm, danach kommt Frau Kowalke um 18 Uhr von selbst */
async function laut(b) {
  await b.beginne(); await b.seite.evaluate(() => { parzelle17.stand.tag = 7; parzelle17.stand.uhr = 13 * 60 + 1; });
  for (let i = 16; (await b.stand()).stoerungen < 3; i++) { await b.zumFeld(i); await b.taste("1"); await b.taste("e"); }
  await b.seite.evaluate(() => parzelle17.stand.uhr = 17 * 60 + 55); return b.bisZumBescheid();
}
/* Geschenke über Laube und Zaun, höchstens zwei am Tag */
async function geschenke(b) {
  await b.beginne(); await b.seite.evaluate(() => parzelle17.stand.lager = { radieschen: 1, salat: 1, tomate: 2 });
  await klick(b.seite, 114, 200); await b.option("Geschenkkorb"); await b.option("1 Tomate"); await b.option(); await b.option("hinaus");
  await klick(b.seite, 840, (await b.stand()).kowalkeY - 25); await b.option("Gemüse"); await b.option("Salat"); await b.option();
  await b.warte(100); if ((await b.stand()).offen) await b.option("Später");
  await klick(b.seite, 840, (await b.stand()).kowalkeY - 25); await dialogDa(b.seite);
  const gesperrt = await b.seite.$$eval("#dopt button:disabled", l => l.map(x => x.textContent).join()), s = await b.stand();
  return s.geschenke === 2 && s.lager.tomate === 1 && gesperrt.includes("Gemüse") ? "zwei, dann gesperrt" : JSON.stringify([s.geschenke, s.lager, gesperrt]);
}
/* Ein Tag ganz ohne Eingabe endet von selbst und übersteht das Neuladen */
async function uhr(b) {
  await b.beginne(); await b.seite.waitForFunction(() => parzelle17.stand.tag === 2, null, { timeout: 200000 });
  await b.option(); await neuLaden(b.seite); const s = await b.stand(); return s.offen ? await b.seite.textContent("#dtitel") : `spielt an Tag ${s.tag} weiter`;
}

// Name: [Bot, erwartetes Ergebnis]
const LAEUFE = {
  vorbildlich: [vorbildlich, "vorbildlich"],
  geduldet: [geduldet, "geduldet"],
  faul: [faul, "abmahnung"],
  laut: [laut, "abmahnung"],
  kuerbisFreund: [b => kuerbis(b, "freund", true), "kuerbispate"],
  kuerbisDruck: [b => kuerbis(b, "druck", false), "patt"],
  kuerbisSpaet: [b => kuerbis(b, "spaet", false), "patt"],
  mitNachtraegen: [b => kuerbis(b, "freund", true, ["kasse", "sichtschutz"]), "kuerbispate"],
  geschenke: [geschenke, "zwei, dann gesperrt"],
  uhr: [uhr, "spielt an Tag 2 weiter"],
};
(async () => {
  const wunsch = process.argv.slice(2), unbekannt = wunsch.filter(n => !LAEUFE[n]);
  if (unbekannt.length) { console.log(`Unbekannt: ${unbekannt}. Möglich: ${Object.keys(LAEUFE).join(", ")}`); process.exitCode = 1; return; }
  const browser = await chromium.launch(), warteschlange = wunsch.length ? wunsch : Object.keys(LAEUFE);
  const arbeiter = async () => { // höchstens fünf Partien gleichzeitig
    for (let name; name = warteschlange.shift();) {
      const [spiele, soll] = LAEUFE[name], start = Date.now(), seite = await neueSeite(browser, name);
      try { const ist = await spiele(new Bot(seite, name)); ok(`${name}: ${ist} (${Math.round((Date.now() - start) / 1000)} s)${ist === soll ? "" : `, erwartet: ${soll}`}`, ist === soll); }
      catch (e) { ok(`${name}: ${e.message}`, false); await bild(seite, name + "_fehler"); }
      await seite.context().close();
    }
  };
  await Promise.all(Array.from({ length: 5 }, arbeiter));
  await browser.close(); fertig();
})();
