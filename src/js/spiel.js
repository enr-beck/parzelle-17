/* Spiellogik, Bedienung, Dialoge */
import { SPIELWERTE } from "./spielwerte.js";
import { TEXTE } from "./texte/texte.js";
import { VORRAT } from "./texte/gespraeche.js";
import { SAISONTEXTE } from "./texte/saisontexte.js";
import { KARTE, Zeichne } from "./grafik.js";

(() => {
const W = SPIELWERTE, K = KARTE, SPEICHER = "parzelle17.v1", SPEICHER_SAISON = "parzelle17.saison.v1", N = K.SP * K.ZE;
const $ = id => document.getElementById(id), GRUNDSORTEN = Object.keys(W.SORTEN);
const A = W.SAISON, SORTE = { ...W.SORTEN, ...A.SORTEN }, DEKO = A.DEKO; let sorten = GRUNDSORTEN; // sorten = die gerade verfügbaren
const SOLL = Math.ceil(N * W.REGEL_ANTEIL_BEPFLANZT - 1e-9);
const klemme = (x, a, b) => Math.max(a, Math.min(b, x)), wahl = a => a[Math.random() * a.length | 0];
const meter = cm => (cm / 100).toFixed(2).replace(".", ",");
const fuelle = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const uhrzeit = m => `${m / 60 | 0}:${String(m % 60 | 0).padStart(2, "0")}`;
const menge = (s, n) => `${n} ${n === 1 && s === "tomate" ? "Tomate" : n === 1 ? SORTE[s].einzahl || SORTE[s].name : SORTE[s].mehrzahl}`;
const WERKZEUGE = [["hacke", "Hacke"], ["kanne", "Gießkanne"], ["saat", "Saatgut"], ["schere", "Heckenschere"], ["deko", "Dekoration"]]; // Dekoration nur in der Saison

/* ---------- Spielstand ---------- */
let S, aktiv = false, sperre = false;
function neuerStand() {
  const felder = Array.from({ length: N }, () => ({ b: "wild" }));
  const reihe = felder.map((_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[reihe[i], reihe[j]] = [reihe[j], reihe[i]]; }
  reihe.slice(0, W.DORNEN_FELDER).forEach(i => felder[i].b = "dornen");
  return { v: 1, phase: "spiel", tag: 1, uhr: W.TAG_BEGINN, energie: W.ENERGIE_PRO_TAG, geld: W.STARTGELD, felder,
    lager: Object.fromEntries(GRUNDSORTEN.map(s => [s, 0])), hecke: W.HECKE_START, stoerungen: 0, bez: W.BEZIEHUNG_START,
    gesprochen: false, geschenke: 0, kompost: false, portionen: 0, kuerbis: "unbekannt", // unbekannt, entdeckt, freund, druck
    werkzeug: "hacke", sorte: "radieschen", x: 220, y: 330, schritte: {}, zusatz: [], zaehler: { rot: 0, giessen: 0 }, statistik: { ernte: 0, geschenke: 0, einnahmen: 0 } };
}
function speichern(immer) { if (S && (aktiv || immer === true)) try { localStorage.setItem(S.saison ? SPEICHER_SAISON : SPEICHER, JSON.stringify(S)); } catch (e) { /* ohne Speicher spielbar */ } }
function laden(ort = SPEICHER) {
  try { const s = JSON.parse(localStorage.getItem(ort)); if (!s || s.v !== 1 || s.felder.length !== N || (ort === SPEICHER_SAISON) !== !!s.saison) return null; s.zusatz = (s.zusatz || []).filter(id => ZUSATZ[id] && W.ZUSATZ[id]); s.zaehler = s.zaehler || { rot: 0, giessen: 0 }; s.texte = s.texte || ERSTE_TEXTE(); return s; } catch (e) { return null; }
}
const bestellt = f => (f.art || f.geerntet) && !f.alt; // alt gibt es nur in der Saison: stammt aus einer früheren Woche
const bepflanzt = () => S.felder.filter(bestellt).length;
const istRuhe = () => S.uhr >= W.RUHE_VON && S.uhr < W.RUHE_BIS;
const tagesende = () => S.tag >= W.TAGE ? W.BEGEHUNG_UM : W.TAG_ENDE;
const istReif = f => f.art && f.wuchs >= SORTE[f.art].tage;
const beziehung = d => {
  if (!S.saison) { S.bez = klemme(S.bez + d, 0, 100); return; }
  const grenze = grenzeBeziehung(), neu = S.bez + (d > 0 ? Math.ceil(d * A.BEZIEHUNG_FAKTOR) : d);
  if (neu > grenze && S.saison.grenzeGesagt !== S.saison.woche) { S.saison.grenzeGesagt = S.saison.woche; toast(fuelle(SAISONTEXTE.grenze, { w: S.saison.woche })); }
  S.bez = klemme(neu, 0, grenze);
};
const druckmittel = s => s.kuerbis === "druck" && !s.saison?.druckVerbraucht; // in der Saison wirkt der Kürbis nur einmal
const bezWort = b => b < 15 ? "frostig" : b < 35 ? "reserviert" : b < W.BEZIEHUNG_AUGE_ZU ? "dienstlich" : b < 85 ? "wohlwollend" : "fast herzlich";

/* ---------- Zusatzregeln ---------- */
/* Jede liefert ok, Anzeige t, n für den Kommentar, optional list (Schlupfloch benutzt) */
const ROT = ["radieschen", "tomate"];
const beete = (s, a) => s.felder.filter(f => f.art === a).length;
const ZUSATZ = {
  gerade: (s, w) => { const n = beete(s, "tomate"); return { ok: n >= w.mindestens && n % 2 === 0, n, t: `Tomatenbeete: ${n} (gerade, ab ${w.mindestens})` }; },
  rot: (s, w) => { const n = s.zaehler.rot; return { ok: !n, n, t: `Rotes an Tag ${w.tag} geerntet: ${n} (keines erlaubt)` }; },
  vielfalt: s => { const n = GRUNDSORTEN.filter(a => beete(s, a)).length; return { ok: n === GRUNDSORTEN.length, n, t: `${s.saison ? "Radieschen, Salat, Tomaten" : "Sorten"} im Beet: ${n} von ${GRUNDSORTEN.length}` }; },
  rand: s => { const n = s.felder.filter((f, i) => i % K.SP === K.SP - 1 && bestellt(f)).length; return { ok: n === K.ZE, n, t: `Streifen am Zaun: ${n} von ${K.ZE}` }; },
  nachbarn: s => {
    let n = 0; const paar = (a, b) => (a === "salat" && b === "radieschen") || (a === "radieschen" && b === "salat");
    s.felder.forEach((f, i) => { if (i % K.SP < K.SP - 1 && paar(f.art, s.felder[i + 1].art)) n++; if (i + K.SP < N && paar(f.art, s.felder[i + K.SP].art)) n++; });
    return { ok: !n, n, list: !beete(s, "salat") || !beete(s, "radieschen"), t: `Radieschen neben Salat: ${n} mal (nie erlaubt)` };
  },
  sichtschutz: (s, w) => ({ ok: s.hecke >= w.min, n: s.hecke, t: `Hecke mindestens ${meter(w.min)} m` }),
  kasse: (s, w) => ({ ok: s.geld <= w.max, n: s.geld, list: sorten.reduce((a, x) => a + s.lager[x] * SORTE[x].verkauf, 0) >= 12, t: `Kasse: ${s.geld} € (höchstens ${w.max} €)` }),
  giessen: (s, w) => { const n = s.zaehler.giessen; return { ok: n <= w.erlaubt, n, t: `Nach ${w.bis / 60} Uhr gegossen: ${n} mal (höchstens ${w.erlaubt})` }; },
  geschenke: s => { const n = s.statistik.geschenke; return { ok: !n, n, list: s.kuerbis === "freund" || s.kuerbis === "druck", t: `Geschenke an Fr. Kowalke: ${n} (keine erlaubt)` }; },
  schaukorb: (s, w) => { const n = sorten.reduce((a, x) => a + s.lager[x], 0); return { ok: n >= w.stueck, n, t: `Gemüse im Korb: ${n} von ${w.stueck}` }; },
};
const zusatzIds = Object.keys(ZUSATZ).filter(id => W.ZUSATZ[id]);
const pruefe = (id, s = S) => ZUSATZ[id](s, W.ZUSATZ[id]);
const werte = id => { const w = W.ZUSATZ[id]; return { ...w, min: w.min && meter(w.min), bis: w.bis && uhrzeit(w.bis).replace(":00", "") }; }; // für die Texte
const gilt = id => S.zusatz.includes(id);
const nachtrag = s => s.zusatz.length ? `<div class="nachtrag"><b>${TEXTE.nachtraege}</b><ul>${s.zusatz.map(id => `<li>${fuelle(TEXTE.zusatz[id].regel, werte(id))}${s.saison && s.zusatz.length > 1 && id === s.zusatz[s.zusatz.length - 1] ? ` <b>(${SAISONTEXTE.neuerNachtrag})</b>` : ""}</li>`).join("")}</ul></div>` : "";

/* ---------- Aktenordner (überdauert Neustarts) ---------- */
const AKTE = "parzelle17.akte.v1", leereAkte = () => ({ begonnen: 0, gesehen: {}, texte: {}, wochen: [], saison: { begonnen: 0, wochen: [] } });
let akteOhneTexte = false; // Ordner aus der Zeit, als es nur eine Textwoche gab
let akte = leereAkte(); try { const a = JSON.parse(localStorage.getItem(AKTE)); if (a && Array.isArray(a.wochen)) { akteOhneTexte = !a.texte; akte = { ...leereAkte(), ...a }; } } catch (e) { /* ohne Speicher spielbar */ }
const akteSpeichern = () => { try { localStorage.setItem(AKTE, JSON.stringify(akte)); } catch (e) { /* ohne Speicher spielbar */ } };
function zieheZusatz() { // zufällig, aber bisher selten erlassene Regeln zuerst
  const l = zusatzIds.map(id => [id, (akte.gesehen[id] || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1]).slice(0, W.ZUSATZ_PRO_WOCHE).map(x => x[0]);
  l.forEach(id => akte.gesehen[id] = (akte.gesehen[id] || 0) + 1); return l;
}
/* Texte der Woche: Positionen in VORRAT. Schlüssel in akte.texte z. B. "gespraeche.mitte.3" */
const ERSTE_TEXTE = () => ({ gespraeche: { erste: [0], mitte: [0, 1, 2, 3, 4], letzte: [0] }, aushaenge: { mitte: [0, 1, 2, 3, 4], letzte: [0] } });
const merkeTexte = t => Object.entries(t).forEach(([art, o]) => Object.entries(o).forEach(([teil, l]) => l.forEach(i => { const k = `${art}.${teil}.${i}`; akte.texte[k] = (akte.texte[k] || 0) + 1; })));
function zieheTexte(allererste) {
  const zieh = (art, teil, n) => VORRAT[art][teil].map((_, i) => [i, (akte.texte[`${art}.${teil}.${i}`] || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
  const mitte = Math.max(1, W.TAGE - 2), t = { gespraeche: { erste: allererste ? [0] : zieh("gespraeche", "erste", VORRAT.gespraeche.erste.length).filter(i => i).slice(0, 1), mitte: zieh("gespraeche", "mitte", mitte), letzte: zieh("gespraeche", "letzte", 1) }, aushaenge: { mitte: zieh("aushaenge", "mitte", mitte), letzte: zieh("aushaenge", "letzte", 1) } };
  merkeTexte(t); return t;
}
function tagestext(art) {
  if (art === "gespraeche" && S.montag && S.tag === 1) return SAISONTEXTE.montag[S.montag[0]][S.montag[1]]; // Saison ab Woche 2
  const teil = S.tag >= W.TAGE ? "letzte" : S.tag === 1 && VORRAT[art].erste ? "erste" : "mitte", l = S.texte[art][teil];
  return VORRAT[art][teil][l[Math.max(0, S.tag - 2) % l.length]] ?? VORRAT[art][teil][0];
}
/* Kommentar der Begehung, z. B. kommentar("hecke.gut"): seltenster zuerst. Erst beim Abheften gilt er als gehört. */
const gehoert = new Set();
function kommentar(pfad) {
  const liste = pfad.split(".").reduce((o, k) => o[k], TEXTE.begehung), mal = i => akte.texte[`begehung.${pfad}.${i}`] || 0;
  const i = liste.map((_, i) => [i, mal(i) + Math.random() * .9]).sort((a, b) => a[1] - b[1])[0][0];
  gehoert.add(`begehung.${pfad}.${i}`); return liste[i];
}
const merkeGehoertes = () => { gehoert.forEach(k => akte.texte[k] = (akte.texte[k] || 0) + 1); gehoert.clear(); };
function abheften() {
  if (S.abgeheftet) return; merkeGehoertes(); const r = bewerten(); S.abgeheftet = true;
  akte.wochen.push({ ende: S.ende, regeln: S.zusatz.map((id, i) => [id, !r.v[3 + i]]), verstoesse: r.anzahl, ernte: S.statistik.ernte, geld: S.geld });
  akte.begonnen = Math.max(akte.begonnen, akte.wochen.length); akteSpeichern(); speichern(true);
}
function aktenordner(zurueck) {
  const w = akte.wochen, sw = akte.saison.wochen, alle = [...w, ...sw], E = TEXTE.enden, z = TEXTE.zusatz, enden = Object.keys(E);
  const mal = e => alle.filter(x => x.ende === e).length, erf = id => alle.filter(x => x.regeln.some(q => q[0] === id && q[1])).length;
  const marke = (voll, t, k) => `<div class="${voll ? "" : "leer"}">${t}<small>${k}</small></div>`;
  const bescheide = enden.map(e => mal(e) ? marke(1, E[e].titel, `${mal(e)} mal erhalten`) : marke(0, "Noch nicht erteilt", `Stempel „${E[e].stempel}“`)).join("");
  const regeln = zusatzIds.map(id => erf(id) ? marke(1, z[id].name, `${erf(id)} mal eingehalten`) : akte.gesehen[id] ? marke(0, z[id].name, "noch nie eingehalten") : marke(0, "Noch nicht erlassen", "Aktenzeichen unbekannt")).join("");
  const zeile = (x, titel) => `<li><b>${titel}: ${E[x.ende].titel}</b><br>${x.regeln.map(([id, ok]) => `${z[id]?.name || id} <span class="${ok ? "ja" : "nein2"}">${ok ? "eingehalten" : "verletzt"}</span>`).concat(x.ernte === 1 ? "1 Ernte" : `${x.ernte} Ernten`, `${x.geld} €`).join(", ")}</li>`;
  const wochen = w.map((x, i) => zeile(x, `Woche ${i + 1}`)).slice(-6).reverse().join(""), saisonwochen = sw.map(x => zeile(x, `Saison ${x.nr}, Woche ${x.woche}`)).slice(-A.WOCHEN).reverse().join("");
  const vernichten = () => dialog({ titel: "Aktenvernichtung", text: "<p>Alle Bescheide gehen unwiderruflich verloren. Frau Kowalke besitzt allerdings Durchschläge.</p>", optionen: [{ t: "Nein, aufbewahren", f: () => aktenordner(zurueck) }, { t: "Ja, vernichten", f: () => { akte = leereAkte(); S.saison ? akte.saison.begonnen = S.saison.nr = 1 : akte.begonnen = S.phase === "ende" ? 0 : 1; akteSpeichern(); aktenordner(zurueck); } }] });
  dialog({ titel: "Aktenordner Parzelle 17", text: `<p>Begonnene Wochen: <b>${akte.begonnen}</b>, abgeschlossen: <b>${w.length}</b>.${w.length ? "" : " Der Ordner ist noch leer. Er riecht aber schon nach Verwaltung."}</p>
    <h3>Bescheide: ${enden.filter(mal).length} von ${enden.length}</h3><div class="marken">${bescheide}</div>
    <h3>Nachträge eingehalten: ${zusatzIds.filter(erf).length} von ${zusatzIds.length}</h3><div class="marken">${regeln}</div>
    ${wochen && `<h3>Letzte Wochen</h3><ul class="wochen">${wochen}</ul>`}
    ${akte.saison.begonnen ? `<h3>Saison</h3><p>Begonnene Saisons: <b>${akte.saison.begonnen}</b>, darin abgeschlossene Wochen: <b>${sw.length}</b>.</p><ul class="wochen">${saisonwochen}</ul>` : ""}`,
    optionen: [{ t: "Ordner schließen", f: zurueck }, ...(alle.length ? [{ t: "Akten vernichten", h: "löscht nur den Ordner", f: vernichten }] : [])] });
}

/* ---------- Ton ---------- */
let ac, ton = true; try { ton = localStorage.getItem("parzelle17.ton") !== "aus"; } catch (e) { }
function klang(art) {
  if (!ton) return;
  try {
    ac = ac || new AudioContext(); if (ac.state === "suspended") ac.resume();
    const p = (f, g, d, typ = "sine", v = .08, w = 0) => { const o = ac.createOscillator(), l = ac.createGain(), t = ac.currentTime + w; o.type = typ; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(g, t + d); l.gain.setValueAtTime(v, t); l.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(l).connect(ac.destination); o.start(t); o.stop(t + d); };
    ({ hacke: () => p(150, 55, .13, "triangle", .3), kanne: () => [0, .05, .1, .15].forEach(w => p(700 + Math.random() * 600, 420, .07, "sine", .05, w)), saat: () => [0, .06, .12].forEach(w => p(420, 300, .05, "triangle", .1, w)),
      schere: () => [0, .09].forEach(w => p(2100, 900, .05, "square", .035, w)), ernte: () => [523, 659, 784].forEach((f, i) => p(f, f, .14, "triangle", .1, i * .06)), geld: () => [988, 1319].forEach((f, i) => p(f, f, .16, "sine", .08, i * .07)),
      wut: () => [0, .14].forEach(w => p(310, 190, .13, "sawtooth", .07, w)), reden: () => [0, .08, .15].forEach(w => p(260 + Math.random() * 90, 230, .06, "triangle", .08, w)), nein: () => p(170, 130, .1, "triangle", .1),
      stempel: () => p(110, 40, .2, "triangle", .4), nacht: () => [392, 330, 262].forEach((f, i) => p(f, f, .35, "sine", .08, i * .2)) })[art]();
  } catch (e) { /* Ton ist Zugabe */ }
}

/* ---------- Touch statt Tastatur ---------- */
const TOUCH = matchMedia("(hover: none) and (pointer: coarse)");
const ohneTasten = t => TOUCH.matches ? t.replace(/ \((Taste \d|\d(, dann E)?|E)\)/g, "") : t; // Tastenhinweise in Klammern weglassen
const KOMPAKT = matchMedia("(max-width: 560px), (max-height: 500px)"); // wie in stil.css
const steuerung = () => TOUCH.matches ? TEXTE.steuerungTouch : TEXTE.steuerung;

/* ---------- Meldungen und Dialoge ---------- */
function toast(t, warn) { const d = document.createElement("div"); d.textContent = ohneTasten(t); if (warn) d.className = "warn"; $("toasts").append(d); while ($("toasts").children.length > 2) $("toasts").firstChild.remove(); setTimeout(() => d.remove(), 3400); }
let offen = null, offenSeit = 0;
const portraitCtx = $("portrait").getContext("2d");
/* optionen: [{t: Text, h: Zusatz, aus: gesperrt, f: Funktion}] */
function dialog({ titel, text, bild, optionen }) {
  offen = optionen; offenSeit = performance.now(); tasten.clear(); ziel = null; benutzeGehalten = false; pause = 0;
  const b = $("blatt"), c = $("portrait"), weit = bild === "kuerbis", r = 2;
  b.className = weit ? "weit" : bild ? "" : "ohne";
  if (bild) { c.width = (weit ? 560 : 200) * r; c.height = 260 * r; portraitCtx.setTransform(r, 0, 0, r, 0, 0); weit ? Zeichne.kuerbisbild(portraitCtx) : Zeichne.portrait(portraitCtx, bild); }
  $("dtitel").textContent = titel; $("dtext").innerHTML = ohneTasten(text); $("dopt").textContent = "";
  optionen.forEach((o, i) => {
    const k = document.createElement("button"); k.type = "button"; k.disabled = !!o.aus;
    const z = document.createElement("kbd"); z.textContent = i + 1; const s = document.createElement("span"); s.textContent = o.t; k.append(z, s);
    if (o.h) { const h = document.createElement("small"); h.textContent = o.h; k.append(h); }
    k.onclick = () => waehle(i); $("dopt").append(k);
  });
  $("start").inert = true; $("dialog").hidden = false; $("dialog").scrollTop = 0;
  const erster = [...$("dopt").children].find(k => !k.disabled); if (erster) erster.focus({ preventScroll: true });
}
function waehle(i) {
  if (!offen || !offen[i] || offen[i].aus) return;
  const f = offen[i].f; offen = null; $("dialog").hidden = true; $("karte").focus({ preventScroll: true });
  if (f) f(); anzeige(); speichern();
}
const rede = t => `<p class="rede">„${t}“</p>`;

/* ---------- Dialoge im Spiel ---------- */
function regelStand() {
  return [
    { ok: S.hecke <= W.REGEL_HECKE_MAX, t: `Hecke ${meter(S.hecke)} m (höchstens ${meter(W.REGEL_HECKE_MAX)} m)` },
    { ok: bepflanzt() >= SOLL, t: `${S.saison ? "Diese Woche bestellt" : "Felder bestellt"}: ${bepflanzt()} von mindestens ${SOLL}` },
    { ok: S.stoerungen <= W.REGEL_STOERUNGEN_MAX, t: `Mittagsruhe gestört: ${S.stoerungen} mal (höchstens ${W.REGEL_STOERUNGEN_MAX})` },
    ...S.zusatz.map(id => pruefe(id)),
  ];
}
function ordnung() {
  if (offen || sperre || !aktiv) return;
  dialog({ titel: "Vereinsordnung, Kurzfassung", text: `<div class="pruefung" style="margin-top:0">${regelStand().map(r => `<span>${r.t}</span><span class="${r.ok ? "ja" : "nein2"}">${r.ok ? "in Ordnung" : "zu beanstanden"}</span>`).join("")}</div>
    <div style="margin-top:14px">${nachtrag(S)}</div>
    ${S.saison ? `<p style="margin-top:14px"><b>Abmahnungen:</b> ${S.saison.abmahnungen}. Bei der ${A.ABMAHNUNGEN_MAX}. ist die Parzelle weg.</p>` : ""}
    <p style="margin-top:14px"><b>Ermessen der Vorsitzenden:</b> Ist Frau Kowalke wohlwollend (weiße Marke im Balken), sieht sie über einen Verstoß hinweg. Gespräche und Gemüse helfen, Lärm schadet.${S.saison ? " In der Saison kostet das Wegsehen viel Wohlwollen." : ""}</p>
    <p><b>Kompost:</b> einmal täglich ${W.KOMPOST_PORTIONEN} Portionen, kostenlos. Damit wächst die nächste Aussaat einen Tag schneller.</p>${steuerung()}${dekoArten().length ? `<p><b>Dekoration</b> (Taste 5): auf freie Erde oder Rasen, wieder einpacken geht jederzeit.</p><ul class="lage">${sorten.concat(dekoArten()).filter(x => !W.SORTEN[x]).map(x => `<li><b>${(SORTE[x] || DEKO[x]).name}:</b> ${(SORTE[x] || DEKO[x]).info}.</li>`).join("")}</ul>` : ""}`,
    optionen: [{ t: "Weitergärtnern" }, S.saison ? neueSaisonOption() : neueWocheOption(), startOption()] });
}
function anleitung() { dialog({ titel: "Handhabung des Gartens", text: steuerung() + "<p>Frau Kowalke steht rechts am Zaun. Man kann mit ihr reden. Man sollte.</p>", optionen: [{ t: "An die Arbeit", f: () => { aktiv = true; } }] }); }
function neuePartie() {
  startZu(); const akteVorher = JSON.stringify(akte); aktiv = false; S = neuerStand(); sorten = GRUNDSORTEN; S.zusatz = zieheZusatz(); akte.begonnen++; S.texte = zieheTexte(akte.begonnen === 1);
  const wieder = akte.wochen.length > 0; NPC.y = 300; kam.ruf = null; anzeige();
  dialog({ titel: "Übergabebescheid", text: (wieder ? fuelle(TEXTE.startWieder, { nr: akte.begonnen }) : TEXTE.start) + nachtrag(S), bild: "streng", optionen: [
    { t: "Ich nehme die Parzelle an", f: () => { merkeModus("woche"); akteSpeichern(); aktiv = true; speichern(); if (!wieder) { aktiv = false; anleitung(); } } }, // erst jetzt wird eine frühere Woche überschrieben
    { t: "Zurück zur Auswahl", f: () => { akte = JSON.parse(akteVorher); zeigeStart(); } }] });
}

function laube() {
  const vorrat = sorten.filter(s => S.lager[s]), wert = vorrat.reduce((a, s) => a + S.lager[s] * SORTE[s].verkauf, 0), letzter = S.tag >= W.TAGE;
  const o = [];
  o.push({ t: "Ernte verkaufen", h: vorrat.length ? `alles zusammen ${wert} €` : "Korb leer, erst ernten", aus: !vorrat.length, f: verkaufen });
  if (vorrat.length) {
    o.push({ t: "Geschenkkorb für Frau Kowalke packen", h: druckmittel(S) ? "nimmt sie nicht mehr an" : S.geschenke >= W.GESCHENKE_PRO_TAG ? "heute genug geschenkt" : istRuhe() ? "sie ruht gerade" : "", aus: S.geschenke >= W.GESCHENKE_PRO_TAG || istRuhe() || druckmittel(S), f: () => schenken(laube) });
  }
  o.push({ t: "Kaffee trinken", h: "eine Stunde vergeht", f: () => { S.uhr = Math.min(S.uhr + W.KAFFEE_MINUTEN, tagesende()); toast(`Kaffee, schwarz, geräuschlos. Es ist ${uhrzeit(S.uhr)} Uhr.`); } });
  if (S.saison && S.saison.woche >= A.DEKO_AB_WOCHE) o.push({ t: "Spendendose", h: S.saison.szenen[2] ? `Tischfonds: ${S.saison.fonds} von ${A.TISCHFONDS} €` : "Vereinsheim, Verschiedenes", aus: !S.geld, f: spenden });
  o.push(letzter ? { t: "Auf die Begehung warten", h: "beendet die Woche", f: begehung } : { t: "Schlafen gehen", h: S.energie ? `noch ${S.energie} Energie übrig` : "beendet den Tag", f: schlafen });
  o.push({ t: "Wieder hinaus" });
  dialog({ titel: "Die Laube", text: `<p>${vorrat.length ? "Im Korb: " + vorrat.map(s => menge(s, S.lager[s])).join(", ") + "." : "Es riecht nach Holz, Kaffee und Satzung. Geerntetes Gemüse lässt sich hier verkaufen oder verschenken."}</p>`, optionen: o });
}
function verkaufen() {
  const v = sorten.filter(s => S.lager[s]); if (!v.length) return laube();
  const verkauf = l => { const e = l.reduce((a, s) => a + S.lager[s] * SORTE[s].verkauf, 0); l.forEach(s => S.lager[s] = 0); S.geld += e; S.statistik.einnahmen += e; klang("geld"); toast(`Verkauft für ${e} €. Quittung in dreifacher Ausfertigung.`); laube(); };
  dialog({ titel: "Verkauf ab Laube", text: "<p>Der Verkauf erfolgt auf Vertrauensbasis. Die Vertrauensbasis ist abgeschlossen, der Schlüssel liegt unter der Matte.</p>", optionen: [
    ...(v.length > 1 ? [{ t: "Alles verkaufen", h: v.reduce((a, s) => a + S.lager[s] * SORTE[s].verkauf, 0) + " €", f: () => verkauf(v) }] : []),
    ...v.map(s => ({ t: menge(s, S.lager[s]) + " verkaufen", h: S.lager[s] * SORTE[s].verkauf + " €", f: () => verkauf([s]) })), { t: "Zurück", f: laube }] });
}
function schenken(zurueck) {
  if (S.geschenke >= W.GESCHENKE_PRO_TAG) return dialog({ titel: "Frau Kowalke", bild: "streng", text: rede(TEXTE.geschenkGrenze), optionen: [{ t: "Verstanden" }] });
  dialog({ titel: "Zuwendung an die Vorsitzende", bild: "streng", text: "<p>Was soll es sein? Jeweils ein Stück, höchstens zwei Zuwendungen am Tag.</p>" + (gilt("geschenke") ? "<p class='nein2'>Achtung: Zuwendungen sind diese Woche per Nachtrag untersagt.</p>" : ""), optionen: [
    ...sorten.filter(s => S.lager[s]).map(s => ({ t: menge(s, 1) + " verschenken", h: `noch ${S.lager[s]} im Korb`, f: () => {
      S.lager[s]--; S.geschenke++; S.statistik.geschenke++; beziehung(SORTE[s].geschenk); klang("ernte"); herzen();
      dialog({ titel: "Frau Kowalke", bild: "milde", text: rede(TEXTE.geschenk[s] || SAISONTEXTE.geschenk[s]), optionen: [{ t: "Gern geschehen", f: zurueck === laube ? laube : null }] });
    } })), { t: "Doch nichts", f: zurueck }] });
}
function reden() {
  if (istRuhe()) return dialog({ titel: "Frau Kowalke ruht", text: "<p>Sie liegt im Liegestuhl, die Augen geschlossen, das Klemmbrett auf dem Bauch. An der Rückenlehne hängt ein Schild: „Ansprache ab 15 Uhr.“</p>", optionen: [{ t: "Auf Zehenspitzen weitergehen" }] });
  klang("reden");
  const g = tagestext("gespraeche"), vorrat = sorten.some(s => S.lager[s]), o = [];
  S.schritte.reden = true;
  if (!S.gesprochen) g.antworten.forEach(a => o.push({ t: a.t, f: () => { S.gesprochen = true; beziehung(a.p + (a.p > 0 && steht("igelhaus") ? DEKO.igelhaus.gespraech : 0)); if (a.p > 0) herzen(); klang("reden"); dialog({ titel: "Frau Kowalke", bild: a.p > 4 ? "milde" : a.p < 0 ? "empoert" : "streng", text: rede(a.a) + `<p>${a.p > 4 ? "Sie wirkt eine Spur weniger dienstlich." : a.p < 0 ? "Der Bleistift kratzt hörbar über das Papier." : "Sie nickt. Einmal."}</p>`, optionen: [{ t: "Weiter", f: vorrat || S.kuerbis === "entdeckt" ? reden : null }] }); } }));
  if (vorrat && !druckmittel(S)) o.push({ t: "Gemüse überreichen", h: S.geschenke >= W.GESCHENKE_PRO_TAG ? "heute genug" : "", aus: S.geschenke >= W.GESCHENKE_PRO_TAG, f: () => schenken(reden) });
  if (S.kuerbis === "entdeckt") o.push({ t: "Auf den Riesenkürbis ansprechen", f: kuerbisgespraech });
  o.push({ t: S.gesprochen ? "Einen geordneten Tag noch" : "Später" });
  dialog({ titel: "Frau Kowalke, 1. Vorsitzende", bild: druckmittel(S) ? "ertappt" : S.bez >= W.BEZIEHUNG_AUGE_ZU ? "milde" : "streng", text: rede(S.gesprochen ? TEXTE.schonGesprochen[S.tag % 3] : g.sagt), optionen: o });
}
function kuerbisgespraech() {
  dialog({ titel: "Frau Kowalke, sehr blass", bild: "ertappt", text: rede(TEXTE.kuerbisFrage), optionen: [
    { t: "Er ist wunderschön. Von mir erfährt es niemand.", h: "Freundschaft", f: () => { S.kuerbis = "freund"; beziehung(W.KUERBIS_FREUNDSCHAFT); herzen(); klang("ernte"); dialog({ titel: "Frau Kowalke", bild: "milde", text: rede(TEXTE.kuerbisFreund), optionen: [{ t: "Dienstag passt mir gut" }] }); } },
    { t: "§ 14 b, Frau Kowalke. Fünf Kilo. Wir verstehen uns?", h: "Druckmittel", f: () => { S.kuerbis = "druck"; beziehung(W.KUERBIS_DRUCK); klang("wut"); dialog({ titel: "Frau Kowalke", bild: "ertappt", text: rede(TEXTE.kuerbisDruck) + `<p>${S.saison ? "Bei einer einzigen Begehung dieser Saison wird ein Verstoß übersehen. Bis dahin: Geschenke" : "Bei der Begehung wird ein Verstoß übersehen. Geschenke"} nimmt sie von Ihnen nicht mehr an.</p>`, optionen: [{ t: "Wir verstehen uns" }] }); } },
    { t: "Ein schöner Sichtschutz. Ich habe nichts gesagt." }] });
}
function luecke() {
  if (S.kuerbis !== "unbekannt") return toast(TEXTE.lueckeBekannt);
  if (!istRuhe()) return dialog({ titel: "Eine lose Latte", bild: "ertappt", text: TEXTE.lueckeWach, optionen: [{ t: "Natürlich. Nichts gesehen." }] });
  S.kuerbis = "entdeckt"; klang("ernte");
  dialog({ titel: "Verstoß gegen § 14 b", bild: "kuerbis", text: TEXTE.lueckeRuhe, optionen: [{ t: "Die Latte leise zurückschieben" }] });
}
function kompost() {
  if (S.kompost) return toast("Der Kompost ruht. Er arbeitet nach Dienstplan, morgen wieder.");
  S.kompost = true; S.portionen += W.KOMPOST_PORTIONEN; klang("saat"); toast(`${W.KOMPOST_PORTIONEN} Portionen Kompost. Die nächsten Aussaaten wachsen einen Tag schneller.`);
}

/* ---------- Nacht und Morgen ---------- */
function naechtlichesWachstum() {
  let gewachsen = 0, durst = 0;
  S.felder.forEach(f => {
    if (f.art && !istReif(f)) { if (f.nass) { f.wuchs++; gewachsen++; } else durst++; }
    if (f.nass && f.vorrat) f.vorrat--; else f.nass = false; // vorrat: genügsame Sorten bleiben länger feucht
  });
  return { gewachsen, durst };
}
function schlafen() {
  if (szeneFaellig()) return szene(schlafen);
  sperre = true; ziel = null; tasten.clear(); klang("nacht"); $("nacht").classList.add("an");
  const { gewachsen, durst } = naechtlichesWachstum();
  S.tag++; S.uhr = W.TAG_BEGINN; S.energie = W.ENERGIE_PRO_TAG; S.hecke += W.HECKE_WUCHS; S.gesprochen = false; S.geschenke = 0; S.kompost = false; S.x = K.LAUBE.tx; S.y = K.LAUBE.ty + 8; S.schritte.schlafen = true; NPC.ruht = false; kam.ruf = null; if (S.saison) S.saison.gesessen = false;
  speichern();
  setTimeout(() => {
    $("nacht").classList.remove("an"); sperre = false; anzeige();
    const reif = S.felder.filter(istReif).length, z = [`Die Hecke misst jetzt ${meter(S.hecke)} m.`];
    if (gewachsen) z.unshift(`${gewachsen} ${gewachsen === 1 ? "Beet ist" : "Beete sind"} über Nacht gewachsen.`);
    if (durst) z.push(`<b>${durst} ${durst === 1 ? "Beet war" : "Beete waren"} nicht gegossen</b> und ${durst === 1 ? "hat" : "haben"} das Wachstum eingestellt.`);
    if (reif) z.push(`<b>${reif} ${reif === 1 ? "Beet ist" : "Beete sind"} erntereif.</b>`);
    dialog({ titel: `Aushang, Tag ${S.tag} von ${W.TAGE}`, text: tagestext("aushaenge") + `<p>${z.join(" ")}</p>`, optionen: [{ t: "Zur Kenntnis genommen" }] });
  }, 750);
}

/* ---------- Begehung ---------- */
function bewerten(s = S) {
  const n = s.felder.filter(bestellt).length;
  const v = [s.hecke > W.REGEL_HECKE_MAX, n < SOLL, s.stoerungen > W.REGEL_STOERUNGEN_MAX, ...s.zusatz.map(id => !pruefe(id, s).ok)], anzahl = v.filter(Boolean).length;
  const nett = s.bez >= W.BEZIEHUNG_AUGE_ZU, druck = druckmittel(s), gedeckt = (nett ? 1 : 0) + (druck ? 1 : 0);
  const ende = !anzahl ? (s.kuerbis === "freund" ? "kuerbispate" : "vorbildlich") : s.saison && nett && anzahl === 1 ? "geduldet" : anzahl <= gedeckt ? (druck ? "patt" : "geduldet") : "abmahnung";
  return { v, n, anzahl, ende };
}
function muster() { // wie der Garten angelegt ist, Schlüssel in TEXTE.begehung.eindruck
  const a = S.felder.map(f => f.art), n = a.filter(Boolean).length, arten = [...new Set(a.filter(Boolean))];
  if (n < 6) return "leer";
  const zeilen = Array.from({ length: K.ZE }, (_, z) => a.slice(z * K.SP, z * K.SP + K.SP));
  const spalten = Array.from({ length: K.SP }, (_, x) => zeilen.map(z => z[x]));
  const sortenrein = l => { const b = l.filter(r => r.some(Boolean)); return b.length > 1 && b.every(r => r.filter(Boolean).length >= 4 && new Set(r.filter(Boolean)).size === 1); };
  if (arten.length > 1 && (sortenrein(zeilen) || sortenrein(spalten))) return "reihen";
  if (n >= 8 && zeilen.every(z => z.every((x, i) => x === z[K.SP - 1 - i]))) return "spiegel";
  if (arten.length === 1) return "mono";
  return arten.length === 3 && GRUNDSORTEN.every(s => arten.includes(s)) ? "bunt" : "normal"; // „bunt“ nennt die drei Grundsorten beim Namen
}
function eindruck() {
  const k = muster(); return fuelle(kommentar("eindruck." + k), { sorte: SORTE[S.felder.find(f => f.art)?.art]?.mehrzahl });
}
function begehung() {
  S.uhr = Math.max(S.uhr, W.BEGEHUNG_UM); ziel = null; NPC.ruht = false; speichern(); gehoert.clear();
  const r = bewerten(), h = { h: meter(S.hecke), luft: W.REGEL_HECKE_MAX - S.hecke }, f = { n: r.n, soll: SOLL }, heute = S.felder.filter(q => q.saatTag === W.TAGE && q.art).length;
  const texte = [
    fuelle(kommentar("hecke." + (r.v[0] ? "schlecht" : S.hecke <= 95 ? "kahl" : S.hecke >= W.REGEL_HECKE_MAX - 6 ? "knapp" : "gut")), h),
    fuelle(kommentar("beet." + (r.v[1] ? "schlecht" : heute > r.n / 2 ? "frisch" : r.n >= SOLL * 1.5 ? "viel" : "gut")), f),
    fuelle(kommentar("ruhe." + (r.v[2] ? "schlecht" : S.stoerungen ? "einmal" : "gut")), { n: S.stoerungen }),
    ...S.zusatz.map(id => { const p = pruefe(id), z = TEXTE.zusatz[id]; return fuelle(!p.ok ? z.schlecht : p.list && z.list ? z.list : z.gut, { ...werte(id), n: p.n, h: meter(S.hecke) }); })];
  const namen = ["Regel 1: Höhe der Hecke", "Regel 2: Bepflanzung", "Regel 3: Mittagsruhe", ...S.zusatz.map(id => "Nachtrag: " + TEXTE.zusatz[id].name)];
  const schritt = i => {
    if (i < namen.length) { klang(r.v[i] ? "wut" : "stempel"); return dialog({ titel: namen[i], bild: r.v[i] ? "empoert" : "milde", text: `<div class="stempel ${r.v[i] ? "Abmahnung" : ""}">${r.v[i] ? "Verstoß" : "Erfüllt"}</div>` + rede(texte[i]), optionen: [{ t: "Weiter", f: () => schritt(i + 1) }] }); }
    if (i === namen.length) return dialog({ titel: "Gesamteindruck", bild: "streng", text: rede(eindruck()) + gestaltungsurteil(), optionen: [{ t: "Weiter", f: () => schritt(i + 1) }] });
    if (bewerten().ende === "abmahnung" && S.kuerbis === "entdeckt") return dialog({ titel: "Anhörung", bild: "streng", text: rede(kommentar("kuerbisFrage")), optionen: [
      { t: "Da wäre noch die Sache mit dem Riesenkürbis.", f: () => { S.kuerbis = "druck"; dialog({ titel: "Anhörung", bild: "ertappt", text: rede(kommentar("kuerbisSpaet")), optionen: [{ t: "Zum Bescheid", f: beenden }] }); } },
      { t: "Nein. Ich stehe zu meinem Garten.", f: () => dialog({ titel: "Anhörung", bild: "streng", text: rede(kommentar("schweigen")), optionen: [{ t: "Zum Bescheid", f: beenden }] }) }] });
    beenden();
  };
  dialog({ titel: "Die Begehung", bild: "streng", text: rede(kommentar("auftakt")), optionen: [{ t: "Bitte sehr", f: () => schritt(0) }] });
}
function beenden() { S.ende = bewerten().ende; S.phase = "ende"; S.saison ? saisonAbheften() : abheften(); bescheid(); klang("stempel"); }
function bescheid() {
  if (S.saison) return saisonBescheid();
  aktiv = false; const e = TEXTE.enden[S.ende], r = bewerten(), namen = ["Höhe der Hecke", "Bepflanzung", "Mittagsruhe", ...S.zusatz.map(id => TEXTE.zusatz[id].name)], geduldet = S.ende === "geduldet" || S.ende === "patt";
  dialog({ titel: e.titel, bild: e.stimmung, text: `<div class="stempel ${e.stempel}">${e.stempel}</div><p>${e.text}</p>
    <div class="pruefung">${namen.map((n, i) => `<span>${n}</span><span class="${r.v[i] ? "nein2" : "ja"}">${r.v[i] ? geduldet ? "übersehen" : "Verstoß" : "erfüllt"}</span>`).join("")}
    <span>Ernten insgesamt</span><span>${S.statistik.ernte}</span><span>Vereinskasse, Endstand</span><span>${S.geld} €</span><span>Verhältnis zu Frau Kowalke</span><span>${bezWort(S.bez)}</span></div>`,
    optionen: [{ t: "Neue Woche beginnen", h: W.ZUSATZ_PRO_WOCHE ? "mit neuen Nachträgen" : "", f: neuePartie }, { t: "Aktenordner ansehen", f: () => aktenordner(bescheid) }, startOption()] });
}

/* ---------- Saison: Stand und Moduswechsel ---------- */
/* S.saison gibt es nur in der Saison. phase dort: spiel, ende (Bescheid), uebergang (Wochenwechsel), pause, verloren */
const merkeModus = m => { try { localStorage.setItem("parzelle17.modus", m); } catch (e) { /* ohne Speicher spielbar */ } };
const grenzeBeziehung = () => A.BEZIEHUNG_HOECHSTENS[S.saison.woche - 1];
function setzeSorten() { sorten = GRUNDSORTEN.concat(S.saison ? S.saison.frei.filter(x => SORTE[x]) : []); sorten.forEach(s => S.lager[s] = S.lager[s] || 0); }
function neueSaison() {
  startZu();
  const neuling = !akte.wochen.length && !akte.saison.wochen.length; aktiv = false;
  S = { ...neuerStand(), saison: { nr: akte.saison.begonnen + 1, woche: 1, abmahnungen: 0, frei: [], gewaehlt: 0, szenen: {}, fonds: 0, druckVerbraucht: false,
    rasen: {}, dekoLager: {}, gezeigt: [], gesessen: false, genutzt: [], montage: [], nachtraege: [], chronik: [] }, texte: ERSTE_TEXTE() };
  setzeSorten(); NPC.y = 300; kam.ruf = null; anzeige();
  dialog({ titel: "Übergabebescheid für eine Saison", bild: "streng", text: SAISONTEXTE.start, optionen: [
    { t: "Ich nehme die Parzelle für acht Wochen an", h: "jederzeit unterbrechbar", f: () => { // erst jetzt wird eine frühere Saison überschrieben
      merkeModus("saison"); akte.saison.begonnen++; S.texte = zieheSaisontexte(); akteSpeichern(); aktiv = true; speichern(); if (neuling) { aktiv = false; anleitung(); } } },
    { t: "Zurück zur Auswahl", f: zeigeStart }] });
}
function oeffneWoche(s) {
  startZu(); S = s; aktiv = false; merkeModus("woche"); setzeSorten(); NPC.y = 300; kam.ruf = null; anzeige();
  if (S.phase === "ende") return bescheid();
  weiter();
}
function oeffneSaison(s) {
  startZu(); S = s; aktiv = false; merkeModus("saison"); setzeSorten(); NPC.y = 300; kam.ruf = null; if (S.phase === "ende") saisonAbheften(); anzeige();
  if (S.phase === "ende") return saisonBescheid();
  if (S.phase === "uebergang") return wochenwechsel();
  if (S.phase === "verloren") return verloren();
  if (S.phase === "pause") { if (S.saison.woche >= A.SPIELBAR) return saisonpause(); naechsteWoche(); return wochenwechsel(); } // Fortsetzung ist inzwischen da
  weiter();
}
function weiter() { aktiv = true; anzeige(); toast("Willkommen zurück. Ihre Akte lag noch auf dem Tisch."); }
const neubeginn = (t, text, zurueck, f) => ({ t, f: () => dialog({ titel: "Antrag auf Neubeginn", text: `<p>${text} Der Aktenordner bleibt erhalten.</p>`, optionen: [{ t: "Nein, alles so lassen", f: zurueck }, { t: "Ja, neu beginnen", f }] }) });
const neueWocheOption = zurueck => neubeginn("Woche neu beginnen", "Der bisherige Garten wird dabei restlos vergessen. Frau Kowalke wird so tun, als wüsste sie von nichts.", zurueck, neuePartie);
const neueSaisonOption = zurueck => neubeginn("Saison neu beginnen", "Garten, Kasse, Beziehung und Abmahnungen dieser Saison werden restlos vergessen. Frau Kowalke wird sich Mühe geben.", zurueck, neueSaison);

/* ---------- Startbildschirm ---------- */
/* Liegt über dem eigenen Garten. Woche und Saison haben getrennte Spielstände, jede Karte zeigt ihren. */
let startAn = false;
const startOption = () => ({ t: "Zum Startbildschirm", h: "der Spielstand bleibt", f: zeigeStart });
function wochenKarte() {
  const s = laden(), k = { id: "woche", titel: "Eine Woche", text: `${W.TAGE} Tage bis zur Begehung, dann ein Bescheid. Dauert etwa 10 Minuten.`, bild: c => ["radieschen", "salat", "tomate"].forEach((a, i) => Zeichne.pflanze(c, a, 1, 34 + i * 52, 72)) };
  if (!s) return { ...k, wahl: [{ t: "Woche beginnen", f: neuePartie }] };
  if (s.phase === "ende") return { ...k, stand: `Zuletzt: ${TEXTE.enden[s.ende].titel}`, wahl: [{ t: "Neue Woche beginnen", f: neuePartie }, { t: "Letzter Bescheid", f: () => oeffneWoche(s) }] };
  return { ...k, stand: `Tag ${s.tag} von ${W.TAGE}, ${uhrzeit(s.uhr)} Uhr`, wahl: [{ t: "Weitergärtnern", f: () => oeffneWoche(s) }, neueWocheOption(zeigeStart)] };
}
function saisonKarte() {
  const s = laden(SPEICHER_SAISON), k = { id: "saison", titel: "Eine Saison", text: `${A.WOCHEN} Wochen, in denen Garten, Geld und Ruf bleiben.${A.SPIELBAR < A.WOCHEN ? ` Bisher spielbar: Woche 1 bis ${A.SPIELBAR}.` : ""}`, bild: c => { Zeichne.deko(c, "bank", 58, 70); Zeichne.deko(c, "topf", 116, 70); } };
  if (!s || s.phase === "verloren") return { ...k, stand: s && "Die letzte Parzelle ist weg", wahl: [{ t: "Saison beginnen", f: neueSaison }] };
  const w = s.saison.woche, stand = { spiel: `Woche ${w}, Tag ${s.tag} von ${W.TAGE}, ${uhrzeit(s.uhr)} Uhr`, ende: `Woche ${w}: Der Bescheid liegt vor`, uebergang: `Woche ${w} beginnt`, pause: w < A.SPIELBAR ? `Woche ${w + 1} wartet` : `Woche ${w} ist geschafft` }[s.phase];
  return { ...k, stand, wahl: [{ t: s.phase === "pause" && w >= A.SPIELBAR ? "Zwischenbescheid ansehen" : "Saison fortsetzen", f: () => oeffneSaison(s) }, neueSaisonOption(zeigeStart)] };
}
function zeigeStart() {
  if (aktiv) speichern(); aktiv = false; let modus; try { modus = localStorage.getItem("parzelle17.modus"); } catch (e) { /* ohne Speicher spielbar */ }
  const saison = laden(SPEICHER_SAISON); S = modus === "saison" && saison || laden() || saison || neuerStand(); setzeSorten(); NPC.y = 300; kam.ruf = null; ziel = null; tasten.clear(); $("toasts").textContent = ""; anzeige();
  const karten = [wochenKarte(), saisonKarte()], akten = { t: "Aktenordner", f: () => aktenordner(zeigeStart) };
  offen = [...karten.map(k => k.wahl[0]), ...karten.map(k => k.wahl[1]).filter(Boolean), akten]; offenSeit = performance.now(); // Tasten 1 und 2 wählen den Modus
  const knopf = (o, klasse) => { const b = document.createElement("button"); b.type = "button"; b.className = klasse; b.textContent = o.t; b.onclick = () => waehle(offen.indexOf(o)); return b; };
  $("startwahl").replaceChildren(...karten.map(k => {
    const d = document.createElement("article"), c = document.createElement("canvas"), h = document.createElement("h3"), p = document.createElement("p"), n = document.createElement("p"); d.id = "start" + k.id;
    c.width = 340; c.height = 170; c.setAttribute("aria-hidden", "true"); const x = c.getContext("2d"); x.scale(2, 2); k.bild(x); h.textContent = k.titel; p.textContent = k.text; n.className = "stand"; n.textContent = k.stand || "";
    d.append(c, h, p, ...(k.stand ? [n] : []), knopf(k.wahl[0], "haupt"), ...(k.wahl[1] ? [knopf(k.wahl[1], "neben")] : [])); return d;
  }));
  $("startfuss").replaceChildren(knopf(akten, ""), $("app")); // „Installieren“ und „Neue Fassung“ gehören auch hierher
  $("dialog").hidden = true; $("start").hidden = false; $("start").scrollTop = 0; $("start").inert = false; startAn = true; document.body.classList.add("start"); groesse();
  if (!TOUCH.matches) $("start" + (modus === "saison" ? "saison" : "woche")).querySelector(".haupt").focus({ preventScroll: true });
}
function startZu() {
  if (!startAn) return; startAn = false; $("start").hidden = true; document.body.classList.remove("start"); document.querySelector(".knoepfe").prepend($("app")); groesse();
}

/* ---------- Saison: Nachträge und Texte der Woche ---------- */
function zieheNachtrag() { // einer kommt dazu, bei mehr als NACHTRAEGE_MAX läuft der älteste aus
  const q = S.saison, l = zusatzIds.filter(id => !S.zusatz.includes(id)).map(id => [id, (q.nachtraege.includes(id) ? 1000 : 0) + (akte.gesehen[id] || 0) + Math.random() * .9]).sort((a, b) => a[1] - b[1]);
  if (l.length) { const id = l[0][0]; S.zusatz.push(id); q.nachtraege.push(id); akte.gesehen[id] = (akte.gesehen[id] || 0) + 1; }
  return S.zusatz.length > A.NACHTRAEGE_MAX ? S.zusatz.shift() : null;
}
function zieheSaisontexte() { // wie zieheTexte, aber ohne Wiederholung innerhalb der Saison und mit festen Plätzen für die Geschichte
  const q = S.saison, feste = Object.values(SAISONTEXTE.festeGespraeche).flat(), fest = SAISONTEXTE.festeGespraeche[q.woche] || [], mitte = Math.max(1, W.TAGE - 2);
  const zieh = (art, teil, n, ohne = []) => VORRAT[art][teil].map((_, i) => i).filter(i => !ohne.includes(i))
    .map(i => { const k = `${art}.${teil}.${i}`; return [i, (q.genutzt.includes(k) ? 1000 : 0) + (akte.texte[k] || 0) + Math.random() * .9]; }).sort((a, b) => a[1] - b[1]).slice(0, n).map(x => x[0]);
  const t = { gespraeche: { erste: [0], mitte: fest.concat(zieh("gespraeche", "mitte", mitte - fest.length, feste)), letzte: zieh("gespraeche", "letzte", 1) }, aushaenge: { mitte: zieh("aushaenge", "mitte", mitte), letzte: zieh("aushaenge", "letzte", 1) } };
  Object.entries(t).forEach(([art, o]) => Object.entries(o).forEach(([teil, l]) => l.forEach(i => q.genutzt.push(`${art}.${teil}.${i}`))));
  merkeTexte(t); return t;
}
function zieheMontag() { // Gespräch am ersten Tag, passend zum letzten Bescheid
  const q = S.saison, e = q.chronik[q.chronik.length - 1].ende, art = e === "abmahnung" ? e : e === "geduldet" || e === "patt" ? "geduldet" : "gut";
  const i = Math.max(0, SAISONTEXTE.montag[art].findIndex((_, i) => !q.montage.includes(art + i))); q.montage.push(art + i); return [art, i];
}

/* ---------- Saison: Bescheid, Freischaltung, Wochenwechsel ---------- */
function saisonAbheften() {
  if (S.abgeheftet) return; const q = S.saison, r = bewerten(); merkeGehoertes(); S.abgeheftet = true;
  if (S.ende === "patt") q.druckVerbraucht = true;
  if (S.ende === "geduldet" || (S.ende === "patt" && r.anzahl > 1)) S.bez = Math.max(0, S.bez - A.DULDUNG_KOSTET);
  if (S.ende === "abmahnung") q.abmahnungen++;
  const woche = { nr: q.nr, woche: q.woche, ende: S.ende, regeln: S.zusatz.map((id, i) => [id, !r.v[3 + i]]), verstoesse: r.anzahl, ernte: S.statistik.ernte, geld: S.geld, bez: S.bez };
  q.chronik.push(woche); akte.saison.wochen.push(woche); akte.saison.begonnen = Math.max(akte.saison.begonnen, q.nr); akteSpeichern(); speichern(true);
}
function saisonBescheid() {
  aktiv = false; const q = S.saison, T = SAISONTEXTE, e = TEXTE.enden[S.ende], r = bewerten(), ab = S.ende === "abmahnung", liste = T.bescheide[S.ende], geduldet = S.ende === "geduldet" || S.ende === "patt";
  const nr = ab ? q.abmahnungen - 1 : q.chronik.filter(x => x.ende === S.ende).length - 1, namen = ["Höhe der Hecke", "Bepflanzung", "Mittagsruhe", ...S.zusatz.map(id => TEXTE.zusatz[id].name)], weg = q.abmahnungen >= A.ABMAHNUNGEN_MAX;
  dialog({ titel: `Woche ${q.woche}: ${ab ? T.abmahnungTitel[nr] || e.titel : e.titel}`, bild: e.stimmung, text: `<div class="stempel ${e.stempel}">${e.stempel}</div><p>${liste[nr % liste.length]}${S.ende === "geduldet" ? " " + T.duldung : ""}</p>
    <div class="pruefung">${namen.map((n, i) => `<span>${n}</span><span class="${r.v[i] ? "nein2" : "ja"}">${r.v[i] ? geduldet ? "übersehen" : "Verstoß" : "erfüllt"}</span>`).join("")}
    <span>Ernten diese Woche</span><span>${S.statistik.ernte}</span><span>Kasse</span><span>${S.geld} €</span><span>Verhältnis zu Frau Kowalke</span><span>${bezWort(S.bez)}</span><span>Abmahnungen</span><span>${q.abmahnungen} von ${A.ABMAHNUNGEN_MAX}</span></div>
    ${!weg && T.ausblick[q.woche] ? `<p class="ausblick">${T.ausblick[q.woche]}</p>` : ""}`,
    optionen: [{ t: weg ? "Den Schlüssel abgeben" : ab ? "Abmahnung aufhängen" : "Vergünstigung auswählen", f: nachBescheid }, { t: "Aktenordner ansehen", f: () => aktenordner(saisonBescheid) }] });
}
function nachBescheid() {
  const q = S.saison, wahlen = A.FREISCHALTUNGEN[q.woche - 1];
  if (q.abmahnungen >= A.ABMAHNUNGEN_MAX) { S.phase = "verloren"; speichern(true); return verloren(); }
  if (S.ende !== "abmahnung" && wahlen && q.gewaehlt !== q.woche) return freischaltung(wahlen);
  if (q.woche >= A.SPIELBAR) { S.phase = "pause"; speichern(true); return saisonpause(); }
  naechsteWoche(); wochenwechsel();
}
const beschreibung = x => SORTE[x] ? `Sorte: ${SORTE[x].tage} Tage, kostet ${SORTE[x].saat} €, bringt ${SORTE[x].verkauf} €. ${SORTE[x].info}.` : `Dekoration: ${DEKO[x].preis} €. ${DEKO[x].info}.`;
function freischaltung(wahlen) {
  const T = SAISONTEXTE.freischaltung, name = x => (SORTE[x] || DEKO[x]).name;
  dialog({ titel: T.titel, text: T.text + `<div class="wahl">${wahlen.map((x, i) => `<div><span class="bildplatz" data-i="${i}"></span><b>${name(x)}</b><p>${T[x]}</p><p class="werte">${beschreibung(x)}</p></div>`).join("")}</div>`,
    optionen: wahlen.map(x => ({ t: `${name(x)} beantragen`, h: SORTE[x] ? "neue Gemüsesorte" : "neue Dekoration", f: () => { S.saison.frei.push(x); S.saison.gewaehlt = S.saison.woche; setzeSorten(); klang("stempel"); nachBescheid(); } })) });
  wahlen.forEach((x, i) => { const b = document.createElement("canvas"); b.width = 240; b.height = 200; const c = b.getContext("2d"); c.scale(2.4, 2.4); SORTE[x] ? Zeichne.pflanze(c, x, 1, 50, 72) : Zeichne.deko(c, x, 50, 70); document.querySelector(`.bildplatz[data-i="${i}"]`).append(b); });
}
function naechsteWoche() {
  const q = S.saison; q.woche++; const { gewachsen } = naechtlichesWachstum(), zwerg = dekoStehend().find(d => d[0] === "zwerg");
  let verwildert = 0, geschuetzt = 0;
  S.felder.forEach((f, i) => {
    f.geerntet = false; delete f.saatTag; f.alt = !!f.art;
    if (f.b !== "erde" || f.art || f.deko) return; const [x, y] = mitte(i);
    if (zwerg && Math.abs(x - zwerg[1]) < 85 && Math.abs(y - zwerg[2]) < 85) geschuetzt++; else if (Math.random() < A.UNKRAUT) { f.b = "wild"; f.duenger = f.bodengut = false; verwildert++; }
  });
  S.hecke = Math.max(S.hecke + W.HECKE_WUCHS, A.HECKE_MONTAG_MIN); S.bez = Math.max(0, S.bez + A.BEZIEHUNG_WOCHENWECHSEL);
  const beihilfe = S.geld < A.GELD_MONTAG_MIN; if (beihilfe) S.geld = A.GELD_MONTAG_MIN;
  Object.assign(S, { phase: "uebergang", tag: 1, uhr: W.TAG_BEGINN, energie: W.ENERGIE_PRO_TAG, stoerungen: 0, gesprochen: false, geschenke: 0, kompost: false, zaehler: { rot: 0, giessen: 0 }, statistik: { ernte: 0, geschenke: 0, einnahmen: 0 }, abgeheftet: false, x: K.LAUBE.tx, y: K.LAUBE.ty + 8 });
  delete S.ende; q.gesessen = false; NPC.y = 300; NPC.ruht = false; kam.ruf = null; vorgewarnt = 0;
  const ausgelaufen = zieheNachtrag(); S.texte = zieheSaisontexte(); S.montag = zieheMontag();
  q.uebergang = { gewachsen, verwildert, geschuetzt, bestand: S.felder.filter(f => f.alt).length, beihilfe, ausgelaufen }; akteSpeichern(); speichern(true);
}
function wochenwechsel() {
  aktiv = false; anzeige(); const q = S.saison, u = q.uebergang, T = SAISONTEXTE.uebergang, z = [];
  if (u.ausgelaufen) z.push(fuelle(SAISONTEXTE.ausgelaufen, { name: TEXTE.zusatz[u.ausgelaufen].name }));
  if (q.woche === A.DEKO_AB_WOCHE) z.push(T.deko, T.dose);
  if (u.bestand) z.push(fuelle(T.bestand, { n: u.bestand }));
  if (u.verwildert > 1) z.push(fuelle(T.unkraut, { n: u.verwildert }));
  if (u.geschuetzt) z.push(T.zwerg);
  if (u.beihilfe) z.push(fuelle(T.beihilfe, { n: A.GELD_MONTAG_MIN }));
  const neu = q.gewaehlt === q.woche - 1 && q.frei[q.frei.length - 1];
  dialog({ titel: `Woche ${q.woche} von ${A.WOCHEN}`, bild: "streng", text: `<p>${SAISONTEXTE.wochenwechsel[q.woche] || ""}</p>${nachtrag(S)}${neu ? `<p><b>Neu bewilligt: ${(SORTE[neu] || DEKO[neu]).name}.</b> ${beschreibung(neu)}</p>` : ""}<ul class="lage">${z.map(t => `<li>${t}</li>`).join("")}</ul>`,
    optionen: [{ t: `Woche ${q.woche} beginnen`, f: () => { S.phase = "spiel"; aktiv = true; } }] });
}
const rueckblick = () => `<div class="pruefung">${S.saison.chronik.map(x => `<span>Woche ${x.woche}: ${TEXTE.enden[x.ende].titel}</span><span>${x.ernte === 1 ? "1 Ernte" : `${x.ernte} Ernten`}, ${x.geld} €</span>`).join("")}</div>`;
function saisonpause() {
  aktiv = false; anzeige(); const q = S.saison, T = SAISONTEXTE.pause, fragen = T.fragen.map((f, i) => i === 1 && q.fonds >= A.TISCHFONDS ? T.tischBleibt : f);
  dialog({ titel: T.titel, bild: S.bez >= A.SZENE_WARM ? "milde" : "streng", text: fuelle(T.text, { w: q.woche, von: q.woche + 1, wochen: A.WOCHEN }) + `<p><b>${T.offen}</b></p><ul>${fragen.map(f => `<li>${f}</li>`).join("")}</ul>` + rueckblick(),
    optionen: [{ t: "Aktenordner ansehen", f: () => aktenordner(saisonpause) }, neueSaisonOption(saisonpause), startOption()] });
}
function verloren() {
  aktiv = false; anzeige(); dialog({ titel: SAISONTEXTE.verloren.titel, bild: "streng", text: SAISONTEXTE.verloren.text + rueckblick(), optionen: [{ t: "Eine neue Saison beginnen", f: neueSaison }, { t: "Aktenordner ansehen", f: () => aktenordner(verloren) }, startOption()] });
}

/* ---------- Saison: Szene der Woche ---------- */
const szeneFaellig = () => !!S.saison && S.tag === A.SZENE_TAG && !S.saison.szenen[S.saison.woche] && !!SAISONTEXTE.szenen[S.saison.woche];
function lage() { // Stichworte für wenn-Bedingungen in saisontexte.js
  const q = S.saison; return new Set([S.bez >= A.SZENE_WARM ? "warm" : "kalt", S.kuerbis, ...(q.fonds ? ["gespendet"] : []), ...(q.fonds >= A.TISCHFONDS ? ["tischGerettet"] : []), ...(q.abmahnungen ? ["abgemahnt"] : []), ...Object.values(q.szenen), ...dekoStehend().map(d => d[0])]);
}
const passt = (wenn, l) => !wenn || wenn.split(" ").every(w => w[0] === "!" ? !l.has(w.slice(1)) : l.has(w));
function szene(danach) {
  const q = S.saison, Z = SAISONTEXTE.szenen[q.woche], l = lage(), text = s => fuelle(s, { ziel: A.TISCHFONDS });
  S.uhr = Math.max(S.uhr, A.SZENE_UHR); kam.ruf = null;
  const blaettern = (seiten, i, ende) => i < seiten.length ? dialog({ titel: Z.titel, bild: seiten[i].bild, text: text(seiten[i].text), optionen: i === seiten.length - 1 && ende.optionen || [{ t: "Weiter", f: () => blaettern(seiten, i + 1, ende) }] }) : ende.f();
  const antworte = a => {
    q.szenen[q.woche] = a.merke; if (a.kuerbis) S.kuerbis = a.kuerbis; if (a.merke === "versoehnt") q.druckVerbraucht = true; // Entschuldigung angenommen, Druckmittel zurückgegeben
    beziehung(a.p); if (a.p > 0) herzen(); klang("reden");
    dialog({ titel: Z.titel, bild: a.p > 4 ? "milde" : "empoert", text: rede(a.a), optionen: [{ t: "Weiter", f: () => blaettern(Z.nach.filter(s => passt(s.wenn, lage())), 0, { f: danach }) }] });
  };
  klang("reden"); blaettern(Z.seiten.filter(s => passt(s.wenn, l)), 0, { optionen: Z.antworten.filter(a => passt(a.wenn, l)).map(a => ({ t: a.t, f: () => antworte(a) })) });
}

/* ---------- Saison: Spendendose und Dekoration ---------- */
function spenden() {
  const q = S.saison, T = SAISONTEXTE.spende, spende = n => () => {
    const vorher = q.fonds; S.geld -= n; q.fonds += n; klang("geld"); toast(fuelle(T.danke, { n }));
    if (vorher < A.TISCHFONDS && q.fonds >= A.TISCHFONDS) { beziehung(A.TISCHFONDS_DANK); herzen(); toast(T.dank); } S.geld ? spenden() : laube();
  };
  const max = W.ZUSATZ.kasse?.max ?? Infinity, rest = S.geld - max, betraege = A.SPENDEN.filter(n => n <= S.geld); if (rest > 0 && !betraege.includes(rest)) betraege.push(rest); if (!betraege.length) betraege.push(S.geld);
  dialog({ titel: "Die Spendendose", text: (q.fonds >= A.TISCHFONDS ? T.fertig : q.szenen[2] ? fuelle(T.tisch, { ziel: A.TISCHFONDS }) : T.vorher) + `<p>In der Dose: <b>${q.fonds} €</b>. In Ihrer Kasse: <b>${S.geld} €</b>.</p>`,
    optionen: [...betraege.map(n => ({ t: `${n} € einwerfen`, h: n === rest ? `danach bleiben ${max} €` : "", f: spende(n) })), { t: "Zurück", f: laube }] });
}
const dekoArten = () => S.saison && S.saison.woche >= A.DEKO_AB_WOCHE ? ["topf", ...S.saison.frei.filter(x => DEKO[x])] : [];
/* Alles Aufgestellte als [Art, x, y] */
const dekoStehend = () => !S.saison ? [] : S.felder.map((f, i) => f.deko && [f.deko, ...mitte(i)]).concat(Object.entries(S.saison.rasen).map(([i, d]) => [d, ...K.RASEN[i]])).filter(Boolean);
const steht = art => dekoStehend().some(d => d[0] === art);
const dekoStand = d => { const da = S.saison.dekoLager[d] || 0, n = dekoStehend().filter(x => x[0] === d).length; return da ? `${da} im Schuppen` : n >= DEKO[d].max ? "steht im Garten" : `${DEKO[d].preis} €${n ? `, ${n} aufgestellt` : ""}`; };
function dekoVorhaben(z) {
  const q = S.saison, f = z.typ === "feld" ? S.felder[z.i] : null, da = f ? f.deko : q.rasen[z.i], [x, y] = f ? mitte(z.i) : K.RASEN[z.i];
  const v = (t, tu) => ({ ok: true, frei: true, einzeln: true, t, f: tu }), nein = t => ({ ok: false, t });
  if (S.werkzeug !== "deko") { // betrachten oder benutzen
    if (da !== "bank" || q.gesessen) return v(`${DEKO[da].name} betrachten`, () => toast(SAISONTEXTE.deko[da].ansehen));
    return v(`Auf die Bank setzen (eine Stunde, ${DEKO.bank.energie} Energie zurück)`, () => { q.gesessen = true; S.uhr = Math.min(S.uhr + W.KAFFEE_MINUTEN, tagesende()); S.energie = Math.min(W.ENERGIE_PRO_TAG, S.energie + DEKO.bank.energie); toast(SAISONTEXTE.bankPause); });
  }
  if (da) return v(`${DEKO[da].name} wieder einpacken`, () => { if (f) delete f.deko; else delete q.rasen[z.i]; q.dekoLager[da] = (q.dekoLager[da] || 0) + 1; klang("saat"); });
  if (f?.art) return nein("Hier wächst schon etwas. Dekoration braucht freie Erde oder Rasen");
  if (f && f.b !== "erde") return nein("Erst das Unkraut hacken (Taste 1)");
  const d = dekoArten().includes(S.dekoArt) ? S.dekoArt : "topf", D = DEKO[d], lager = q.dekoLager[d] || 0;
  if (!lager && dekoStehend().filter(s => s[0] === d).length >= D.max) return nein(D.max > 1 ? `Mehr als ${D.max} Blumentöpfe wären eine Gärtnerei` : `${D.name}: zulässig ist ein Stück je Parzelle`);
  if (!lager && S.geld < D.preis) return nein(`${D.name} kostet ${D.preis} €. In der Kasse: ${S.geld} €`);
  return v(`${D.name} aufstellen (${lager ? "aus dem Schuppen" : D.preis + " €"})`, () => {
    if (lager) q.dekoLager[d]--; else { S.geld -= D.preis; fliege(`-${D.preis} €`, x, y - 16); }
    if (f) f.deko = d; else q.rasen[z.i] = d; klang("saat");
    if (!q.gezeigt.includes(d)) { q.gezeigt.push(d); const t = SAISONTEXTE.deko[d].zuruf; if (istRuhe()) toast(`Zettel am Zaun: „${t}“`); else { rufe(t); kam.rufZeit = 7; } }
  });
}
function gestaltungsurteil() { // Gestaltung bringt bei der Begehung Wohlwollen, je Woche einmal
  if (!S.saison) return ""; const q = S.saison, T = SAISONTEXTE.gestaltung, da = dekoStehend(), arten = new Set(da.map(d => d[0])).size, topf = da.filter(d => d[0] === "topf");
  const reihe = topf.some(([, x, y]) => [[60, 0], [0, 60]].some(([a, b]) => [1, 2].every(k => topf.some(t => t[1] === x + a * k && t[2] === y + b * k)))), ordnung = ["reihen", "spiegel"].includes(muster());
  const punkte = Math.min(arten, A.GESTALTUNG_ARTEN_MAX) + reihe + ordnung;
  if (q.gestaltet !== q.woche) { q.gestaltet = q.woche; const vorher = S.bez; S.bez = Math.max(vorher, Math.min(grenzeBeziehung(), vorher + punkte * A.GESTALTUNG_PUNKT)); if (S.bez > vorher) herzen(); }
  if (!punkte && q.woche < A.DEKO_AB_WOCHE) return "";
  return (arten || q.woche >= A.DEKO_AB_WOCHE ? rede(`${reihe ? T.reihe + " " : ""}${!arten ? T.keine : reihe ? "" : arten > 1 ? T.viel : T.etwas}`.trim()) : "") + (punkte ? `<p>Gestaltung: <b>${punkte} ${punkte === 1 ? "Punkt" : "Punkte"}</b>. Das Wohlwollen steigt.</p>` : "");
}

/* ---------- Werkzeuge und Ziele ---------- */
const mitte = i => [K.GX + (i % K.SP + .5) * K.T, K.GY + ((i / K.SP | 0) + .5) * K.T];
function feldBei(x, y) { const a = Math.floor((x - K.GX) / K.T), b = Math.floor((y - K.GY) / K.T); return a >= 0 && b >= 0 && a < K.SP && b < K.ZE ? b * K.SP + a : -1; }
function rasenBei(x, y) { // Rasenplatz, sofern dort etwas steht oder Dekoration in der Hand ist
  if (!S.saison) return -1; const i = K.RASEN.findIndex(([a, b]) => Math.abs(x - a) < 27 && Math.abs(y - b) < 25);
  return i >= 0 && (S.saison.rasen[i] || S.werkzeug === "deko") ? i : -1;
}
function zielHier() { // was liegt vor den Füßen?
  const i = feldBei(S.x, S.y); if (i >= 0) return { typ: "feld", i };
  const r = rasenBei(S.x, S.y); if (r >= 0) return { typ: "rasen", i: r };
  if (S.x > 752) { if (Math.abs(S.y - K.LUECKE_Y) < 38) return { typ: "luecke" }; if (Math.abs(NPC.y - S.y) < 80) return { typ: "kowalke" }; return { typ: "zaun" }; }
  if (Math.hypot(S.x - K.LAUBE.tx, S.y - K.LAUBE.ty) < 62) return { typ: "laube" };
  if (S.x < K.KOMPOST.x + K.KOMPOST.b + 38 && S.y > K.KOMPOST.y - 22 && S.y < K.KOMPOST.y + K.KOMPOST.h + 44) return { typ: "kompost" };
  if (S.y < K.GY) return { typ: "hecke" };
  return null;
}
/* Beschreibt, was E hier täte. ok=false: geht nicht; frei=true: kostet keine Energie */
function vorhaben(z) {
  if (!z) return null; const w = S.werkzeug;
  if (z.typ === "laube") return { ok: true, frei: true, t: "Laube betreten (verkaufen, schlafen)", f: laube };
  if (z.typ === "kompost") return { ok: !S.kompost, frei: true, t: S.kompost ? "Kompost ist für heute verbraucht" : "Kompost holen (kostenlos)", f: kompost };
  if (z.typ === "kowalke") return { ok: true, frei: true, t: istRuhe() ? "Frau Kowalke ruht" : "Mit Frau Kowalke reden", f: reden };
  if (z.typ === "luecke") return { ok: true, frei: true, t: "Durch die lose Latte sehen", f: luecke };
  if (z.typ === "zaun") return { ok: true, frei: true, t: "Zaun betrachten", f: () => toast(TEXTE.zaun[S.zaunblick = ((S.zaunblick ?? -1) + 1) % 3]) };
  if (z.typ === "hecke") { if (w !== "schere") return { ok: false, t: "Für die Hecke braucht es die Heckenschere (Taste 4)" }; if (S.hecke - W.HECKE_SCHNITT < W.HECKE_MINIMUM) return { ok: false, t: TEXTE.hecke_min }; return { ok: true, laut: true, t: `Hecke um ${W.HECKE_SCHNITT} cm schneiden`, f: () => { S.hecke -= W.HECKE_SCHNITT; for (let k = 0; k < 16; k++) teil(S.x + Math.random() * 60 - 30, 70 + Math.random() * 30, "#6b9f43", 60); } }; }
  if (z.typ === "rasen") return dekoVorhaben(z);
  const f = S.felder[z.i], [mx, my] = mitte(z.i), a = f.art && SORTE[f.art];
  if (f.deko || (w === "deko" && !istReif(f))) return dekoVorhaben(z);
  if (istReif(f)) return { ok: true, frei: true, warn: gilt("rot") && S.tag === W.ZUSATZ.rot.tag && ROT.includes(f.art) ? "Achtung, heute nichts Rotes!" : "", t: `${a.mehrzahl} ernten (kostenlos)`, f: () => { const s = f.art; if (gilt("rot") && S.tag === W.ZUSATZ.rot.tag && ROT.includes(s)) { S.zaehler.rot++; toast("Rotes Gemüse am Donnerstag. Das ist ein Verstoß.", true); } S.lager[s]++; S.statistik.ernte++; f.nass = false; f.vorrat = 0; f.geerntet = true;
    f.ernten = (f.ernten || 0) + 1; if (f.ernten < (a.ertraege || 1)) f.wuchs = a.tage - a.nachwuchs; else { delete f.art; f.wuchs = 0; f.ernten = 0; f.duenger = f.bodengut = !!a.bodengut; } klang("ernte"); fliege(`+1 ${menge(s, 1).slice(2)}`, mx, my - 20); for (let k = 0; k < 9; k++) teil(mx, my, wahl(["#ffe27a", "#79b843", "#fff6dd"]), 80); } };
  if (w === "schere") return { ok: false, t: "Die Heckenschere ist für die Hecke. Es steht im Namen." };
  if (f.b === "wild" || f.b === "dornen") return w !== "hacke" ? { ok: false, t: "Erst das Unkraut hacken (Taste 1)" } : { ok: true, laut: true, t: f.b === "dornen" ? "Brombeeren roden (braucht zwei Durchgänge)" : "Feld hacken", f: () => { f.b = f.b === "dornen" ? "wild" : "erde"; S.schritte.hacke = true; for (let k = 0; k < 10; k++) teil(mx, my + 10, k % 2 ? "#8b5a2e" : "#6f9440", 70); } };
  if (f.art && w === "hacke" && S.saison) return { ok: true, frei: true, einzeln: true, t: `${a.mehrzahl} umgraben (${wartet(f, a)})`, f: () => dialog({ titel: "Antrag auf Umgraben", text: `<p>${a.mehrzahl} auf diesem Feld werden dem Kompost zugeführt. Das Saatgut wird nicht erstattet.</p>`, optionen: [{ t: "Doch stehen lassen" }, { t: "Umgraben", f: () => { delete f.art; f.wuchs = 0; f.nass = false; f.vorrat = 0; f.ernten = 0; f.duenger = false; klang("hacke"); } }] }) };
  if (!f.art) {
    if (w === "hacke") return { ok: false, t: "Schon gehackt. Jetzt säen (Taste 3)" };
    if (w === "kanne") return { ok: false, t: "Hier wächst noch nichts. Erst säen (Taste 3)" };
    const s = SORTE[S.sorte]; if (S.geld < s.saat) return { ok: false, t: `${s.name} kosten ${s.saat} €. In der Kasse: ${S.geld} €` };
    return { ok: true, t: `${s.name} säen (${s.saat} €, ${s.tage} Tage${f.bodengut ? ", guter Boden" : S.portionen ? ", mit Kompost" : ""})`, f: () => { S.geld -= s.saat; f.art = S.sorte; f.wuchs = 0; f.saatTag = S.tag; if (S.saison) { f.alt = false; f.geerntet = false; f.ernten = 0; } if (f.bodengut || S.portionen) { if (!f.bodengut) S.portionen--; f.bodengut = false; f.wuchs = Math.min(W.KOMPOST_VORSPRUNG, s.tage - 1); f.duenger = true; } S.schritte.saat = true; fliege(`-${s.saat} €`, mx, my - 16); } };
  }
  if (w === "kanne") return f.nass ? { ok: false, t: `${a.mehrzahl}: ${a.wasser ? "noch feucht" : "heute schon gegossen"}` } : { ok: true, warn: gilt("giessen") && S.uhr >= W.ZUSATZ.giessen.bis ? "Achtung, außerhalb der Wasserzeiten!" : "", t: `${a.mehrzahl} gießen`, f: () => { f.nass = true; f.vorrat = (a.wasser || 1) - 1; if (gilt("giessen") && S.uhr >= W.ZUSATZ.giessen.bis) { S.zaehler.giessen++; toast(S.zaehler.giessen <= W.ZUSATZ.giessen.erlaubt ? "Nachmittags gegossen. Einmal wird es hingenommen." : "Schon wieder nachmittags gegossen. Das ist ein Verstoß.", true); } S.schritte.kanne = true; for (let k = 0; k < 12; k++) teil(mx + Math.random() * 30 - 15, my - 16, "#4f9bd6", 40); } };
  return { ok: false, t: `${a.mehrzahl}: ${wartet(f, a)}` };
}
const wartet = (f, a) => { const rest = a.tage - f.wuchs; return `noch ${rest} ${rest === 1 ? "Tag" : "Tage"}, ${f.nass ? "heute gegossen" : "braucht Wasser (Taste 2)"}`; };
let pause = 0, schwung = 0;
function benutze(z) {
  const v = vorhaben(z); if (!v || pause > 0) return; pause = .26;
  if (!v.ok) { klang("nein"); toast(v.t); return; }
  if (v.frei) { v.f(); anzeige(); speichern(); return; }
  if (S.energie < 1) { klang("nein"); toast("Keine Energie mehr. Schlafen in der Laube hilft."); return; }
  const laerm = v.laut && istRuhe(); S.energie--; schwung = 1; klang(S.werkzeug); v.f(); S.uhr += W.MINUTEN_PRO_AKTION;
  if (laerm) { S.stoerungen++; beziehung(-W.LAERM_ABZUG); NPC.wut = 2.6; klang("wut"); rufe(TEXTE.laerm[(S.stoerungen - 1) % 4], true); toast(S.stoerungen <= W.REGEL_STOERUNGEN_MAX ? "Mittagsruhe gestört. Einmal ist zulässig. Einmal." : `Mittagsruhe zum ${S.stoerungen}. Mal gestört. Das ist ein Verstoß.`, true); }
  if (S.energie === 0) toast("Feierabend: Die Energie ist aufgebraucht. In der Laube steht ein Bett.");
  anzeige(); speichern();
}
function nimm(w) { if (w === "deko") { const l = dekoArten(); if (!l.length) return; if (S.werkzeug === "deko" || !l.includes(S.dekoArt)) S.dekoArt = l[(l.indexOf(S.dekoArt) + 1) % l.length]; }
  if (w === "saat" && S.werkzeug === "saat") S.sorte = sorten[(sorten.indexOf(S.sorte) + 1) % sorten.length]; S.werkzeug = w; anzeige(); }

/* ---------- Bedienung ---------- */
const tasten = new Set(); let ziel = null, benutzeGehalten = false;
const RICHTUNG = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const ziffer = /^(Digit|Numpad)[1-9]$/.test(e.code) ? +e.code.slice(-1) : 0;
  if (offen) {
    const k = [...($("dialog").hidden ? $("start") : $("dopt")).querySelectorAll("button")].filter(b => !b.disabled && !b.hidden), i = k.indexOf(document.activeElement);
    if (RICHTUNG[e.code]) { e.preventDefault(); const d = RICHTUNG[e.code][0] + RICHTUNG[e.code][1]; k[(i + d + k.length) % k.length].focus(); }
    else if (ziffer || ["KeyE", "Enter", "NumpadEnter", "Space"].includes(e.code)) { e.preventDefault(); if (e.repeat || performance.now() - offenSeit < 180) return; ziffer ? waehle(ziffer - 1) : i >= 0 && k[i].click(); }
    else if (e.code === "Tab") { e.preventDefault(); k[(i + (e.shiftKey ? -1 : 1) + k.length) % k.length].focus(); }
    return;
  }
  if (!aktiv || sperre) return;
  if (["Enter", "Space"].includes(e.code) && document.activeElement?.tagName === "BUTTON") return;
  if (RICHTUNG[e.code]) { tasten.add(e.code); ziel = null; e.preventDefault(); }
  else if (["KeyE", "Enter", "Space"].includes(e.code)) { e.preventDefault(); ziel = null; if (!e.repeat) { benutzeGehalten = true; benutze(zielHier()); } }
  else if (ziffer && ziffer <= WERKZEUGE.length) nimm(WERKZEUGE[ziffer - 1][0]);
  else if ((e.code === "KeyR" || e.code === "Escape" || e.code === "KeyP") && !e.repeat) ordnung();
  else if (e.code === "KeyF" && !e.repeat) aktenordner();
});
addEventListener("keyup", e => { tasten.delete(e.code); if (["KeyE", "Enter", "Space"].includes(e.code)) benutzeGehalten = false; });
addEventListener("blur", () => { tasten.clear(); benutzeGehalten = false; });
addEventListener("pagehide", speichern);
document.addEventListener("visibilitychange", () => { if (document.hidden) speichern(); }); // Apps werden auf dem Handy oft ohne pagehide beendet

const karte = $("karte"), ctx = karte.getContext("2d"); let mass = 1, dpr = 1, maus = null;
const punkt = e => { const r = karte.getBoundingClientRect(); return [kamera.x + (e.clientX - r.left) / r.width * kamera.b, (e.clientY - r.top) / r.height * K.H]; };
/* Ausschnitt: Auf schmalen Bildschirmen ist nur ein Teil der Karte zu sehen (b < K.B). Er zeigt Laube, Beet oder Zaun,
   je nachdem, wo die Figur steht oder hinläuft. Wischen und die Knöpfe am Rand verschieben ihn, bis sie wieder läuft. */
const kamera = { x: 0, b: K.B, hand: null };
const blicke = () => { const ende = K.B - kamera.b; return [["Laube", 0], ["Beet", klemme(K.GX + K.SP * K.T / 2 - kamera.b / 2, 0, ende)], ["Zaun", ende]]; };
function kameraSoll() {
  if (kamera.b >= K.B) return 0; if (startAn) return klemme(150 - kamera.b / 2, 0, K.B - kamera.b); if (S.laeuft) kamera.hand = null; if (kamera.hand !== null) return kamera.hand;
  const x = ziel ? ziel.x : S.x; return blicke()[x < K.GX + 12 ? 0 : x > 752 ? 2 : 1][1];
}
function naechsterBlick(d) { // Nachbar des Ausschnitts, falls dort noch nennenswert etwas verborgen ist
  const jetzt = kamera.hand ?? kameraSoll(), rest = d < 0 ? jetzt : K.B - kamera.b - jetzt; if (rest < 90) return null;
  const b = blicke(); return d < 0 ? b.filter(q => q[1] < jetzt - 45).pop() : b.find(q => q[1] > jetzt + 45);
}
function kameraTakt(dt) {
  const soll = kameraSoll(), d = soll - kamera.x; kamera.x = wisch?.zieht || Math.abs(d) < .5 || RUHIG.matches ? soll : kamera.x + d * (1 - Math.exp(-dt * 9));
  [["nachlinks", -1], ["nachrechts", 1]].forEach(([id, r]) => { const n = !startAn && kamera.b < K.B && naechsterBlick(r), k = $(id); if (k.hidden === !!n) k.hidden = !n; if (n) setze(id, r < 0 ? "‹ " + n[0] : n[0] + " ›"); });
}
const RUHIG = matchMedia("(prefers-reduced-motion: reduce)");
[["nachlinks", -1], ["nachrechts", 1]].forEach(([id, r]) => $(id).onclick = () => { const n = naechsterBlick(r); if (n && aktiv && !offen) kamera.hand = n[1]; });
function zielBei(x, y) {
  const i = feldBei(x, y); if (i >= 0) return { typ: "feld", i };
  const r = rasenBei(x, y); if (r >= 0) return { typ: "rasen", i: r };
  if (x > K.ZAUN_X - 24) { if (Math.abs(y - K.LUECKE_Y) < 55) return { typ: "luecke" }; if (NPC.ruht ? Math.abs(y - K.LIEGE_Y) < 50 : Math.hypot(x - NPC.x, y - NPC.y + 28) < 48) return { typ: "kowalke" }; return { typ: "zaun", y }; }
  const L = K.LAUBE, C = K.KOMPOST; if (x > L.x - 8 && x < L.x + L.b + 8 && y > L.y - 30 && y < L.y + L.h + 6) return { typ: "laube" };
  if (x > C.x - 6 && x < C.x + C.b + 32 && y > C.y - 6 && y < C.y + C.h + 6) return { typ: "kompost" };
  if (y < K.HECKE_Y + 6) return { typ: "hecke", x }; return null;
}
function standort(z) {
  switch (z.typ) {
    case "feld": { const [a, b] = mitte(z.i); return [a, b + 14]; }
    case "rasen": return K.RASEN[z.i];
    case "laube": return [K.LAUBE.tx, K.LAUBE.ty + 4];
    case "kompost": return S.y < K.KOMPOST.y + 14 && S.x < 240 ? [110, K.KOMPOST.y - 2] : [K.KOMPOST.x + K.KOMPOST.b + 26, 466];
    case "hecke": return [klemme(z.x, 226, 740), 136];
    case "kowalke": return [776, klemme(NPC.y, 130, 470)];
    case "luecke": return [776, K.LUECKE_Y];
    default: return [776, klemme(z.y ?? S.y, 130, 580)];
  }
}
let wisch = null; // Finger auf der Karte: erst beim Loslassen steht fest, ob es Tippen oder Wischen war
karte.addEventListener("pointerdown", e => {
  if (!aktiv || offen || sperre) return; karte.focus({ preventScroll: true });
  if (e.pointerType === "mouse" || kamera.b >= K.B) return tippe(punkt(e));
  if (!wisch) { wisch = { id: e.pointerId, x: e.clientX, von: kamera.x, ort: punkt(e), zieht: false }; karte.setPointerCapture(e.pointerId); }
});
karte.addEventListener("pointerup", e => { if (wisch?.id !== e.pointerId) return; const w = wisch; wisch = null; if (!w.zieht && aktiv && !offen && !sperre) tippe(w.ort); });
karte.addEventListener("pointercancel", e => { if (wisch?.id === e.pointerId) wisch = null; });
function tippe([x, y]) {
  const z = zielBei(x, y); tasten.clear();
  if (z?.typ === "feld" || z?.typ === "rasen") { const [a, b] = z.typ === "feld" ? mitte(z.i) : K.RASEN[z.i]; if (Math.hypot(S.x - a, S.y - b) < 92) { ziel = null; S.blick = a < S.x - 4 ? -1 : 1; benutze(z); return; } }
  const [a, b] = z ? standort(z) : [klemme(x, 22, 784), klemme(y, 124, 588)]; ziel = { x: a, y: b, z, fest: 0 };
}
karte.addEventListener("pointermove", e => {
  if (wisch?.id === e.pointerId) { const d = e.clientX - wisch.x; if (Math.abs(d) > 12) wisch.zieht = true; if (wisch.zieht) kamera.hand = klemme(wisch.von - d / karte.getBoundingClientRect().width * kamera.b, 0, K.B - kamera.b); }
  maus = e.pointerType === "mouse" ? punkt(e) : null; });
karte.addEventListener("pointerleave", () => maus = null);
$("ordnung").onclick = ordnung;
$("akten").onclick = () => { if (aktiv && !offen && !sperre) aktenordner(); };
const tonKnopf = () => $("ton").textContent = ton ? "Ton an" : "Ton aus"; tonKnopf();
$("ton").onclick = () => { ton = !ton; tonKnopf(); try { localStorage.setItem("parzelle17.ton", ton ? "an" : "aus"); } catch (e) { } klang("geld"); };

/* ---------- Anzeige ---------- */
function icon(zeichne) { const c = document.createElement("canvas"); c.width = c.height = 102; const x = c.getContext("2d"); x.scale(3, 3); zeichne(x); return c; }
const knopf = {};
WERKZEUGE.forEach(([id, name], i) => {
  const b = document.createElement("button"); b.type = "button"; b.append(icon(c => { c.translate(14, 19); Zeichne.werkzeug(c, id); })); const k = document.createElement("kbd"); k.textContent = i + 1; b.append(k, name);
  b.onclick = () => { if (aktiv && !offen) { if (id !== S.werkzeug) nimm(id); karte.focus({ preventScroll: true }); } }; knopf[id] = b; $("werkzeuge").append(b);
  if (id === "saat") Object.keys(SORTE).forEach(s => { const q = document.createElement("button"), a = SORTE[s]; q.type = "button"; q.className = "saat"; q.append(a.name); const m = document.createElement("small"); m.textContent = `${a.tage} Tage, ${a.saat} €, bringt ${a.verkauf} €`; const kurz = document.createElement("small"); kurz.className = "kurz"; kurz.textContent = `${a.tage} Tage, ${a.saat} → ${a.verkauf} €`; q.title = a.info || m.textContent; q.append(m, kurz); q.onclick = () => { if (aktiv && !offen) { S.werkzeug = "saat"; S.sorte = s; anzeige(); karte.focus({ preventScroll: true }); } }; knopf["s_" + s] = q; $("saaten").append(q); });
  if (id === "deko") Object.keys(DEKO).forEach(d => { const q = document.createElement("button"); q.type = "button"; q.className = "deko"; q.title = DEKO[d].info; q.append(DEKO[d].name, document.createElement("small")); q.onclick = () => { if (aktiv && !offen) { S.werkzeug = "deko"; S.dekoArt = d; anzeige(); karte.focus({ preventScroll: true }); } }; knopf["d_" + d] = q; $("saaten").append(q); });
});
function baueSaaten() { // zeigt nur, was es gerade gibt; mit Dekoration in der Hand deren Auswahl
  document.body.classList.toggle("saison", !!S.saison); const d = S.werkzeug === "deko", arten = dekoArten(); knopf.deko.hidden = !arten.length;
  Object.keys(SORTE).forEach(s => knopf["s_" + s].hidden = d || !sorten.includes(s));
  Object.keys(DEKO).forEach(x => { const q = knopf["d_" + x]; q.hidden = !d || !arten.includes(x); if (!q.hidden) { q.setAttribute("aria-pressed", S.dekoArt === x); q.lastChild.textContent = dekoStand(x); } });
}
const setze = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t; };
function anzeige() {
  setze("tag", S.saison ? `Woche ${S.saison.woche}, Tag ${S.tag} von ${W.TAGE}` : `Tag ${S.tag} von ${W.TAGE}`); baueSaaten(); setze("energie", `${S.energie} / ${W.ENERGIE_PRO_TAG}`); $("energiebalken").style.width = S.energie / W.ENERGIE_PRO_TAG * 100 + "%";
  setze("bezwort", bezWort(S.bez)); $("bezbalken").style.width = S.bez + "%"; $("bezmarke").style.left = W.BEZIEHUNG_AUGE_ZU + "%";
  setze("geld", S.geld + " €"); const v = sorten.filter(s => S.lager[s]); setze("ernte", v.length ? "Korb: " + v.map(s => menge(s, S.lager[s])).join(", ") : "Korb leer");
  const regeln = regelStand(); $("ampel").innerHTML = regeln.map(r => `<i class="${r.ok ? "ok" : ""}"></i>`).join("");
  $("regeln").innerHTML = regeln.map(r => `<span class="${r.ok ? "ok" : ""}">${r.t}</span>`).join("") + (S.saison?.abmahnungen ? `<span>Abmahnungen: ${S.saison.abmahnungen} (bei ${A.ABMAHNUNGEN_MAX} ist Schluss)</span>` : "");
  WERKZEUGE.forEach(([id]) => knopf[id].setAttribute("aria-pressed", S.werkzeug === id)); sorten.forEach(s => { knopf["s_" + s].setAttribute("aria-pressed", S.werkzeug === "saat" && S.sorte === s); });
  const erste = [["hacke", "Hacke nehmen (1), ein Feld hacken (E)"], ["saat", "Dort etwas säen (3, dann E)"], ["kanne", "Gießen, sonst wächst nichts (2, dann E)"], ["reden", "Frau Kowalke am Zaun grüßen"], ["schlafen", "Weitergärtnern, dann in der Laube schlafen"]];
  const i = erste.findIndex(([k]) => !S.schritte[k]);
  const spaeter = S.saison?.woche > 1, verkaufTipp = v.length > 0 && !S.statistik.einnahmen && !spaeter, schrittTipp = S.tag === 1 && i >= 0 && !spaeter, dekoTipp = S.saison?.woche === A.DEKO_AB_WOCHE && S.tag === 1 && !dekoStehend().length; // Verkaufstipp bis zum ersten Verkauf
  $("zettel").hidden = !aktiv || !(verkaufTipp || schrittTipp || dekoTipp);
  if (verkaufTipp) $("zettel").innerHTML = "<b>Ernte im Korb:</b> an der Laube verkaufen oder verschenken";
  else if (dekoTipp) $("zettel").innerHTML = ohneTasten("<b>Neu:</b> Dekoration nehmen (5), auf Erde oder Rasen stellen (E)");
  else if (schrittTipp) $("zettel").innerHTML = ohneTasten(`<b>Schritt ${i + 1} von ${erste.length}:</b> ${erste[i][1]}`);
}
const zeigt = () => { const z = maus && zielBei(...maus); return z?.typ === "feld" || z?.typ === "rasen" ? z : zielHier(); }; // Mauszeiger geht vor
let letzterHinweis = "";
function takt() { // häufig wechselnde Anzeige
  setze("uhr", uhrzeit(S.uhr) + (istRuhe() && !KOMPAKT.matches ? " Mittagsruhe" : "")); $("uhr").classList.toggle("still", istRuhe());
  const l = W.TAG_ENDE - W.TAG_BEGINN, p = m => (m - W.TAG_BEGINN) / l * 100 + "%"; $("zeiger").style.left = p(Math.min(S.uhr, W.TAG_ENDE)); $("ruhe").style.left = p(W.RUHE_VON); $("ruhe").style.width = (W.RUHE_BIS - W.RUHE_VON) / l * 100 + "%";
  const v = aktiv && !offen && !sperre ? vorhaben(zeigt()) : null;
  const h = !v ? (TOUCH.matches ? "Antippen, um hinzulaufen" : "Laufen mit WASD, Pfeiltasten oder Klick") : !v.ok ? `<span class="nein">${v.t}</span>` : `<kbd>E</kbd> ${v.t}${v.frei ? "" : `, 1 Energie${v.laut && istRuhe() ? ' <span class="nein">Achtung, das ist laut!</span>' : ""}`}${v.warn ? ` <span class="nein">${v.warn}</span>` : ""}`;
  if (h !== letzterHinweis) { $("hinweis").innerHTML = ohneTasten(letzterHinweis = h); $("hinweis").classList.toggle("leer", !v); }
}

/* ---------- Bewegung, Frau Kowalke, Effekte ---------- */
const NPC = { x: 840, y: 300, ziel: 300, wartet: 1, ruht: false, wut: 0, laeuft: false }, kam = { ruf: null, rufZeit: 0, naechster: 14 };
let teile = [], texteFlug = [], vorgewarnt = 0;
const teil = (x, y, f, v) => teile.push({ x, y, f, vx: (Math.random() - .5) * v, vy: -Math.random() * v, l: .6 });
const fliege = (t, x, y) => texteFlug.push({ t, x, y, l: 1.2 });
const herzen = () => { for (let i = 0; i < 5; i++) texteFlug.push({ t: "♥", x: NPC.x - 20 + i * 10, y: NPC.y - 60 - Math.random() * 16, l: 1 + Math.random() * .6, f: "#c8402c" }); };
const rufe = (t, laut) => { kam.ruf = { t, laut }; kam.rufZeit = laut ? 2.6 : 4.2; };
const HINDERNIS = [[K.LAUBE.x - 8, 0, K.LAUBE.x + K.LAUBE.b + 6, K.LAUBE.y + K.LAUBE.h + 12], [K.KOMPOST.x - 8, K.KOMPOST.y + 8, K.KOMPOST.x + K.KOMPOST.b + 10, K.KOMPOST.y + K.KOMPOST.h + 8]];
const frei = (x, y) => x >= 20 && x <= 786 && y >= 122 && y <= 590 && !HINDERNIS.some(h => x > h[0] && x < h[2] && y > h[1] && y < h[3]);
function bewege(dt) {
  let dx = 0, dy = 0; tasten.forEach(t => { dx += RICHTUNG[t][0]; dy += RICHTUNG[t][1]; });
  const v = 190 * dt;
  if (ziel) {
    if (ziel.z?.typ === "kowalke") ziel.y = standort(ziel.z)[1];
    const p = ziel.um || ziel, ex = p.x - S.x, ey = p.y - S.y, d = Math.hypot(ex, ey);
    if (d < Math.max(v, 4)) { if (ziel.um) { delete ziel.um; return; } const z = ziel.z; ziel = null; S.laeuft = false; if (z) { pause = 0; benutze(z); } return; }
    dx = ex; dy = ey;
  }
  const n = Math.hypot(dx, dy); S.laeuft = n > 0; if (!n) return;
  dx *= v / n; dy *= v / n; if (Math.abs(dx) > .3) S.blick = dx < 0 ? -1 : 1;
  const ax = S.x, ay = S.y; if (frei(S.x + dx, S.y)) S.x += dx; if (frei(S.x, S.y + dy)) S.y += dy;
  if (ziel && Math.hypot(S.x - ax, S.y - ay) < v * .5) { ziel.fest += dt; if (ziel.fest > 1.6) ziel = null; else if (ziel.fest > .12 && !ziel.um) ziel.um = { x: 216, y: S.y }; }
}
function kowalkeTakt(dt) {
  NPC.wut = Math.max(0, NPC.wut - dt); NPC.ruht = istRuhe(); NPC.laeuft = false;
  if (!NPC.ruht) {
    const nah = S.x > 735 && Math.abs(S.y - NPC.y) < 130;
    if (!nah) { NPC.wartet -= dt; if (NPC.wartet < 0) { const d = NPC.ziel - NPC.y; if (Math.abs(d) < 2) { NPC.wartet = 2 + Math.random() * 3; NPC.ziel = Math.random() < .5 ? klemme(S.y, 170, 430) : 170 + Math.random() * 260; } else { NPC.y += Math.sign(d) * Math.min(38 * dt, Math.abs(d)); NPC.laeuft = true; } } }
  } else { NPC.y = K.LIEGE_Y; if (kam.ruf && !kam.ruf.laut) kam.ruf = null; }
  kam.rufZeit -= dt; if (kam.rufZeit < 0) kam.ruf = null;
  if (S.uhr >= W.RUHE_VON - 40 && S.uhr < W.RUHE_VON && vorgewarnt !== S.tag) { vorgewarnt = S.tag; rufe(TEXTE.rufe.vorRuhe[0]); }
  kam.naechster -= dt; if (kam.naechster < 0 && !NPC.ruht && !kam.ruf) { kam.naechster = 18 + Math.random() * 12; const R = TEXTE.rufe; rufe(S.hecke > W.REGEL_HECKE_MAX && Math.random() < .7 ? fuelle(wahl(R.hecke), { h: meter(S.hecke) }) : wahl(S.bez >= W.BEZIEHUNG_AUGE_ZU ? R.nett.concat(R.allgemein.slice(1, 3)) : R.allgemein)); }
}
function schritt(dt) {
  pause = Math.max(0, pause - dt); schwung = Math.max(0, schwung - dt * 4);
  bewege(dt); if (benutzeGehalten && !offen && pause <= 0) { const z = zielHier(), v = vorhaben(z); if (z?.typ === "feld" && v?.ok && !v.einzeln || z?.typ === "hecke" && v?.ok) { if (S.energie || v.frei) benutze(z); } }
  if (offen) return;
  S.uhr += dt * W.MINUTEN_PRO_SEKUNDE; kowalkeTakt(dt);
  if (S.uhr >= tagesende()) { if (S.tag >= W.TAGE) begehung(); else { toast(`${uhrzeit(W.TAG_ENDE)} Uhr. Nachtruhe. Auch für Sie.`); schlafen(); } }
}

/* ---------- Bild ---------- */
let hintergrund;
const BEET_BREIT = K.SP * K.T + 30; // so viel Kartenbreite muss immer sichtbar sein: das ganze Beet
function groesse() {
  const r = $("buehne").getBoundingClientRect(), ganz = Math.min(r.width / K.B, r.height / K.H), s = startAn ? Math.max(r.width / K.B, r.height / K.H) : Math.max(ganz, Math.min(r.width / BEET_BREIT, r.height / K.H, .8)); dpr = Math.min(devicePixelRatio || 1, 2); mass = startAn ? Math.min(s * dpr, 2) : s * dpr; // Start: bildfüllend
  kamera.b = Math.min(K.B, r.width / s); if (kamera.hand !== null) kamera.hand = klemme(kamera.hand, 0, K.B - kamera.b); kamera.x = klemme(kamera.x, 0, K.B - kamera.b);
  karte.style.width = kamera.b * s + "px"; karte.style.height = K.H * s + "px"; karte.width = Math.max(1, kamera.b * mass | 0); karte.height = Math.max(1, K.H * mass | 0);
  hintergrund = document.createElement("canvas"); hintergrund.width = Math.max(1, K.B * mass | 0); hintergrund.height = karte.height; const c = hintergrund.getContext("2d"); c.scale(mass, mass); Zeichne.boden(c);
}
function male(t) {
  const c = ctx, Z = Zeichne; const links = Math.round(kamera.x * mass); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(hintergrund, -links, 0); c.setTransform(mass, 0, 0, mass, -links, 0);
  S.felder.forEach((f, i) => Z.feld(c, f, i));
  const zeig = !offen && aktiv ? zeigt() : null;
  if (zeig?.typ === "feld") { const [a, b] = mitte(zeig.i), v = vorhaben(zeig); c.strokeStyle = v.ok ? "#fff6c4" : "#ffffff88"; c.lineWidth = 3.5; c.beginPath(); c.roundRect(a - 28, b - 28, 56, 56, 7); c.stroke(); }
  if (S.saison && S.werkzeug === "deko" && aktiv && !offen) K.RASEN.forEach(([a, b], i) => { if (!S.saison.rasen[i]) Z.rasenplatz(c, a, b, zeig?.typ === "rasen" && zeig.i === i); });
  Z.hecke(c, S.hecke, W.REGEL_HECKE_MAX); Z.nachbarin(c, S.kuerbis !== "unbekannt");
  const abend = S.uhr > 17.5 * 60, l = [];
  dekoStehend().forEach(([d, a, b]) => l.push([b + 16, () => Z.deko(c, d, a, b + 20)]));
  S.felder.forEach((f, i) => { if (f.art) { const [a, b] = mitte(i); l.push([b + 14, () => { Z.pflanze(c, f.art, f.wuchs / SORTE[f.art].tage, a, b + 18, t); if (S.werkzeug === "kanne" && !f.nass && !istReif(f)) Z.tropfen(c, a + 19, b - 17 + Math.sin(t * 3) * 1.5, 6); if (f.alt) Z.faehnchen(c, a - 21, b + 24); }]); } });
  l.push([K.LAUBE.y + K.LAUBE.h, () => Z.laube(c, abend)], [K.KOMPOST.y + K.KOMPOST.h, () => Z.kompost(c, S.portionen > 0)], [S.y, () => Z.spieler(c, { x: S.x, y: S.y, laeuft: S.laeuft, blick: S.blick, schwung }, S.werkzeug, t)], [NPC.y, () => Z.kowalke(c, NPC, t)]);
  l.sort((a, b) => a[0] - b[0]).forEach(e => e[1]()); Z.zaun(c);
  if (ziel && !ziel.um) { c.strokeStyle = "#fff6c4"; c.lineWidth = 2.5; c.beginPath(); c.ellipse(ziel.x, ziel.y, 11, 6, 0, 0, 7); c.stroke(); }
  teile.forEach(p => { c.globalAlpha = Math.min(1, p.l * 3); Z.kreis(c, p.x, p.y, 3, p.f); }); c.globalAlpha = 1;
  // Tageslicht
  const m = S.uhr / 60, a = m > 16 ? Math.min(.34, (m - 16) * .085) : m < 9.5 ? (9.5 - m) * .07 : 0; if (a) { c.fillStyle = m > 16 ? `rgba(214,92,40,${a})` : `rgba(255,205,120,${a})`; c.fillRect(0, 0, K.B, K.H); }
  texteFlug.forEach(p => { c.globalAlpha = Math.min(1, p.l * 2); c.font = "700 20px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.lineWidth = 4; c.strokeStyle = "#fff6dd"; c.strokeText(p.t, p.x, p.y); c.fillStyle = p.f || "#38220f"; c.fillText(p.t, p.x, p.y); }); c.globalAlpha = 1;
  if (kam.ruf) Z.blase(c, kam.ruf.t, NPC.ruht ? 912 : NPC.x + 4, NPC.ruht ? K.LIEGE_Y - 36 : NPC.y - 62, kam.ruf.laut, kamera.x, kamera.x + kamera.b);
}
let alt = 0;
function bild(ms) {
  requestAnimationFrame(bild); const dt = Math.min(.05, (ms - alt) / 1000 || 0), t = ms / 1000; alt = ms;
  if (aktiv && !offen && !sperre) schritt(dt);
  teile = teile.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; return (p.l -= dt) > 0; }); texteFlug = texteFlug.filter(p => { p.y -= 28 * dt; return (p.l -= dt) > 0; });
  kameraTakt(dt); male(t); takt();
}

/* ---------- Start ---------- */
const alterStand = laden(); if (akteOhneTexte || (alterStand && !akte.begonnen)) { merkeTexte(ERSTE_TEXTE()); akteSpeichern(); }
if (akte.wochen.length && !Object.keys(akte.texte).some(k => k.startsWith("begehung."))) { // Ordner von vor den Kommentar-Fassungen: jeweils die erste ist bekannt
  const merke = (o, pfad) => Array.isArray(o) ? akte.texte[pfad + ".0"] = 1 : Object.entries(o).forEach(([k, x]) => merke(x, `${pfad}.${k}`)); merke(TEXTE.begehung, "begehung"); akteSpeichern();
}
// Auf kleinen Bildschirmen klebt der Merkzettel nicht auf der Karte, sondern steht bei den Leisten
const zettelOrt = () => KOMPAKT.matches ? $("leisten").before($("zettel")) : $("toasts").before($("zettel"));
KOMPAKT.addEventListener("change", zettelOrt); zettelOrt();
const touchKlasse = () => document.body.classList.toggle("touch", TOUCH.matches); TOUCH.addEventListener("change", touchKlasse); touchKlasse();
new ResizeObserver(groesse).observe($("buehne")); groesse();
if (alterStand && alterStand.phase !== "ende" && !akte.begonnen) { akte.begonnen = 1; akteSpeichern(); }
if (alterStand?.phase === "ende") { S = alterStand; setzeSorten(); abheften(); } // falls das Spiel vor dem Abheften geschlossen wurde
zeigeStart();
setInterval(speichern, 5000); requestAnimationFrame(bild);

// Für Tests und Ausbalancieren in der Browserkonsole
Object.assign(window, { SPIELWERTE, TEXTE, VORRAT, SAISONTEXTE });
window.parzelle17 = { get stand() { return S; }, get dialogOffen() { return !!offen; }, get startbildschirm() { return startAn; }, kamera, nachbarin: NPC, bewerten, anzeige, get akte() { return akte; } };
})();
