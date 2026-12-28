/* ================================================================
   SPIELWERTE – alles, woran man zum Ausbalancieren drehen möchte.
   Mit „npm start“: Datei ändern, Seite neu laden, neue Partie beginnen.
   ================================================================ */
export const SPIELWERTE = {
  // Woche und Uhr
  TAGE: 7,
  TAG_BEGINN: 8 * 60,            // Minuten seit Mitternacht
  TAG_ENDE: 20 * 60,             // dann geht es automatisch ins Bett
  BEGEHUNG_UM: 18 * 60,          // nur am letzten Tag
  MINUTEN_PRO_SEKUNDE: 6,        // Tempo der Uhr (Spielminuten je echte Sekunde)
  MINUTEN_PRO_AKTION: 10,        // so viel Zeit kostet eine Werkzeugaktion zusätzlich
  KAFFEE_MINUTEN: 60,            // Kaffeepause in der Laube

  // Energie und Geld
  ENERGIE_PRO_TAG: 20,
  STARTGELD: 12,

  // Pflanzen: tage = Wachstumstage, saat = Preis in €, verkauf = Erlös in €, geschenk = Beziehungspunkte
  SORTEN: {
    radieschen: { name: "Radieschen", mehrzahl: "Radieschen", tage: 2, saat: 1, verkauf: 3,  geschenk: 5 },
    salat:      { name: "Salat",      mehrzahl: "Salate",     tage: 3, saat: 2, verkauf: 6,  geschenk: 9 },
    tomate:     { name: "Tomaten",    mehrzahl: "Tomaten",    tage: 5, saat: 3, verkauf: 11, geschenk: 15 },
  },
  DORNEN_FELDER: 14,             // so viele Felder müssen zweimal gehackt werden
  KOMPOST_PORTIONEN: 3,          // einmal täglich: so viele Aussaaten bekommen Vorsprung
  KOMPOST_VORSPRUNG: 1,          // Wachstumstage Vorsprung je Portion

  // Hecke (cm)
  HECKE_START: 115,
  HECKE_WUCHS: 4,
  HECKE_SCHNITT: 10,
  HECKE_MINIMUM: 80,             // tiefer lässt sich nicht schneiden

  // Mittagsruhe
  RUHE_VON: 13 * 60,
  RUHE_BIS: 15 * 60,

  // Regeln der Begehung
  REGEL_HECKE_MAX: 125,
  REGEL_ANTEIL_BEPFLANZT: 1 / 3,
  REGEL_STOERUNGEN_MAX: 1,

  // Zusatzregeln: so viele gelten je Woche. Eine Zeile unter ZUSATZ löschen = Regel kommt nicht mehr vor.
  ZUSATZ_PRO_WOCHE: 2,
  ZUSATZ: {
    gerade:    { mindestens: 2 },   // Tomatenbeete: gerade Zahl, mindestens so viele
    rot:       { tag: 4 },          // an diesem Tag nichts Rotes ernten
    vielfalt:  {},                  // alle drei Sorten wachsen
    rand:      {},                  // Spalte am Zaun vollständig bestellt
    nachbarn:  {},                  // Radieschen nie direkt neben Salat
    sichtschutz: { min: 115 },      // Hecke mindestens (cm)
    kasse:     { max: 20 },         // höchstens so viel Geld bei der Begehung
    giessen:   { bis: 13 * 60, erlaubt: 1 }, // späteres Gießen: so oft geduldet
    geschenke: {},                  // keine Geschenke an die Vorsitzende
    schaukorb: { stueck: 4 },       // so viel Gemüse liegt bei der Begehung im Korb
  },

  // Frau Kowalke (Beziehung 0 bis 100)
  BEZIEHUNG_START: 30,
  BEZIEHUNG_AUGE_ZU: 60,         // ab hier duldet sie einen Verstoß
  LAERM_ABZUG: 10,
  GESCHENKE_PRO_TAG: 2,
  KUERBIS_FREUNDSCHAFT: 25,
  KUERBIS_DRUCK: -20,            // dafür deckt der Kürbis sicher einen Verstoß

  /* ---------- Saisonmodus ----------
     Alles hier gilt nur in der Saison. Die Werte oben gelten in beiden Modi. */
  SAISON: {
    WOCHEN: 8,
    SPIELBAR: 3,                 // Etappe 1: nach dieser Woche ruht die Saison
    NACHTRAEGE_MAX: 3,           // Woche 1 ohne, danach jede Woche einer mehr, der älteste läuft aus
    ABMAHNUNGEN_MAX: 3,          // bei der letzten ist die Parzelle weg

    // Szene der Woche: abends, wenn man an diesem Tag schlafen geht
    SZENE_TAG: 4,
    SZENE_UHR: 19 * 60 + 30,
    SZENE_WARM: 42,              // ab dieser Beziehung verläuft die Szene freundlicher

    // Übergang von Sonntagabend auf Montag
    UNKRAUT: 0.5,                // Anteil der leeren, gehackten Felder, die wieder verwildern
    HECKE_MONTAG_MIN: 95,        // so hoch ist die Hecke montags mindestens, damit der Mindestsichtschutz erreichbar bleibt
    GELD_MONTAG_MIN: 10,         // Saatgutbeihilfe: darauf wird die Kasse montags aufgefüllt

    // Beziehung: wächst langsamer, hat eine Obergrenze je Woche und kühlt beim Wochenwechsel ab
    BEZIEHUNG_FAKTOR: 0.4,       // nur auf Zugewinne
    BEZIEHUNG_HOECHSTENS: [55, 65, 75, 80, 85, 90, 95, 100],
    BEZIEHUNG_WOCHENWECHSEL: -10,
    DULDUNG_KOSTET: 25,          // ein übersehener Verstoß verbraucht Wohlwollen

    // Spendendose in der Laube (ab Woche 2)
    TISCHFONDS: 60,              // Ziel in €
    TISCHFONDS_DANK: 16,         // Beziehungspunkte beim Erreichen (vor dem Faktor)
    SPENDEN: [5, 10, 25],

    // Neue Sorten. wasser = eine Wassergabe reicht so viele Nächte; ertraege und nachwuchs = trägt mehrfach,
    // so viele Tage bis zur nächsten Ernte; bodengut = die nächste Aussaat auf dem Feld wächst einen Tag schneller
    SORTEN: {
      moehre:   { name: "Möhren",   einzahl: "Möhre",    mehrzahl: "Möhren",   tage: 4, saat: 2, verkauf: 7, geschenk: 11, wasser: 2, info: "Einmal gießen reicht zwei Nächte" },
      zucchini: { name: "Zucchini", einzahl: "Zucchini", mehrzahl: "Zucchini", tage: 4, saat: 4, verkauf: 5, geschenk: 4,  ertraege: 3, nachwuchs: 2, info: "Trägt dreimal, alle zwei Tage" },
      erbse:    { name: "Erbsen",   einzahl: "Erbse",    mehrzahl: "Erbsen",   tage: 3, saat: 2, verkauf: 6, geschenk: 8,  bodengut: true, info: "Die nächste Aussaat dort wächst einen Tag schneller" },
    },

    // Dekoration: Preis in €, höchstens so viele Stück. Der Blumentopf ist ab Woche 2 für alle da.
    DEKO_AB_WOCHE: 2,
    DEKO: {
      topf:     { name: "Blumentopf",          preis: 8,  max: 12, info: "Drei nebeneinander zählen bei der Begehung extra" },
      zwerg:    { name: "Halber Gartenzwerg",  preis: 20, max: 1,  info: "Rund um ihn verwildert beim Wochenwechsel nichts" },
      igelhaus: { name: "Igelhaus",            preis: 25, max: 1,  info: "Jedes Tagesgespräch bringt etwas mehr", gespraech: 2 },
      bank:     { name: "Gartenbank",          preis: 40, max: 1,  info: "Einmal täglich hinsetzen: 3 Energie zurück", energie: 3 },
    },
    GESTALTUNG_PUNKT: 2,         // Beziehungspunkte je Gestaltungspunkt bei der Begehung (ohne Faktor)
    GESTALTUNG_ARTEN_MAX: 3,     // so viele verschiedene Dekorationen zählen

    // Nach der Begehung von Woche 1, 2, 3 … zur Wahl: Sorte oder Dekoration
    FREISCHALTUNGEN: [["moehre", "zwerg"], ["zucchini", "igelhaus"], ["erbse", "bank"]],
  },
};
