/* ================================================================
   BALANCE – alles, woran man zum Ausbalancieren drehen möchte.
   Mit „npm start“: Datei ändern, Seite neu laden, neue Partie beginnen.
   ================================================================ */
import type { FindChoice, NoticeEffectValues, Range } from "./types.ts";

export const BALANCE = {
  // Woche und Uhr
  DAYS: 7,
  DAY_START: 8 * 60,             // Minuten seit Mitternacht
  DAY_END: 20 * 60,              // dann geht es automatisch ins Bett
  INSPECTION_AT: 18 * 60,        // nur am letzten Tag
  MINUTES_PER_SECOND: 6,         // Tempo der Uhr (Spielminuten je echte Sekunde)
  PACES: { leisurely: .5, usual: 1, brisk: 2 }, // wählbarer Gang der Uhr: Faktor auf MINUTES_PER_SECOND. usual muss es geben
  MINUTES_PER_ACTION: 10,        // so viel Zeit kostet eine Werkzeugaktion zusätzlich
  COFFEE_MINUTES: 60,            // Kaffeepause in der Laube

  // Energie und Geld
  ENERGY_PER_DAY: 20,
  START_MONEY: 12,

  // Pflanzen: days = Wachstumstage, seed = Preis der Saat in €, sale = Erlös in €, gift = Beziehungspunkte
  CROPS: {
    radish:  { days: 2, seed: 1, sale: 3,  gift: 5 },
    lettuce: { days: 3, seed: 2, sale: 6,  gift: 9 },
    tomato:  { days: 5, seed: 3, sale: 11, gift: 15 },
  },
  THORN_FIELDS: 14,              // so viele Felder müssen zweimal gehackt werden
  COMPOST_PORTIONS: 3,           // einmal täglich: so viele Aussaaten bekommen Vorsprung
  COMPOST_HEAD_START: 1,         // Wachstumstage Vorsprung je Portion

  // Hecke (cm)
  HEDGE_START: 115,
  HEDGE_GROWTH: 6,               // je Nacht, in der Einzelwoche braucht es damit drei Schnitte. In der Saison gilt SEASON.HEDGE_GROWTH
  HEDGE_CUT: 10,
  HEDGE_MINIMUM: 80,             // tiefer lässt sich nicht schneiden

  // Mittagsruhe
  QUIET_FROM: 13 * 60,
  QUIET_TO: 15 * 60,

  // Regeln der Begehung
  RULE_HEDGE_MAX: 125,
  RULE_PLANTED_SHARE: 1 / 3,
  RULE_DISTURBANCES_MAX: 1,

  // Zusatzregeln: so viele gelten in der Einzelwoche, wählbar vor Beginn. usual muss es geben. Eine Zeile unter EXTRA_RULES löschen = Regel kommt nicht mehr vor.
  EXTRA_RULES_PER_WEEK: { none: 0, usual: 2, many: 4 },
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
    symmetry:   {},                          // linke und rechte Beethälfte spiegelbildlich
    greeting:   {},                          // jeden Tag ein Gespräch am Zaun, auch am Tag der Begehung
    afterHours: { from: 18 * 60, allowed: 1 }, // Werkzeug nach Feierabend: so oft geduldet
  },

  // Anträge in der Laube: einer je Woche. Eine Ausnahme lockert immer nur, sonst gehen Kombinationen von Regeln nicht mehr auf
  APPLICATIONS: {
    FEE: 10,                     // Gebühr in €
    FEE_PER_WEEK: 4,             // in der Saison jede Woche so viel teurer
    URGENT_FEE: 5,               // Eilzuschlag am Tag der Begehung
    GRANTED: [.3, .8] satisfies Range,           // Aussicht auf Genehmigung bei Beziehung 0 und bei 100
    REJECTED: [.4, 0] satisfies Range,           // Aussicht auf Ablehnung. Was übrig bleibt: Es wird etwas anderes genehmigt
    EASING: {                    // so weit lockert eine Ausnahme die Regel
      hedge: 5, squares: 4, quiet: 1,                                      // cm höher, Felder weniger, Störungen mehr
      even: 1, red: 2, variety: 1, edge: 2, neighbors: 2,                  // even: ungerade Zahl erlaubt
      privacy: 10, cash: 20, watering: 2, gifts: 2, showBasket: 2,
      symmetry: 2, greeting: 1, afterHours: 2,                             // ungleiche Feldpaare, Tage ohne Gespräch, Handgriffe mehr
    },
  },

  // Einspruch gegen eine Abmahnung: ein Versuch je Abmahnung, choices = so viele Bestimmungen zur Wahl, nur eine stimmt
  APPEAL: { choices: 4, upheldPerSeason: 1 }, // so oft kann er in einer Saison Erfolg haben

  // Aushänge mit Wirkung: je Woche so viele (von, bis), jeder an einem eigenen Tag. days = frühester und spätester Tag
  NOTICE_EFFECTS_PER_WEEK: [1, 2] satisfies Range,
  NOTICE_EFFECTS: {
    rain:    { days: [2, 6], hedgeExtra: 3 },         // gießt alle gehackten Felder, die Hecke wächst so viel mehr als sonst (cm)
    openDay: { days: [4, 6], priceFactor: 1.25 },     // Verkaufspreise, je Stück aufgerundet
    choir:   { days: [2, 6], from: 14 * 60 },         // ab dann bis zum Ende der Mittagsruhe zählt kein Lärm
    compost: { days: [2, 5], portions: 3 },           // so viele Portionen zusätzlich
    heat:    { days: [2, 6], hedgeGrowth: 0, quietFrom: 12 * 60 }, // Hecke pausiert, Mittagsruhe beginnt früher
  } satisfies Record<string, NoticeEffectValues>,

  // Fundsachen beim Hacken. AFTER_FIELDS: ein Eintrag je Fund und Woche, er taucht beim so vielten fertig gehackten Feld auf (von, bis)
  FINDS: {
    AFTER_FIELDS: [[4, 8], [11, 16]] satisfies Range[],
    FITTING: 4,                  // Beziehungspunkte für die passende Entscheidung
    WRONGLY_KEPT: -3,            // behalten, obwohl es ihr gehört oder zu melden wäre
    KEEP_ENERGY: 2,              // Behalten macht Freude
    REPORT_MINUTES: 30,          // so lange dauert das Formular
    KINDS: {                     // welche Entscheidung passt: keep, return oder report. Eine Zeile löschen = taucht nicht mehr auf
      button: "return", glove: "report", gnomeHalf: "report", marble: "keep", pencil: "return", label: "report",
      seedPacket: "keep", jar: "return", key: "report", tin: "keep", fork: "return", coin: "keep",
    } satisfies Record<string, FindChoice>,
  },

  // Mini-Games. Überspringen und Misslingen kosten nie etwas, gutes Spielen gibt einen kleinen Bonus. NEAT und FAIR: größte Abweichung für „gut“ und „brauchbar“
  MINIGAMES: {
    HEDGE: { PER_WEEK: 2, NEAT: 5, FAIR: 12, POINTS: { neat: 3, fair: 1, crooked: 0 } }, // nach dem ersten Schnitt eines Tages, höchstens so oft je Woche. POINTS = Beziehungspunkte
    FORM: { QUESTIONS: 4, NEAT: 18, FAIR: 42, BONUS: { neat: .15, fair: .07, sloppy: 0 } }, // Felder je Antrag, 0 = ohne Mini-Game. BONUS kommt zur Aussicht auf Genehmigung dazu
    ROOT: { AFTER_FIELDS: [2, 10], NEAT: 0, FAIR: 50, BONUS: { neat: { portions: 1, energy: 1 }, fair: { portions: 0, energy: 1 }, torn: { portions: 0, energy: 0 } } }, // ein Eintrag je Löwenzahn und Woche: frühestens beim so vielten fertig gehackten Feld, höchstens einer am Tag. Abweichung = Prozent der Wurzel, die im Boden bleiben
    SCALE: { PER_WEEK: 1, FROM_DAY: 4, MOVES: 9, WEIGHTS: { bylaws: 16, fullCan: 11, gnome: 8, emptyCan: 5, meekGnome: 3, amendments: 2 }, NEAT: 0, FAIR: 2, POINTS: { neat: 3, fair: 1, off: 0 } }, // Günther wiegen: ab diesem Tag, MOVES = so oft darf man ein Gewicht auflegen oder abnehmen. Abweichung in denselben Einheiten wie WEIGHTS
    COMPOSURE: { PER_WEEK: 1, NEAT: 0, FAIR: 2, POINTS: { neat: 3, fair: 0, messy: 0 } }, // Haltung bewahren: zu Beginn der Begehung, 0 = ohne. Abweichung = Dinge von vieren, die liegen bleiben. Punkte gibt es nur, wenn alles aufgeräumt ist
  },

  // Geräuschkulisse: Lautstärke von 0 bis 1. dialogShare = so viel davon bleibt, solange ein Dialog offen ist
  AMBIENCE: { volume: .7, dialogShare: .45 },

  // Frau Kowalke (Beziehung 0 bis 100)
  RELATIONSHIP_START: 30,
  RELATIONSHIP_LENIENT: 60,      // ab hier duldet sie einen Verstoß
  NOISE_PENALTY: 10,
  GIFTS_PER_DAY: 2,
  PUMPKIN_FRIENDSHIP: 25,
  PUMPKIN_LEVERAGE: -20,         // dafür deckt der Kürbis sicher einen Verstoß
  READING: { day: 2, from: 16 * 60, to: 18 * 60, minutes: 60, energy: 2 }, // Günther vorlesen: Beginn zwischen from und to, dauert minutes. Bringt Kuchen (Energie), bewusst keine Beziehungspunkte

  /* ---------- Saisonmodus ----------
     Alles hier gilt nur in der Saison. Die Werte oben gelten in beiden Modi. */
  SEASON: {
    WEEKS: 8,
    AMENDMENTS_MAX: 3,           // Woche 1 ohne, danach jede Woche einer mehr, der älteste läuft aus
    WARNINGS_MAX: 3,             // bei der letzten ist die Parzelle weg

    HEDGE_GROWTH: 4,             // langsamer als in der Einzelwoche (cm je Nacht)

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
      carrot:   { days: 4, seed: 2, sale: 7, gift: 11, water: 2 },
      zucchini: { days: 4, seed: 4, sale: 5, gift: 4,  yields: 3, regrowth: 2 },
      pea:      { days: 3, seed: 2, sale: 6, gift: 8,  goodSoil: true },
      squash:     { days: 5, seed: 5, sale: 18, gift: 12 },
      strawberry: { days: 4, seed: 4, sale: 6,  gift: 20, yields: 2, regrowth: 2 },
      kohlrabi:   { days: 3, seed: 3, sale: 4,  gift: 7,  pieces: 2 },
      cress:      { days: 1, seed: 1, sale: 2,  gift: 3 },
    },

    // Dekoration: Preis in €, höchstens so viele Stück. Der Blumentopf ist ab Woche 2 für alle da.
    DECOR_FROM_WEEK: 2,
    DECOR: {
      pot:           { price: 8,  max: 12 },
      gnome:         { price: 20, max: 1 },
      hedgehogHouse: { price: 25, max: 1,  talk: 2 },
      bench:         { price: 40, max: 1,  energy: 3 },
      rainBarrel:    { price: 45, max: 1 },
      lantern:       { price: 30, max: 1,  minutes: 60 },
      birdBath:      { price: 35, max: 1,  energy: 2 },
      roseArch:      { price: 50, max: 1,  design: 2 },
    },
    DESIGN_POINT: 2,             // Beziehungspunkte je Gestaltungspunkt bei der Begehung (ohne Faktor)
    DESIGN_KINDS_MAX: 3,         // so viele verschiedene Dekorationen zählen

    // Nach der Begehung von Woche 1, 2, 3 … zur Wahl: Sorte oder Dekoration
    UNLOCKS: [["carrot", "gnome"], ["zucchini", "hedgehogHouse"], ["pea", "bench"],
      ["squash", "rainBarrel"], ["strawberry", "lantern"], ["kohlrabi", "birdBath"], ["cress", "roseArch"]] as const,

    /* Ausgänge der Saison. Der erste zutreffende gilt, die Reihenfolge steht in ending() in game.ts.
       kindness zählt freundliche Antworten in den acht Szenen, dazu je einen Punkt für Tischfonds und Günther. */
    ENDINGS: {
      friendship: { relationship: 70, kindness: 7 },
      probation:  { warnings: 2, relationship: 30 }, // so viele Abmahnungen oder darunter liegende Beziehung
      deputy:     { spotless: 6 },                   // so viele Wochen ohne jede Beanstandung, dazu keine Abmahnung
    },
  },

  /* ---------- Weitere Pachtjahre ----------
     Je Jahr nur, was von SEASON abweicht. Jahr 1 ist SEASON selbst. */
  YEARS: {
    2: {
      WEEKS: 8,
      AMENDMENTS_MAX: 2,
      DECOR_FROM_WEEK: 1,
      PRACTICE: { fromWeek: 3, energy: 2, compost: 1 },
      RELATIONSHIP_START: 40,
      RELATIONSHIP_CAPS: [60, 68, 76, 82, 88, 93, 97, 100],
      PUMPKIN_FUND: Infinity,    // Günther ist versorgt, es gibt nur noch eine Dose: TABLE_FUND gilt hier der Bank am Hauptweg
      UNLOCKS: [["carrot", "hedgehogHouse"], ["zucchini", "bench"], ["pea", "gnome"], ["squash", "rainBarrel"], ["strawberry", "birdBath"], ["kohlrabi", "roseArch"], ["cress", "lantern"]] as const,
      SPARE_UNLOCK: "lantern" as const, // statt einer Dekoration, die schon als Erinnerungsstück da ist. Ist auch die vergeben, gibt es noch einmal etwas früher Abgelehntes

      /* Entwürfe: montags stehen CHOICES zur Wahl, einer wird erlassen. Nach dem Auslaufen ruht er PAUSE Wochen.
         Solange er gilt, gibt es die Gegenleistung. pleases freut sich, hits hat in der ersten Woche keine Zeit für Gefälligkeiten. */
      DRAFTS: {
        CHOICES: 3, PAUSE: 1,
        KINDS: {
          symmetry:   { designFactor: 2,  pleases: "twelve", hits: "nine" },
          greeting:   { compost: 1,       pleases: "four",   hits: "twelve" },
          afterHours: { energy: 2,        pleases: "nine",   hits: "twelve" },
          privacy:    { hedge: 5,         pleases: "nine",   hits: "four" },   // cm mehr Höchstmaß
          gifts:      { saleFactor: 1.25, pleases: "twelve", hits: "four" },
          cash:       { seed: 1,          pleases: "four",   hits: "nine" },   // € weniger je Aussaat, mindestens 1 €
        } as const,
      },

      /* Hauptweg: ein Besuch am Tag, die Uhr steht solange. from = ab dieser Woche zu sprechen, minutes = Dauer eines privaten Besuchs.
         Weitere Gärten hier anhängen, dazu die Zeichnung in path.ts und die Texte in second-year.ts. */
      PATH: {
        UNTIL: 18 * 60,
        NEIGHBORS: { nine: { from: 1, minutes: 60 }, four: { from: 2, minutes: 120 }, twelve: { from: 3, minutes: 60 } },
        TRUST: [2, 4],                                      // ab so viel Vertrauen geduldet, eingeladen
        UNNOTICED: -4,                                      // Beziehung, wenn man den Weg besucht, aber nicht Frau Kowalke
        DUTY: { from: 3, minutes: 60 },                     // Dienstgang: einer je Woche
        DUTY_CHOICES: {                                     // trust = Vertrauen des Nachbarn
          note:  { relationship: 12, trust: -2 },
          cough: { relationship: -3, trust: 1 },
          help:  { relationship: 6,  trust: 1, energy: 4 },
        },
        BENEFITS: { vegetables: 2, freeSeeds: 3, hedge: 120, hedgeRelationship: -3 },
      },

      // Große Begehung: Wohlwollen für die Entscheidung bei der Gegenbegehung
      COUNTER: { note: -5, cough: 0, help: 5 },
      ENDINGS: { // Reihenfolge in secondYearEnding() in game.ts
        impeached:   { warnings: 2, relationship: 30 },
        ironOrder:   { notes: 4 },
        doubleChair: { relationship: 70, kindness: 6 },
        handover:    { spotless: 7, neighbors: 2, trust: 2 }, // so viele Nachbarn mit so viel Vertrauen
      },
    },
  },
};
