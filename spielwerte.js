"use strict";
/* ================================================================
   SPIELWERTE – alles, woran man zum Ausbalancieren drehen möchte.
   Datei ändern, Seite neu laden, neue Partie beginnen.
   ================================================================ */
const SPIELWERTE = {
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
};
