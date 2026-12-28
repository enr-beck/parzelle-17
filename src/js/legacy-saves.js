/* Spielstände aus der Zeit, als Namen im Code deutsch waren (Schlüssel „…v1“), einmalig übernehmen.
   Die deutschen Wörter hier sind Daten aus dem localStorage der Spieler und müssen so bleiben.
   Neue Felder und Kennungen gehören NICHT hierher: Alte Stände können sie nicht enthalten.
   Die alten Einträge bleiben unverändert liegen. */
const SLOTS = {
  "parzelle17.v1": "parzelle17.week.v2",
  "parzelle17.saison.v1": "parzelle17.season.v2",
  "parzelle17.akte.v1": "parzelle17.records.v2",
};

const KEYS = {
  // Spielstand
  tag: "day", uhr: "clock", energie: "energy", geld: "money", felder: "fields", lager: "stock", hecke: "hedge",
  stoerungen: "disturbances", bez: "relationship", gesprochen: "talked", geschenke: "gifts", kompost: "compost",
  portionen: "portions", kuerbis: "pumpkin", werkzeug: "tool", sorte: "selectedCrop", dekoArt: "decorKind", schritte: "steps",
  zusatz: "extraRules", zaehler: "counters", statistik: "stats", texte: "texts", saison: "season", montag: "monday",
  ende: "outcome", abgeheftet: "filed", laeuft: "walking", blick: "facing", zaunblick: "fenceView", einnahmen: "income",
  // Felder
  b: "soil", art: "crop", wuchs: "growth", nass: "wet", vorrat: "moisture", geerntet: "harvested", ernten: "harvests",
  alt: "old", saatTag: "sownDay", duenger: "fertilized", bodengut: "goodSoil",
  // Saison
  nr: "number", woche: "week", abmahnungen: "warnings", frei: "unlocked", gewaehlt: "chosen", szenen: "scenes", fonds: "fund",
  druckVerbraucht: "leverageUsed", rasen: "lawn", dekoLager: "decorStorage", gezeigt: "shown", gesessen: "satToday",
  genutzt: "used", montage: "mondays", nachtraege: "amendments", chronik: "chronicle", grenzeGesagt: "capAnnounced",
  gestaltet: "designed", uebergang: "transition", gewachsen: "grown", verwildert: "overgrown", geschuetzt: "protectedCount",
  bestand: "carriedOver", beihilfe: "subsidy", ausgelaufen: "expired",
  // Aktenordner
  begonnen: "started", gesehen: "seen", wochen: "weeks", regeln: "rules", verstoesse: "violations",
};

/* Kennungen: stehen als Werte, als Schlüssel (zum Beispiel Sorten im Lager) oder zusammengesetzt wie „begehung.hecke.gut.2“ */
const IDS = {
  // Phase und Ausgang
  spiel: "playing", ende: "ended", uebergang: "transition", pause: "paused", verloren: "lost",
  vorbildlich: "exemplary", kuerbispate: "pumpkinGodparent", geduldet: "tolerated", patt: "standoff", abmahnung: "warning",
  // Garten
  dornen: "thorns", erde: "tilled", radieschen: "radish", salat: "lettuce", tomate: "tomato", moehre: "carrot", erbse: "pea",
  topf: "pot", zwerg: "gnome", igelhaus: "hedgehogHouse", bank: "bench",
  hacke: "hoe", kanne: "can", saat: "seed", schere: "shears", deko: "decor", reden: "talk", schlafen: "sleep", ernte: "harvest",
  // Kürbis und Antworten in den Szenen
  unbekannt: "unknown", entdeckt: "discovered", freund: "friend", druck: "leverage",
  eingeladen: "invited", gefragt: "asked", abgewiesen: "turnedAway", sammeln: "collect", tischEgal: "tableIndifferent",
  neugierig: "curious", nachgehakt: "followedUp", versprochen: "promised", versoehnt: "reconciled", suppe: "soup", vorschrift: "rulesAreRules",
  // Zusatzregeln
  gerade: "even", rot: "red", vielfalt: "variety", rand: "edge", nachbarn: "neighbors", sichtschutz: "privacy", kasse: "cash",
  giessen: "watering", geschenke: "gifts", schaukorb: "showBasket",
  // Gesehene Texte
  gespraeche: "talks", aushaenge: "notices", erste: "first", mitte: "middle", letzte: "last",
  begehung: "inspection", auftakt: "opening", hecke: "hedge", beet: "bed", ruhe: "quiet", eindruck: "impression",
  gut: "good", schlecht: "bad", knapp: "close", kahl: "bare", viel: "many", frisch: "fresh", einmal: "once",
  leer: "empty", reihen: "rows", spiegel: "mirrored", bunt: "colorful",
  kuerbisFrage: "pumpkinQuestion", kuerbisSpaet: "pumpkinLate", schweigen: "silence",
};

const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const translateId = s => s.replace(/[a-z]+/gi, w => has(IDS, w) ? IDS[w] : w);
const translateKey = k => has(KEYS, k) ? KEYS[k] : translateId(k);
function translate(x) {
  if (typeof x === "string") return translateId(x);
  if (Array.isArray(x)) return x.map(translate);
  return x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [translateKey(k), translate(v)])) : x;
}

export function migrateLegacySaves() {
  const move = (from, to, convert) => {
    try {
      const old = localStorage.getItem(from);
      if (old !== null && localStorage.getItem(to) === null) localStorage.setItem(to, convert(old));
    } catch (e) { /* ohne Speicher oder mit beschädigtem Stand geht es ohne ihn weiter */ }
  };
  for (const [from, to] of Object.entries(SLOTS)) move(from, to, json => { const s = translate(JSON.parse(json)); if (s?.v) s.v = 2; return JSON.stringify(s); });
  move("parzelle17.modus", "parzelle17.mode", m => m === "saison" ? "season" : "week");
  move("parzelle17.ton", "parzelle17.sound", t => t === "aus" ? "off" : "on");
}
