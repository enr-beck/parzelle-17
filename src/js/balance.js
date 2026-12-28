/* ================================================================
   BALANCE – alles, woran man zum Ausbalancieren drehen möchte.
   Mit „npm start“: Datei ändern, Seite neu laden, neue Partie beginnen.
   ================================================================ */
export const BALANCE = {
  // Woche und Uhr
  DAYS: 7,
  DAY_START: 8 * 60,             // Minuten seit Mitternacht
  DAY_END: 20 * 60,              // dann geht es automatisch ins Bett
  INSPECTION_AT: 18 * 60,        // nur am letzten Tag
  MINUTES_PER_SECOND: 6,         // Tempo der Uhr (Spielminuten je echte Sekunde)
  MINUTES_PER_ACTION: 10,        // so viel Zeit kostet eine Werkzeugaktion zusätzlich
  COFFEE_MINUTES: 60,            // Kaffeepause in der Laube

  // Energie und Geld
  ENERGY_PER_DAY: 20,
  START_MONEY: 12,

  // Pflanzen: days = Wachstumstage, seed = Preis der Saat in €, sale = Erlös in €, gift = Beziehungspunkte
  CROPS: {
    radish:  { name: "Radieschen", plural: "Radieschen", days: 2, seed: 1, sale: 3,  gift: 5 },
    lettuce: { name: "Salat",      plural: "Salate",     days: 3, seed: 2, sale: 6,  gift: 9 },
    tomato:  { name: "Tomaten",    plural: "Tomaten",    days: 5, seed: 3, sale: 11, gift: 15 },
  },
  THORN_FIELDS: 14,              // so viele Felder müssen zweimal gehackt werden
  COMPOST_PORTIONS: 3,           // einmal täglich: so viele Aussaaten bekommen Vorsprung
  COMPOST_HEAD_START: 1,         // Wachstumstage Vorsprung je Portion

  // Hecke (cm)
  HEDGE_START: 115,
  HEDGE_GROWTH: 4,
  HEDGE_CUT: 10,
  HEDGE_MINIMUM: 80,             // tiefer lässt sich nicht schneiden

  // Mittagsruhe
  QUIET_FROM: 13 * 60,
  QUIET_TO: 15 * 60,

  // Regeln der Begehung
  RULE_HEDGE_MAX: 125,
  RULE_PLANTED_SHARE: 1 / 3,
  RULE_DISTURBANCES_MAX: 1,

  // Zusatzregeln: so viele gelten je Woche. Eine Zeile unter EXTRA_RULES löschen = Regel kommt nicht mehr vor.
  EXTRA_RULES_PER_WEEK: 2,
  EXTRA_RULES: {
    even:       { atLeast: 2 },              // Tomatenbeete: gerade Zahl, mindestens so viele
    red:        { day: 4 },                  // an diesem Tag nichts Rotes ernten
    variety:    {},                          // alle drei Sorten wachsen
    edge:       {},                          // Spalte am Zaun vollständig bestellt
    neighbors:  {},                          // Radieschen nie direkt neben Salat
    privacy:    { min: 115 },                // Hecke mindestens (cm)
    cash:       { max: 20 },                 // höchstens so viel Geld bei der Begehung
    watering:   { to: 13 * 60, allowed: 1 }, // späteres Gießen: so oft geduldet
    gifts:      {},                          // keine Geschenke an die Vorsitzende
    showBasket: { pieces: 4 },               // so viel Gemüse liegt bei der Begehung im Korb
  },

  // Frau Kowalke (Beziehung 0 bis 100)
  RELATIONSHIP_START: 30,
  RELATIONSHIP_LENIENT: 60,      // ab hier duldet sie einen Verstoß
  NOISE_PENALTY: 10,
  GIFTS_PER_DAY: 2,
  PUMPKIN_FRIENDSHIP: 25,
  PUMPKIN_LEVERAGE: -20,         // dafür deckt der Kürbis sicher einen Verstoß

  /* ---------- Saisonmodus ----------
     Alles hier gilt nur in der Saison. Die Werte oben gelten in beiden Modi. */
  SEASON: {
    WEEKS: 8,
    AMENDMENTS_MAX: 3,           // Woche 1 ohne, danach jede Woche einer mehr, der älteste läuft aus
    WARNINGS_MAX: 3,             // bei der letzten ist die Parzelle weg

    // Szene der Woche: abends, wenn man an diesem Tag schlafen geht
    SCENE_DAY: 4,
    SCENE_TIME: 19 * 60 + 30,
    SCENE_WARM: 42,              // ab dieser Beziehung verläuft die Szene freundlicher

    // Übergang von Sonntagabend auf Montag
    WEEDS: 0.5,                  // Anteil der leeren, gehackten Felder, die wieder verwildern
    MONDAY_HEDGE_MIN: 95,        // so hoch ist die Hecke montags mindestens, damit der Mindestsichtschutz erreichbar bleibt
    MONDAY_MONEY_MIN: 10,        // Saatgutbeihilfe: darauf wird die Kasse montags aufgefüllt

    // Ab Woche 4 gelten drei Nachträge auf einmal. Damit es nicht spürbar schwerer wird, kommt gleichzeitig Übung dazu
    PRACTICE: { fromWeek: 4, energy: 2, compost: 1 }, // so viel mehr Energie und Kompostportionen am Tag

    // Beziehung: wächst langsamer, hat eine Obergrenze je Woche und kühlt beim Wochenwechsel ab
    RELATIONSHIP_FACTOR: 0.4,    // nur auf Zugewinne
    RELATIONSHIP_CAPS: [55, 65, 75, 80, 85, 90, 95, 100],
    RELATIONSHIP_WEEK_CHANGE: -10,
    LENIENCY_COST: 25,           // ein übersehener Verstoß verbraucht Wohlwollen

    // Spendendose in der Laube (ab Woche 2)
    TABLE_FUND: 60,              // Ziel in €
    TABLE_FUND_THANKS: 16,       // Beziehungspunkte beim Erreichen (vor dem Faktor)
    DONATIONS: [5, 10, 25],
    PUMPKIN_FUND: 100,           // zweites Sammelziel in €, ab der Szene in Woche 5
    PUMPKIN_FUND_THANKS: 16,

    // Neue Sorten. water = eine Wassergabe reicht so viele Nächte; yields und regrowth = trägt mehrfach,
    // so viele Tage bis zur nächsten Ernte; goodSoil = die nächste Aussaat auf dem Feld wächst einen Tag schneller
    CROPS: {
      carrot:   { name: "Möhren",   singular: "Möhre",    plural: "Möhren",   days: 4, seed: 2, sale: 7, gift: 11, water: 2, info: "Einmal gießen reicht zwei Nächte" },
      zucchini: { name: "Zucchini", singular: "Zucchini", plural: "Zucchini", days: 4, seed: 4, sale: 5, gift: 4,  yields: 3, regrowth: 2, info: "Trägt dreimal, alle zwei Tage" },
      pea:      { name: "Erbsen",   singular: "Erbse",    plural: "Erbsen",   days: 3, seed: 2, sale: 6, gift: 8,  goodSoil: true, info: "Die nächste Aussaat dort wächst einen Tag schneller" },
      squash:     { name: "Kleinkürbis", singular: "Kleinkürbis", plural: "Kleinkürbisse", days: 5, seed: 5, sale: 18, gift: 12, info: "Braucht lange, bringt am meisten Geld" },
      strawberry: { name: "Erdbeeren",   singular: "Erdbeere",    plural: "Erdbeeren",     days: 4, seed: 4, sale: 6,  gift: 20, yields: 2, regrowth: 2, info: "Trägt zweimal und ist Frau Kowalkes liebstes Geschenk" },
      kohlrabi:   { name: "Kohlrabi",    singular: "Kohlrabi",    plural: "Kohlrabi",      days: 3, seed: 3, sale: 4,  gift: 7,  pieces: 2, info: "Jede Ernte bringt zwei Stück" },
      cress:      { name: "Kresse",      singular: "Kresse",      plural: "Kressen",       days: 1, seed: 1, sale: 2,  gift: 3,  info: "Ist über Nacht erntereif" },
    },

    // Dekoration: Preis in €, höchstens so viele Stück. Der Blumentopf ist ab Woche 2 für alle da.
    DECOR_FROM_WEEK: 2,
    DECOR: {
      pot:           { name: "Blumentopf",          price: 8,  max: 12, info: "Drei nebeneinander zählen bei der Begehung extra" },
      gnome:         { name: "Halber Gartenzwerg",  price: 20, max: 1,  info: "Rund um ihn verwildert beim Wochenwechsel nichts" },
      hedgehogHouse: { name: "Igelhaus",            price: 25, max: 1,  info: "Jedes Tagesgespräch bringt etwas mehr", talk: 2 },
      bench:         { name: "Gartenbank",          price: 40, max: 1,  info: "Einmal täglich hinsetzen: 3 Energie zurück", energy: 3 },
      rainBarrel:    { name: "Regentonne",          price: 45, max: 1,  info: "Gießt jeden Morgen die vier Felder direkt daneben" },
      lantern:       { name: "Laterne",             price: 30, max: 1,  info: "Der Tag dauert bis 21 Uhr, außer am Tag der Begehung", minutes: 60 },
      birdBath:      { name: "Vogeltränke",         price: 35, max: 1,  info: "Jeden Morgen 2 Energie mehr", energy: 2 },
      roseArch:      { name: "Rosenbogen",          price: 50, max: 1,  info: "Zählt bei der Begehung als zwei Gestaltungspunkte", design: 2 },
    },
    DESIGN_POINT: 2,             // Beziehungspunkte je Gestaltungspunkt bei der Begehung (ohne Faktor)
    DESIGN_KINDS_MAX: 3,         // so viele verschiedene Dekorationen zählen

    // Nach der Begehung von Woche 1, 2, 3 … zur Wahl: Sorte oder Dekoration
    UNLOCKS: [["carrot", "gnome"], ["zucchini", "hedgehogHouse"], ["pea", "bench"],
      ["squash", "rainBarrel"], ["strawberry", "lantern"], ["kohlrabi", "birdBath"], ["cress", "roseArch"]],

    /* Ausgänge der Saison. Der erste zutreffende gilt, die Reihenfolge steht in ending() in game.js.
       kindness zählt freundliche Antworten in den acht Szenen, dazu je einen Punkt für Tischfonds und Günther. */
    ENDINGS: {
      friendship: { relationship: 70, kindness: 7 },
      probation:  { warnings: 2, relationship: 30 }, // so viele Abmahnungen oder darunter liegende Beziehung
      deputy:     { spotless: 6 },                   // so viele Wochen ohne jede Beanstandung, dazu keine Abmahnung
    },
  },
};
