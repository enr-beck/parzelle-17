/* Feste Texte der Oberfläche: Knöpfe, Hinweise, kurze Meldungen, Namen von Gemüse und Dekoration.
   Die englische Fassung steht in en/ui.js. Neue Einträge bitte in beiden Dateien ergänzen, tests/language.js prüft das. */
const meters = cm => (cm / 100).toFixed(2).replace(".", ","), money = n => `${n} €`;
const days = n => `${n} ${n === 1 ? "Tag" : "Tage"}`, beds = n => n === 1 ? "Beet" : "Beete";

export const UI = {
  /* Zahlen und Zeichen */
  meters, money,
  quote: t => `„${t}“`,
  hour: t => t.replace(":00", ""), // für „vor 13 Uhr“
  otherLanguage: "English",

  /* Feste Texte aus index.html: Schlüssel stehen dort als data-text und data-label */
  page: {
    dayBar: "Tagesverlauf mit Mittagsruhe", energy: "Energie", relationship: "Fr. Kowalke:", cash: "Kasse", records: "Akten", bylaws: "Ordnung",
    rules: "Stand der drei Regeln", map: "Gartenkarte der Parzelle 17", seeds: "Saatgut", colony: "Kolonie „Abendfrieden e. V.“",
    updateHint: "Es gibt eine neue Version des Spiels. „Update laden“ startet es neu, Ihr Spielstand bleibt erhalten.",
  },
  app: { install: "Installieren", update: "Update laden", loading: "Lädt …" },
  sound: { on: "Ton an", effects: "Nur Effekte", off: "Ton aus" },
  signs: { lawn: "Rasen ruht" },

  /* Namen. info erscheint bei der Auswahl und in der Vereinsordnung, ohne Punkt am Ende */
  items: {
    radish: { name: "Radieschen", singular: "Radieschen", plural: "Radieschen" },
    lettuce: { name: "Salat", singular: "Salat", plural: "Salate" },
    tomato: { name: "Tomaten", singular: "Tomate", plural: "Tomaten" },
    carrot: { name: "Möhren", singular: "Möhre", plural: "Möhren", info: "Einmal gießen reicht zwei Nächte" },
    zucchini: { name: "Zucchini", singular: "Zucchini", plural: "Zucchini", info: "Trägt dreimal, alle zwei Tage" },
    pea: { name: "Erbsen", singular: "Erbse", plural: "Erbsen", info: "Die nächste Aussaat dort wächst einen Tag schneller" },
    squash: { name: "Kleinkürbis", singular: "Kleinkürbis", plural: "Kleinkürbisse", info: "Braucht lange, bringt am meisten Geld" },
    strawberry: { name: "Erdbeeren", singular: "Erdbeere", plural: "Erdbeeren", info: "Trägt zweimal und ist Frau Kowalkes liebstes Geschenk" },
    kohlrabi: { name: "Kohlrabi", singular: "Kohlrabi", plural: "Kohlrabi", info: "Jede Ernte bringt zwei Stück" },
    cress: { name: "Kresse", singular: "Kresse", plural: "Kressen", info: "Ist über Nacht erntereif" },
    pot: { name: "Blumentopf", info: "Drei nebeneinander zählen bei der Begehung extra" },
    gnome: { name: "Halber Gartenzwerg", info: "Rund um ihn verwildert beim Wochenwechsel nichts" },
    hedgehogHouse: { name: "Igelhaus", info: "Jedes Tagesgespräch bringt etwas mehr" },
    bench: { name: "Gartenbank", info: "Einmal täglich hinsetzen: 3 Energie zurück" },
    rainBarrel: { name: "Regentonne", info: "Gießt jeden Morgen die vier Felder direkt daneben" },
    lantern: { name: "Laterne", info: "Der Tag dauert bis 21 Uhr, außer am Tag der Begehung" },
    birdBath: { name: "Vogeltränke", info: "Jeden Morgen 2 Energie mehr" },
    roseArch: { name: "Rosenbogen", info: "Zählt bei der Begehung als zwei Gestaltungspunkte" },
  },
  tools: { hoe: "Hacke", can: "Gießkanne", seed: "Saatgut", shears: "Heckenschere", decor: "Dekoration" },
  seedInfo: (n, seed, sale) => `${days(n)}, ${money(seed)}, bringt ${money(sale)}`,
  seedInfoShort: (n, seed, sale) => `${days(n)}, ${seed}\u00a0→\u00a0${sale}\u00a0€`,
  views: { hut: "Laube", bed: "Beet", fence: "Zaun" },
  relationship: ["frostig", "reserviert", "dienstlich", "wohlwollend", "fast herzlich"],

  /* Anzeige */
  day: (day, days) => `Tag ${day} von ${days}`,
  weekDay: (week, day, days) => `Woche ${week}, Tag ${day} von ${days}`,
  quietNow: "Mittagsruhe", choirNow: "Chorprobe",
  basket: "Korb: ", basketEmpty: "Korb leer",
  warningsShort: (n, max) => `Abmahnungen: ${n} (bei ${max} ist Schluss)`,
  harvests: n => n === 1 ? "1 Ernte" : `${n} Ernten`,
  steps: {
    label: (i, n) => `Schritt ${i} von ${n}:`,
    hoe: "Hacke nehmen (1), ein Feld hacken (E)", seed: "Dort etwas säen (3, dann E)", can: "Gießen, sonst wächst nichts (2, dann E)", talk: "Frau Kowalke am Zaun grüßen", sleep: "Weitergärtnern, dann in der Laube schlafen",
    sale: "<b>Ernte im Korb:</b> an der Laube verkaufen oder verschenken", decor: "<b>Neu:</b> Dekoration nehmen (5), auf Erde oder Rasen stellen (E)", gate: "<b>Neu:</b> Das Gartentor unten links geht auf. Dahinter liegt der Hauptweg",
  },
  hint: { walk: "Laufen mit WASD, Pfeiltasten oder Klick", walkTouch: "Antippen, um hinzulaufen", energy: ", 1 Energie", loud: "Achtung, das ist laut!", afterHours: "Achtung, das Werkzeug hat Feierabend!" },

  /* Stand der Regeln */
  rules: {
    hedge: (cm, max) => `Hecke ${meters(cm)} m (höchstens ${meters(max)} m)`,
    fields: (n, min) => `Felder bestellt: ${n} von mindestens ${min}`,
    fieldsSeason: (n, min) => `Diese Woche bestellt: ${n} von mindestens ${min}`,
    quiet: (n, max) => `Mittagsruhe gestört: ${n} mal (höchstens ${max})`,
    names: ["Höhe der Hecke", "Bepflanzung", "Mittagsruhe"],
    even: (n, min) => `Tomatenbeete: ${n} (gerade, ab ${min})`,
    red: (n, day) => `Rotes an Tag ${day} geerntet: ${n} (keines erlaubt)`,
    variety: (n, max) => `Sorten im Beet: ${n} von ${max}`,
    varietySeason: (n, max) => `Radieschen, Salat, Tomaten im Beet: ${n} von ${max}`,
    edge: (n, max) => `Streifen am Zaun: ${n} von ${max}`,
    neighbors: n => `Radieschen neben Salat: ${n} mal (nie erlaubt)`,
    privacy: min => `Hecke mindestens ${meters(min)} m`,
    cash: (n, max) => `Kasse: ${money(n)} (höchstens ${money(max)})`,
    watering: (n, hour, max) => `Nach ${hour} Uhr gegossen: ${n} mal (höchstens ${max})`,
    gifts: n => `Geschenke an Fr. Kowalke: ${n} (keine erlaubt)`,
    showBasket: (n, min) => `Gemüse im Korb: ${n} von ${min}`,
    symmetry: n => `Links und rechts ungleich: ${n} mal (nie erlaubt)`,
    greeting: (n, min) => `Tage mit Gespräch am Zaun: ${n} (mindestens ${min})`,
    afterHours: (n, hour, max) => `Werkzeug nach ${hour} Uhr: ${n} mal (höchstens ${max})`,
    eased: { // mit genehmigtem Antrag
      even: (n, min) => `Tomatenbeete: ${n} (ab ${min}, auch ungerade)`,
      red: (n, day, max) => `Rotes an Tag ${day} geerntet: ${n} (höchstens ${max})`,
      neighbors: (n, max) => `Radieschen neben Salat: ${n} mal (höchstens ${max})`,
      gifts: (n, max) => `Geschenke an Fr. Kowalke: ${n} (höchstens ${max})`,
      symmetry: (n, max) => `Links und rechts ungleich: ${n} mal (höchstens ${max})`,
    },
  },

  /* Vereinsordnung und Anleitung */
  bylaws: {
    title: "Vereinsordnung, Kurzfassung", good: "in Ordnung", bad: "zu beanstanden",
    warnings: (n, max) => `<b>Abmahnungen:</b> ${n}. Bei der ${max}. ist die Parzelle weg.`, warningsOffice: (n, max) => `<b>Abmahnungen:</b> ${n}. Bei der ${max}. ist das Amt weg.`,
    leniency: "<b>Ermessen der Vorsitzenden:</b> Ist Frau Kowalke wohlwollend (weiße Marke im Balken), sieht sie über einen Verstoß hinweg. Gespräche und Gemüse helfen, Lärm schadet.",
    leniencySeason: " In der Saison kostet das Wegsehen viel Wohlwollen.",
    compost: n => `<b>Kompost:</b> einmal täglich ${n} Portionen, kostenlos. Damit wächst die nächste Aussaat einen Tag schneller.`,
    decor: "<b>Dekoration</b> (Taste 5): auf freie Erde oder Rasen, wieder einpacken geht jederzeit.",
    resume: "Weitergärtnern",
  },
  tutorial: { title: "Handhabung des Gartens", text: "Frau Kowalke steht rechts am Zaun. Man kann mit ihr reden. Man sollte.", go: "An die Arbeit" },

  guide: { title: "Merkblatt für neue Mitglieder", button: "Spielanleitung", close: "Gelesen und verstanden" },

  /* „Was ist neu?“. Die Einträge selbst stehen in CHANGELOG.de.md */
  news: {
    button: "Was ist neu?", unread: n => n === 1 ? "1 ungelesene Version" : `${n} ungelesene Versionen`, isNew: "Neu für Sie",
    today: "Heute", yesterday: "Gestern", time: t => `${t} Uhr`, version: v => `Version ${v}`,
    newer: "Neuere Versionen", older: "Ältere Versionen", page: (n, all) => `Seite ${n} von ${all}`, close: "Zur Kenntnis genommen",
  },

  /* Aktenordner */
  records: {
    title: "Aktenordner Parzelle 17", open: "Aktenordner ansehen", button: "Aktenordner", close: "Ordner schließen",
    times: n => `${n} mal erhalten`, notYet: "Noch nicht erteilt", stamp: t => `Stempel „${t}“`,
    kept: n => `${n} mal eingehalten`, neverKept: "noch nie eingehalten", notIssued: "Noch nicht erlassen", unknown: "Aktenzeichen unbekannt",
    endings: (n, all) => `Ausgänge der Saison: ${n} von ${all}`, secondEndings: (n, all) => `Ausgänge des zweiten Jahres: ${n} von ${all}`, reached: n => `${n} mal erreicht`, notReached: "Noch nicht erreicht", sealed: "Akte versiegelt",
    ruleKept: "eingehalten", ruleBroken: "verletzt",
    week: n => `Woche ${n}`, seasonWeek: (season, week) => `Saison ${season}, Woche ${week}`,
    summary: (started, done) => `Begonnene Wochen: <b>${started}</b>, abgeschlossen: <b>${done}</b>.`,
    empty: " Der Ordner ist noch leer. Er riecht aber schon nach Verwaltung.",
    verdicts: (n, all) => `Bescheide: ${n} von ${all}`, amendments: (n, all) => `Nachträge eingehalten: ${n} von ${all}`,
    finds: (n, all) => `Fundsachen: ${n} von ${all}`, findChoice: { keep: "behalten", return: "zurückgegeben", report: "ordnungsgemäß gemeldet" }, notFound: "Noch nicht gefunden", underground: "liegt vermutlich im Boden",
    lastWeeks: "Letzte Wochen", season: "Saison",
    seasonSummary: (started, done) => `Begonnene Saisons: <b>${started}</b>, darin abgeschlossene Wochen: <b>${done}</b>.`,
    shred: "Akten vernichten", shredHint: "löscht nur den Ordner", shredTitle: "Aktenvernichtung",
    shredText: "Alle Bescheide gehen unwiderruflich verloren. Frau Kowalke besitzt allerdings Durchschläge.",
    shredNo: "Nein, aufbewahren", shredYes: "Ja, vernichten",
  },

  /* Startbildschirm und Moduswechsel */
  start: {
    screen: "Zum Startbildschirm", screenHint: "der Spielstand bleibt", back: "Zurück zur Auswahl",
    week: "Eine Woche", weekText: days => `${days} Tage bis zur Begehung, dann ein Bescheid. Dauert etwa 10 Minuten.`,
    weekBegin: "Woche beginnen", weekNew: "Neue Woche beginnen", last: t => `Zuletzt: ${t}`, lastVerdict: "Letzter Bescheid", resume: "Weitergärtnern",
    season: "Eine Saison", seasonText: weeks => `${weeks} Wochen, in denen Garten, Geld und Ruf bleiben. Am Ende steht die Große Begehung.`, seasonNew: "Neue Saison beginnen", lastSeason: "Letzter Saisonbescheid",
    seasonBegin: "Saison beginnen", seasonResume: "Saison fortsetzen", seasonLost: "Die letzte Parzelle ist weg",
    status: (day, days, time) => `Tag ${day} von ${days}, ${time} Uhr`, seasonStatus: (week, day, days, time) => `Woche ${week}, Tag ${day} von ${days}, ${time} Uhr`,
    ended: week => `Woche ${week}: Der Bescheid liegt vor`, transition: week => `Woche ${week} beginnt`, waiting: week => `Woche ${week} wartet`, finale: "Der Saisonbescheid liegt vor",
    welcome: "Willkommen zurück. Ihre Akte lag noch auf dem Tisch.",
  },
  /* Gang der Uhr */
  pace: {
    button: name => `Uhr: ${name}`, title: "Gang der Vereinsuhr", names: { leisurely: "gemächlich", usual: "üblich", brisk: "verschärft" },
    options: { leisurely: "Gemächlich, zum Lesen und Gestalten", usual: "Üblich, laut Satzung", brisk: "Verschärft, für Geübte" },
    hint: (n, current) => `ein Tag dauert höchstens ${String(n).replace(".", ",")} ${n === 1 ? "Minute" : "Minuten"}${current ? ", so geht sie jetzt" : ""}`,
    text: "<p>Die Uhr am Vereinsheim lässt sich verstellen. Frau Kowalke weiß davon und hat es als Wartung verbucht.</p><p>Energie, Wachstum und Regeln bleiben bei jedem Gang gleich. Er gilt für Woche und Saison und lässt sich jederzeit ändern.</p>",
  },
  /* Spielstand auf ein anderes Gerät mitnehmen */
  transfer: {
    button: "Gerät wechseln", title: "Umzug der Akte", locale: "de-DE",
    text: "<p>Ihr Spielstand liegt nur auf diesem Gerät. Für den Umzug wird daraus eine Datei: hier mitnehmen, auf dem anderen Gerät einlesen. Woche, Saison und Aktenordner sind enthalten.</p><p>Danach führt jedes Gerät seine eigene Akte. Frau Kowalke findet, zwei Akten seien besser als eine.</p>",
    export: "Spielstand mitnehmen", exportHint: "als Datei", exportEmpty: "noch nichts vorhanden", import: "Spielstand einlesen", importHint: "Datei auswählen",
    exportedTitle: "Akte ausgehändigt", downloaded: "<p>Die Datei liegt bei Ihren Downloads. Bringen Sie sie auf das andere Gerät, zum Beispiel per E-Mail.</p>", shared: "<p>Die Datei ist unterwegs.</p>",
    exported: "<p>Öffnen Sie das Spiel auf dem anderen Gerät und wählen Sie dort „Gerät wechseln“ und „Spielstand einlesen“. Hier bleibt alles, wie es ist.</p>", done: "Zur Kenntnis genommen",
    receiveTitle: "Eine Akte trifft ein", inFile: date => date ? `In der Datei (${date})` : "In der Datei", here: "Bisher auf diesem Gerät", missing: "nicht vorhanden", verdicts: n => n === 1 ? "1 Bescheid" : `${n} Bescheide`,
    replace: "Was die Datei enthält, ersetzt den bisherigen Stand auf diesem Gerät. Das lässt sich nicht rückgängig machen.", no: "Nein, alles so lassen", yes: "Ja, Spielstand übernehmen",
    receivedTitle: "Akte übernommen", received: "<p>Vollständig, ungeknickt und ohne Kaffeeflecken. Frau Kowalke hat zweimal nachgesehen.</p>", toGarden: "Zum Garten",
    failedTitle: "Annahme verweigert", unknownFile: "<p>Diese Datei ist kein Spielstand von Parzelle 17, oder sie ist beschädigt. Es wurde nichts verändert.</p>",
    otherVersion: "<p>Der Spielstand stammt aus einer anderen Fassung des Spiels. Laden Sie das Spiel auf beiden Geräten neu und nehmen Sie den Stand dann noch einmal mit. Es wurde nichts verändert.</p>",
    failed: "<p>Der Spielstand ließ sich nicht übernehmen. Auf diesem Gerät gilt weiter der bisherige.</p>",
  },
  restart: {
    title: "Antrag auf Neubeginn", keepsRecords: "Der Aktenordner bleibt erhalten.", no: "Nein, alles so lassen", yes: "Ja, neu beginnen",
    week: "Woche neu beginnen", weekText: "Der bisherige Garten wird dabei restlos vergessen. Frau Kowalke wird so tun, als wüsste sie von nichts.",
    season: "Saison neu beginnen", seasonText: "Garten, Kasse, Beziehung und Abmahnungen dieser Saison werden restlos vergessen. Frau Kowalke wird sich Mühe geben.",
  },
  handover: { title: "Übergabebescheid", accept: "Ich nehme die Parzelle an", titleSeason: "Übergabebescheid für eine Saison", acceptSeason: "Ich nehme die Parzelle für acht Wochen an", acceptSeasonHint: "jederzeit unterbrechbar", titleSecond: "Ernennung zum Zweiten Vorsitz", acceptSecond: "Ich trete das Amt an" },

  /* Zweites Pachtjahr */
  years: {
    title: "Welches Pachtjahr?", text: "<p>Beide Jahre sind für sich spielbar. Es gibt nur einen Spielstand für die Saison: Er wird erst ersetzt, wenn Sie die Parzelle annehmen.</p>",
    second: "Das zweite Pachtjahr", secondHint: "acht Wochen, mit eigenem Amt", first: "Noch einmal das erste Jahr", firstHint: "acht Wochen, von vorn", take: "Das zweite Pachtjahr antreten",
    status: t => `Zweites Jahr, ${t}`,
  },
  drafts: {
    title: week => `Woche ${week}: Drei Entwürfe`, enact: t => `${t} erlassen`, benefit: "Gegenleistung:", pleases: t => `Freut: ${t}`, hits: t => `Trifft: ${t}`,
  },
  gate: { open: "Durch das Gartentor auf den Hauptweg", shut: "Am Gartentor rütteln", stuck: "Das Tor klemmt. Der Antrag auf ein neues Scharnier läuft.", home: "Zurück in den eigenen Garten" },
  path: {
    talk: t => `${t} am Zaun ansprechen`, absent: t => `${t} ist noch nicht zu sprechen. Man hört es, aber man sieht niemanden.`, bench: "Die Bank ansehen", benchLook: "Eine Bank, zwei Plätze, kein Schild. Jemand hat vergessen, etwas zu verbieten.",
    stages: ["Man kennt sich vom Sehen.", "Sie werden geduldet. Das ist hier viel.", "Sie sind eingeladen. Ohne Datum, das heißt: immer."], stage: ["bekannt", "geduldet", "eingeladen"],
    private: "Privat plaudern", duty: "Dienstgang antreten", dutyDone: "für diese Woche erledigt", takes: n => n === 60 ? "dauert eine Stunde" : `dauert ${n / 60} Stunden`, later: "Weitergehen",
    silent: "Sie stehen eine Weile nebeneinander am Zaun. Es ist alles gesagt, und zwar gut.", trade: "Heute nicht", goodbye: "Auf Wiedersehen", busy: "Verstehe",
    found: t => `Dienstgang: ${t}`, note: "Notieren", noteHint: "gefällt Frau Kowalke, kostet Vertrauen", cough: "Husten und umblättern", coughHint: "bringt Vertrauen, Frau Kowalke hört es", help: "Mit anpacken, bevor es jemand sieht", helpHint: n => `${n} Energie, es bleibt nichts zu notieren`,
    freeSeeds: n => `Drei Tütchen ohne Aufschrift: Die nächsten ${n} Aussaaten kosten nichts.`, loophole: "Das Wort der Vier steht im Formular. Abgelehnt wird dieser Antrag nicht.",
    neighbors: "Am Hauptweg:", hours: until => `<b>Hauptweg:</b> ein Besuch am Tag, außerhalb der Mittagsruhe und bis ${until} Uhr. Am Tag der Begehung bleibt das Tor zu.`,
  },

  /* Laube */
  hut: {
    title: "Die Laube", basket: t => `Im Korb: ${t}.`, empty: "Es riecht nach Holz, Kaffee und Satzung. Geerntetes Gemüse lässt sich hier verkaufen oder verschenken.",
    sell: "Ernte verkaufen", sellHint: n => `alles zusammen ${money(n)}`, sellEmpty: "Korb leer, erst ernten",
    gift: "Geschenkkorb für Frau Kowalke packen", giftRefused: "nimmt sie nicht mehr an", giftEnough: "heute genug geschenkt", giftResting: "sie ruht gerade",
    coffee: "Kaffee trinken", coffeeHint: "eine Stunde vergeht", coffeeDone: time => `Kaffee, schwarz, geräuschlos. Es ist ${time} Uhr.`,
    donate: "Spendendose", donateHint: "Vereinsheim, Verschiedenes",
    wait: "Auf die Begehung warten", waitHint: "beendet die Woche", sleep: "Schlafen gehen", sleepEnergy: n => `noch ${n} Energie übrig`, sleepHint: "beendet den Tag", sleepUnnoticed: "Achtung, am Hauptweg gewesen, aber nicht am Zaun", sleepNoGreeting: "Achtung, heute noch kein Gespräch am Zaun", leave: "Wieder hinaus",
  },
  application: {
    apply: "Antrag stellen", fee: n => `Gebühr ${money(n)}`, used: "diese Woche schon gestellt",
    title: "Antrag auf Ausnahme", odds: t => `<b>Aussichten:</b> ${t}. Frau Kowalke entscheidet nach Aktenlage. Und nach Laune.`, chances: ["ungewiss", "vertretbar", "günstig"],
    decision: "Entscheidung über Ihren Antrag", requested: "Beantragt:", granted: "Bewilligt:", exemption: "Ausnahme in dieser Woche:",
    stamps: { granted: "Genehmigt", rejected: "Abgelehnt", changed: "Anders genehmigt" }, done: { granted: "Verbindlichsten Dank", rejected: "Zur Kenntnis genommen", changed: "Das nehme ich auch" },
  },
  sale: {
    title: "Verkauf ab Laube", text: "Der Verkauf erfolgt auf Vertrauensbasis. Die Vertrauensbasis ist abgeschlossen, der Schlüssel liegt unter der Matte.",
    all: "Alles verkaufen", some: t => `${t} verkaufen`, done: n => `Verkauft für ${money(n)}. Quittung in dreifacher Ausfertigung.`,
  },
  back: "Zurück", next: "Weiter",

  /* Frau Kowalke */
  kowalke: {
    name: "Frau Kowalke", title: "Frau Kowalke, 1. Vorsitzende", pale: "Frau Kowalke, sehr blass",
    resting: "Frau Kowalke ruht", restingText: "Sie liegt im Liegestuhl, die Augen geschlossen, das Klemmbrett auf dem Bauch. An der Rückenlehne hängt ein Schild: „Ansprache ab 15 Uhr.“", tiptoe: "Auf Zehenspitzen weitergehen",
    pleased: "Sie wirkt eine Spur weniger dienstlich.", cross: "Der Bleistift kratzt hörbar über das Papier.", neutral: "Sie nickt. Einmal.",
    handOver: "Gemüse überreichen", enough: "heute genug", goodDay: "Einen geordneten Tag noch", later: "Später",
  },
  gift: {
    title: "Zuwendung an die Vorsitzende", text: "Was soll es sein? Jeweils ein Stück, höchstens zwei Zuwendungen am Tag.", forbidden: "Achtung: Zuwendungen sind diese Woche per Nachtrag untersagt.",
    give: t => `${t} verschenken`, left: n => `noch ${n} im Korb`, nothing: "Doch nichts", welcome: "Gern geschehen", understood: "Verstanden",
  },
  pumpkin: {
    raise: "Auf den Riesenkürbis ansprechen",
    friend: "Er ist wunderschön. Von mir erfährt es niemand.", friendHint: "Freundschaft", friendDone: "Dienstag passt mir gut",
    leverage: "§ 14 b, Frau Kowalke. Fünf Kilo. Wir verstehen uns?", leverageHint: "Druckmittel", leverageDone: "Wir verstehen uns",
    leverageText: "Bei der Begehung wird ein Verstoß übersehen. Geschenke nimmt sie von Ihnen nicht mehr an.",
    leverageSeason: "Bei einer einzigen Begehung dieser Saison wird ein Verstoß übersehen. Bis dahin: Geschenke nimmt sie von Ihnen nicht mehr an.",
    nothing: "Ein schöner Sichtschutz. Ich habe nichts gesagt.",
    gapTitle: "Eine lose Latte", gapNothing: "Natürlich. Nichts gesehen.", foundTitle: "Verstoß gegen § 14 b", foundDone: "Die Latte leise zurückschieben",
  },

  reading: {
    title: "Vorlesestunde", chapter: (n, all) => `Kapitel ${n} von ${all}`, again: "noch einmal von vorn", heading: (book, n) => `${book}, Kapitel ${n}`, nothing: "Heute nicht",
    cake: n => n ? `Auf dem Zaunpfahl steht danach ein Stück Marmorkuchen. Versehentlich. <b>${n} Energie zurück.</b>` : "Auf dem Zaunpfahl steht danach ein Stück Marmorkuchen. Versehentlich.",
    bookmark: "Lesezeichen einlegen", close: "Das Buch zuklappen", tuesdays: "Dienstags",
  },

  games: { // Mini-Games
    skip: "Überspringen",
    hedge: {
      title: "Hecke nach Augenmaß", label: "Heckenkante mit Schere zwischen zwei Pfosten", result: "Frau Kowalke legt die Wasserwaage an", skipHint: "geschnitten ist sie trotzdem",
      how: "Ziehen Sie die Schere nach rechts und halten Sie die Kante auf Höhe der Schnur. Die Schnur reicht nur für den Anfang. Der Verein musste sparen.", keys: "Tastatur: <kbd>→</kbd> schneiden, <kbd>↑</kbd> <kbd>↓</kbd> gegenhalten",
      noHarm: "Sie nickt trotzdem. Geschnitten ist geschnitten.",
    },
    form: {
      title: "Formular 17b", how: "Bitte kreuzen Sie sorgfältig an. Ein sauberes Formular verbessert die Aussichten.", toStamp: "Weiter zum Stempel", skip: "Von Frau Kowalke ausfüllen lassen", skipHint: "übliche Aussichten",
      fields: { purpose: "Beantragt wird", parcel: "Nummer der Parzelle", day: "Heute ist Tag", quietEnd: "Die Mittagsruhe endet um", chair: ["Den Vorsitz führt", "Frau Kowalke", "die Hecke", "wechselnd"], reason: ["Begründung (bitte freilassen)", "dringend", "sehr dringend", "aus Neigung"] },
      result: "Ihr Formular:", right: (n, all) => `${n} von ${all} Feldern richtig`,
    },
    stamp: {
      title: "Der Stempel", label: "Formular mit Stempelkästchen, darüber schwebt ein Stempel", form: "Formular 17b", here: "Nur hier stempeln", imprint: "Eingegangen", press: "Stempeln",
      how: "Der Stempel ist alt und hat seinen eigenen Willen. Drücken Sie zu, wenn er genau über dem Kästchen schwebt.", keys: "Tastatur: <kbd>E</kbd> stempeln",
      grades: { neat: "Stempel sitzt", fair: "Stempel leicht versetzt", sloppy: "Stempel auf Wanderschaft" },
    },
  },
  finds: { // beim Hacken aufgetaucht
    title: t => `Fundsache: ${t}`, keep: "Behalten", keepHint: n => `macht Freude, ${n} Energie zurück`, report: "Ordnungsgemäß melden", reportHint: n => `Formular, dauert ${n} Minuten`,
    register: "Register der Fundsachen:", registered: (n, all) => `${n} von ${all} eingetragen. Es liegt im Aktenordner.`, done: "Weiterhacken",
  },

  /* Kompost, Nacht und Aushang */
  compost: { resting: "Der Kompost ruht. Er arbeitet nach Dienstplan, morgen wieder.", done: n => `${n} Portionen Kompost. Die nächsten Aussaaten wachsen einen Tag schneller.` },
  morning: {
    title: (day, days) => `Aushang, Tag ${day} von ${days}`, noted: "Zur Kenntnis genommen",
    hedge: cm => `Die Hecke misst jetzt ${meters(cm)} m.`,
    grown: n => `${n} ${beds(n)} ${n === 1 ? "ist" : "sind"} über Nacht gewachsen.`,
    thirsty: n => `<b>${n} ${beds(n)} ${n === 1 ? "war" : "waren"} nicht gegossen</b> und ${n === 1 ? "hat" : "haben"} das Wachstum eingestellt.`,
    ripe: n => `<b>${n} ${beds(n)} ${n === 1 ? "ist" : "sind"} erntereif.</b>`,
  },
  noticeEffects: { // erscheint unter dem Aushang und in der Vereinsordnung
    label: "Gilt heute:",
    rain: w => `Alle gehackten Beete sind gegossen. Die Hecke ist über Nacht ${w.growth} statt ${w.usual} cm gewachsen.`,
    openDay: w => `Gemüse bringt beim Verkauf rund ${w.percent} % mehr.`,
    choir: w => `Von ${w.from} bis ${w.to} Uhr stört kein Lärm die Mittagsruhe.`,
    compost: w => `Der Kompost gibt ${w.portions} Portionen mehr als sonst.`,
    heat: w => `Die Mittagsruhe beginnt schon um ${w.from} Uhr. Dafür ist die Hecke über Nacht nicht gewachsen.`,
  },
  bedtime: time => `${time} Uhr. Nachtruhe. Auch für Sie.`,

  /* Begehung und Bescheid */
  inspection: {
    title: "Die Begehung", begin: "Bitte sehr", names: ["Regel 1: Höhe der Hecke", "Regel 2: Bepflanzung", "Regel 3: Mittagsruhe"], amendment: t => `Nachtrag: ${t}`,
    breach: "Verstoß", met: "Erfüllt", impression: "Gesamteindruck",
    hearing: "Anhörung", pumpkin: "Da wäre noch die Sache mit dem Riesenkürbis.", stand: "Nein. Ich stehe zu meinem Garten.", toVerdict: "Zum Bescheid",
  },
  verdict: {
    overlooked: "übersehen", breach: "Verstoß", met: "erfüllt", exempt: "mit Ausnahme",
    harvests: "Ernten insgesamt", cash: "Vereinskasse, Endstand", relationship: "Verhältnis zu Frau Kowalke", newAmendments: "mit neuen Nachträgen",
    harvestsWeek: "Ernten diese Woche", cashWeek: "Kasse", warnings: "Abmahnungen", warningsOf: (n, max) => `${n} von ${max}`,
    title: (week, t) => `Woche ${week}: ${t}`, handInKey: "Den Schlüssel abgeben", handInBoard: "Das Klemmbrett abgeben", review: "Zum Rückblick auf die Saison", hangUp: "Abmahnung aufhängen", choose: "Vergünstigung auswählen",
  },
  appeal: { // Einspruch gegen eine Abmahnung
    open: "Einspruch einlegen", hint: "ein Versuch", used: "wurde zurückgewiesen", spent: "in dieser Saison schon stattgegeben",
    title: "Einspruch gegen die Abmahnung", back: "Doch lieber nicht", decision: "Entscheidung über Ihren Einspruch", cited: "Sie beriefen sich auf:", correct: "Richtig wäre gewesen:", waived: "geduldet",
    stamps: { upheld: "Stattgegeben", dismissed: "Zurückgewiesen" }, done: { upheld: "Zum neuen Bescheid", dismissed: "Zurück zur Abmahnung" },
  },
  certificate: { // Bescheid als Bild
    open: "Bescheid als Bild", title: "Beglaubigte Abschrift", share: "Teilen", save: "Bild speichern", back: "Zurück zum Bescheid", file: "bescheid-parzelle-17.png",
    week: "Parzelle 17, Einzelwoche", seasonWeek: (season, week) => `Parzelle 17, Saison ${season}, Woche ${week}`, season: n => `Parzelle 17, Bescheid über die Saison ${n}`,
    meters: cm => `${meters(cm)} m`, board: "Der Vorstand", signature: "gez. Kowalke", office: "1. Vorsitzende",
    message: t => `Parzelle 17 hat einen Bescheid erhalten: ${t}. Selbst eine Parzelle übernehmen:`,
    alt: (title, stamp, quote) => `${title}, Stempel „${stamp}“. Frau Kowalke: „${quote}“`,
  },

  /* Saison */
  unlock: {
    crop: (x, info) => `Sorte: ${days(x.days)}, kostet ${money(x.seed)}, bringt ${money(x.sale)}. ${info}.`, decor: (x, info) => `Dekoration: ${money(x.price)}. ${info}.`,
    request: t => `${t} beantragen`, newCrop: "neue Gemüsesorte", newDecor: "neue Dekoration",
  },
  review: { spotless: "Wochen ohne Beanstandung", decor: "Aufgestellte Dekoration", donated: "Gespendet" },
  week: { title: (week, weeks) => `Woche ${week} von ${weeks}`, granted: t => `Neu bewilligt: ${t}.`, begin: week => `Woche ${week} beginnen`, newSeason: "Eine neue Saison beginnen" },
  donation: { title: "Die Spendendose", titleBoth: "Die Spendendosen", progress: (n, target) => `${n} von ${money(target)}`, table: (n, target) => `Tisch ${n} von ${money(target)}`, bench: (n, target) => `Bank ${n} von ${money(target)}`, pumpkin: (n, target) => `Günther ${n} von ${money(target)}`,
    balance: (fund, cash) => `In der Dose: <b>${money(fund)}</b>. In Ihrer Kasse: <b>${money(cash)}</b>.`, give: n => `${money(n)} einwerfen`, leaves: n => `danach bleiben ${money(n)}` },
  decor: {
    stored: n => `${n} im Schuppen`, placed: "steht im Garten", price: (price, n) => `${money(price)}${n ? `, ${n} aufgestellt` : ""}`,
    look: t => `${t} betrachten`, sit: n => `Auf die Bank setzen (eine Stunde, ${n} Energie zurück)`, pack: t => `${t} wieder einpacken`,
    occupied: "Hier wächst schon etwas. Dekoration braucht freie Erde oder Rasen",
    tooMany: max => `Mehr als ${max} Blumentöpfe wären eine Gärtnerei`, onlyOne: t => `${t}: zulässig ist ein Stück je Parzelle`,
    tooExpensive: (t, price, cash) => `${t} kostet ${money(price)}. In der Kasse: ${money(cash)}`,
    place: (t, price) => `${t} aufstellen (${price ? money(price) : "aus dem Schuppen"})`, note: t => `Zettel am Zaun: „${t}“`,
    points: n => `Gestaltung: <b>${n} ${n === 1 ? "Punkt" : "Punkte"}</b>. Das Wohlwollen steigt.`,
  },

  /* Was E an dieser Stelle täte */
  action: {
    hut: "Laube betreten (verkaufen, schlafen)", compost: "Kompost holen (kostenlos)", compostUsed: "Kompost ist für heute verbraucht", talk: "Mit Frau Kowalke reden", gap: "Durch die lose Latte sehen", readAloud: "Günther vorlesen (dauert eine Stunde)", fence: "Zaun betrachten",
    needShears: "Für die Hecke braucht es die Heckenschere (Taste 4)", trim: cm => `Hecke um ${cm} cm schneiden`, onlyHedge: "Die Heckenschere ist für die Hecke. Es steht im Namen.",
    harvest: x => `${x.plural} ernten (kostenlos)`, noRed: "Achtung, heute nichts Rotes!", redPicked: "Rotes Gemüse am Donnerstag. Das ist ein Verstoß.",
    weedFirst: "Erst das Unkraut hacken (Taste 1)", brambles: "Brombeeren roden (braucht zwei Durchgänge)", hoe: "Feld hacken", hoed: "Schon gehackt. Jetzt säen (Taste 3)", sowFirst: "Hier wächst noch nichts. Erst säen (Taste 3)",
    dig: (x, status) => `${x.plural} umgraben (${status})`, digTitle: "Antrag auf Umgraben", digText: x => `${x.plural} auf diesem Feld werden dem Kompost zugeführt. Das Saatgut wird nicht erstattet.`, digNo: "Doch stehen lassen", digYes: "Umgraben",
    tooExpensive: (x, price, cash) => `${x.name} ${x.name === x.plural ? "kosten" : "kostet"} ${money(price)}. In der Kasse: ${money(cash)}`,
    sow: x => `${x.name} säen (${money(x.seed)}, ${days(x.days)}`, goodSoil: ", guter Boden", withCompost: ", mit Kompost",
    water: x => `${x.plural} gießen`, stillWet: x => `${x.plural}: noch feucht`, watered: x => `${x.plural}: heute schon gegossen`, lateWater: "Achtung, außerhalb der Wasserzeiten!",
    afterHoursOnce: "Ein letzter Handgriff nach Feierabend. Einmal wird es hingenommen.", afterHoursAgain: "Schon wieder nach Feierabend gearbeitet. Das ist ein Verstoß.",
    lateOnce: "Nachmittags gegossen. Einmal wird es hingenommen.", lateAgain: "Schon wieder nachmittags gegossen. Das ist ein Verstoß.",
    status: (x, t) => `${x.plural}: ${t}`, growth: (n, wet) => `noch ${days(n)}, ${wet ? "heute gegossen" : "braucht Wasser (Taste 2)"}`,
    noEnergy: "Keine Energie mehr. Schlafen in der Laube hilft.", energyGone: "Feierabend: Die Energie ist aufgebraucht. In der Laube steht ein Bett.",
    exempt: "Das deckt Ihre Ausnahmegenehmigung. Frau Kowalke hat trotzdem kurz gezuckt.",
    noiseOnce: "Mittagsruhe gestört. Einmal ist zulässig. Einmal.", noiseAgain: n => `Mittagsruhe zum ${n}. Mal gestört. Das ist ein Verstoß.`,
  },
};
