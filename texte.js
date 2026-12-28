"use strict";
/* Alle längeren Texte des Spiels. */
const TEXTE = {
  start: `<p>Sehr geehrtes Neumitglied,</p>
<p>hiermit wird Ihnen die Parzelle 17 übergeben. Der Zustand gilt als <b>verwildert im Sinne der Gartenordnung</b>. Ihr Vorgänger nannte ihn „naturnah“. Er ist nicht mehr bei uns. Er wohnt jetzt in Bielefeld.</p>
<p>Am <b>Abend von Tag 7</b> erfolgt die Begehung durch die Vorsitzende, Frau Kowalke. Geprüft wird:</p>
<ol><li>Die Hecke ist höchstens <b>1,25 m</b> hoch.</li><li>Mindestens <b>16 der 48 Felder</b> sind bepflanzt oder wurden diese Woche beerntet.</li><li>Die Mittagsruhe (<b>13 bis 15 Uhr</b>) wurde höchstens einmal gestört.</li></ol>`,
  startWieder: `<p>Sehr geehrtes, inzwischen aktenkundiges Mitglied,</p>
<p>die Parzelle 17 ist erneut verwildert. Der Vorstand kann sich das nicht erklären und hat vorsorglich Sie eingetragen. Es ist Ihre Woche Nr. {nr}.</p>
<p>Es gelten unverändert: Hecke höchstens <b>1,25 m</b>, mindestens <b>16 Felder</b> bestellt, Mittagsruhe höchstens einmal gestört.</p>`,
  nachtraege: "Per Nachtrag gilt in dieser Woche außerdem:",

  // Zusatzregeln. list = Kommentar, wenn ein Schlupfloch benutzt wurde
  zusatz: {
    gerade: { name: "Tomatenparität", regel: "Tomatenbeete sind bei der Begehung nur in gerader Anzahl zulässig, mindestens zwei.",
      gut: "{n} Tomatenbeete. Eine gerade Zahl. Ich habe paarweise gezählt, es blieb keine übrig. Schön für die Tomaten.",
      schlecht: "{n} Tomatenbeete. Verlangt ist eine gerade Zahl ab zwei. Irgendwo hier fühlt sich eine Tomate allein. Verstoß." },
    rot: { name: "Roter Donnerstag", regel: "Rot ist donnerstags unerwünscht. An Tag 4 dürfen weder Radieschen noch Tomaten geerntet werden.",
      gut: "Am Donnerstag wurde nichts Rotes geerntet. Der Donnerstag dankt es Ihnen. Er sagt es nur nicht.",
      schlecht: "Am Donnerstag wurde Rotes geerntet. {n} mal. Vor aller Augen. Also vor meinen. Verstoß." },
    vielfalt: { name: "Sortenproporz", regel: "Bei der Begehung müssen Radieschen, Salat und Tomaten gleichzeitig im Beet stehen.",
      gut: "Radieschen, Salat und Tomaten sind anwesend. Damit ist das Gemüse beschlussfähig.",
      schlecht: "Es wachsen {n} von drei Sorten. Das Gemüse ist nicht beschlussfähig. Verstoß." },
    rand: { name: "Repräsentationsstreifen", regel: "Die sechs Felder ganz rechts am Zaun müssen vollständig bestellt sein. Dort sieht man sie am besten.",
      gut: "Der Streifen am Zaun ist vollständig. Ich sehe ihn von der Küche aus. Rein zufällig.",
      schlecht: "Am Zaun sind nur {n} von sechs Feldern bestellt. Ich schaue da jeden Morgen hin. Jeden Morgen. Verstoß." },
    nachbarn: { name: "Abstandsgebot", regel: "Radieschen und Salat dürfen nicht direkt nebeneinander stehen. Es gab 1962 einen Vorfall.",
      gut: "Radieschen und Salat halten Abstand. So kann 1962 endlich ruhen.",
      list: "Radieschen und Salat können sich nicht streiten, wenn sie nicht beide da sind. Das ist … zulässig. Und ein wenig traurig.",
      schlecht: "Radieschen direkt neben Salat, an {n} Stellen. Haben wir aus 1962 denn nichts gelernt? Verstoß." },
    sichtschutz: { name: "Mindestsichtschutz", regel: "Die Hecke muss mindestens {min} m hoch sein. Die Höchsthöhe gilt weiterhin. Der Vorstand sieht darin keinen Widerspruch.",
      gut: "Hoch genug für den Sichtschutz, niedrig genug für die Ordnung. Sie haben das Fenster getroffen. Es ist zehn Zentimeter breit.",
      schlecht: "{h} m. Man kann hineinsehen. Ich möchte gar nicht hineinsehen. Ich muss jetzt. Verstoß." },
    kasse: { name: "Gemeinnützigkeit", regel: "Bei der Begehung dürfen höchstens {max} € in der Kasse sein. Wir sind ein Verein, kein Konzern.",
      gut: "{n} € in der Kasse. Bescheiden. So hat der Verein auch angefangen. Und so ist er geblieben.",
      list: "{n} € in der Kasse und ein bemerkenswert voller Korb. Gemüse ist kein Bargeld. Ich habe leider selbst dafür gestimmt.",
      schlecht: "{n} € in der Kasse. Ab dieser Summe spricht man von Kapital. Verstoß." },
    giessen: { name: "Wasserzeiten", regel: "Gegossen wird nur vor {bis} Uhr. Ein Versehen pro Woche wird hingenommen.",
      gut: "Gegossen wurde zu den Wasserzeiten. Die Regentonne lässt ausrichten, sie habe gut geschlafen.",
      schlecht: "Nach {bis} Uhr wurde {n} mal gegossen. Nachmittagswasser ist für den Notfall. Und für Tee. Verstoß." },
    geschenke: { name: "Unbestechlichkeit", regel: "Zuwendungen an die Vorsitzende sind in dieser Woche untersagt. Auch Gemüse. Auch gut gemeintes.",
      gut: "Keine Zuwendungen. Vorbildlich unbestechlich. Ich hatte allerdings schon einen Teller hingestellt.",
      list: "Keine Zuwendungen. Dass wir beide über gewisse Dinge schweigen, gilt nicht als Zuwendung. Ich habe nachgesehen. Zweimal.",
      schlecht: "{n} Zuwendungen an die Vorsitzende. Sie waren sehr gut. Trotzdem. Verstoß." },
    schaukorb: { name: "Schaukorbpflicht", regel: "Zur Begehung liegen mindestens {stueck} Stück Gemüse im Korb. Der Anblick dient der Moral.",
      gut: "{n} Stück im Schaukorb. Die Moral hat sich messbar gehoben. Um einen Punkt.",
      schlecht: "{n} Stück im Schaukorb, verlangt sind {stueck}. Das ist kein Schaukorb. Das ist ein Korb. Verstoß." },
  },

  steuerung: `<div class="tasten"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> oder Pfeile</span><span>Laufen</span>
<span><kbd>E</kbd> oder Klick</span><span>Benutzen, ernten, reden</span>
<span><kbd>1</kbd> bis <kbd>4</kbd></span><span>Werkzeug wählen (<kbd>3</kbd> nochmals: andere Saat)</span>
<span><kbd>R</kbd></span><span>Vereinsordnung und Pause</span>
<span><kbd>F</kbd></span><span>Aktenordner mit allen Bescheiden</span></div>
<p><b>So wächst Gemüse:</b> hacken, säen, jeden Tag gießen, schlafen, ernten. Jede Aktion mit einem Werkzeug kostet 1 Energie.</p>`,

  schonGesprochen: ["Unser heutiges Gespräch ist bereits protokolliert.", "Für heute ist das Nötige gesagt. Morgen gibt es wieder etwas.", "Ich habe heute schon mehr geredet als im gesamten März."],

  geschenk: {
    radieschen: "Radieschen. Klein, rund, regelkonform. Ich nehme sie … zu den Akten.",
    salat: "Ein Salat. Der Kopf sitzt gerade. Das sieht man selten. Bei Salaten und bei Mitgliedern.",
    tomate: "Tomaten. Aus eigenem Anbau. Ich muss kurz etwas am Auge prüfen. Pollen. Es ist nichts.",
  },
  geschenkGrenze: "Mehr als zwei Zuwendungen am Tag müsste ich dem Kassenwart melden. Und der Kassenwart bin auch ich.",

  laerm: ["RUHE! Es ist Mittag!", "Das habe ich gehört. Und notiert.", "§ 7! PARAGRAF SIEBEN!", "Ich schlafe! Seit Jahren nicht mehr, aber es geht ums Prinzip!"],

  zaun: ["Ein Zaun, 90 cm, Fichte, senkrecht. Man spürt, dass hier jemand nachgemessen hat.",
         "Jede Latte trägt auf der Rückseite eine Nummer. Es fehlt keine.",
         "Weiter unten ist eine Latte locker. In dieser Kolonie grenzt das an Anarchie."],
  lueckeWach: `<p>Eine lose Latte. Dahinter schimmert etwas Großes, Orangefarbenes unter einer Plane.</p><p>Frau Kowalke steht auf einmal davor. Man hat sie nicht kommen hören.</p><p>„Da gibt es nichts zu sehen. <b>In der Mittagsruhe übrigens auch nicht</b>, da halte ich nämlich die Augen geschlossen.“</p>`,
  lueckeRuhe: `<p>Frau Kowalke ruht. Sie schieben die lose Latte beiseite und sehen genau hin.</p><p>Unter der Plane liegt <b>ein Kürbis von der Größe eines Kleinwagens</b>. Zulässig wären 5 kg. Er trägt eine selbst gestrickte Mütze und ein Schildchen: „Günther“.</p><p>Darüber ließe sich mit ihr reden. So oder so.</p>`,
  lueckeBekannt: "Günther ist seit gestern gewachsen. Die Mütze sitzt jetzt knapp.",

  kuerbisFrage: "Sie haben WAS gesehen? … Das ist kein Kürbis. Das ist ein … Sichtschutz. Ein runder.",
  kuerbisFreund: "Er heißt Günther. Ich wollte ihn nach vier Kilo ernten, vorschriftsmäßig. Dann hat er so … geschaut. Sie sind der erste Mensch, dem ich das sage. Wenn Sie möchten, dürfen Sie ihm dienstags etwas vorlesen.",
  kuerbisDruck: "Ich verstehe. So eine 17 sind Sie also. … Ich werde bei der Begehung an der passenden Stelle husten und umblättern. Einmal. Und kein Wort zu Günther, er ist empfindlich.",

  rufe: {
    allgemein: ["Weitermachen.", "Ich schaue nur. Dienstlich.", "Ihr Hut sitzt schief. Zulässig, aber schief.", "Mhm.", "Das Beet ist rechtwinklig. Im Großen und Ganzen.", "Ich bin gar nicht da."],
    hecke: ["{h} m. Ich sage nichts. Ich schreibe nur.", "Die Hecke hat jetzt eine Meinung.", "Über der Schnur beginnt die Willkür."],
    vorRuhe: ["Gleich ist Mittagsruhe. Ich erwähne es nur."],
    nett: ["Schön machen Sie … also, vorschriftsmäßig.", "Falls Sie Durst haben: Ich habe zu viel Tee gekocht. Mit Absicht."],
  },

  hecke_min: "Tiefer geht es nicht. Unter 80 cm ist es keine Hecke mehr, sondern eine Andeutung.",

  // Begehung
  begehung: {
    auftakt: "18 Uhr. Ich eröffne hiermit die Begehung der Parzelle 17. Anwesend: ich. Und Sie. Wir gehen das der Reihe nach durch.",
    hecke: {
      knapp: "{h} m. {luft} Zentimeter Luft bis zur Schnur. Sie leben gern gefährlich. Aber Sie leben.",
      gut: "{h} m. Ordnungsgemäß. Ich habe zweimal gemessen, weil ich es nicht glauben wollte.",
      kahl: "{h} m. Zulässig. Obwohl man jetzt sehr viel voneinander sieht.",
      schlecht: "{h} m. Das ist keine Hecke, das ist ein Hochhaus mit Blättern. Verstoß.",
    },
    beet: {
      gut: "{n} von 48 Feldern. Es wächst, wo es wachsen soll. Beinahe überall.",
      viel: "{n} von 48 Feldern! Das ist kein Garten mehr, das ist Pflichterfüllung.",
      frisch: "{n} von 48 Feldern. Das meiste wurde auffällig heute gesät. Die Satzung sagt „bepflanzt“. Sie sagt leider nicht, seit wann.",
      schlecht: "{n} von 48 Feldern. Verlangt sind {soll}. Der Rest ist, ich zitiere mein Klemmbrett, „Gegend“. Verstoß.",
    },
    ruhe: {
      gut: "Keine einzige Störung der Mittagsruhe. Ich habe so gut geruht, dass ich mir Sorgen gemacht habe.",
      einmal: "Eine Störung. Eine ist zulässig. Ich hatte gerade vom Vereinsheim geträumt. Es war frisch gestrichen.",
      schlecht: "{n} Störungen der Mittagsruhe. Ich habe jede einzeln abgeheftet. Mit Uhrzeit. Verstoß.",
    },
    eindruck: {
      leer: "Zum Gesamteindruck: Es ist sehr … übersichtlich.",
      reihen: "Zum Gesamteindruck: sortenreine Reihen. Ich muss mich einen Moment setzen. Vor Ordnung.",
      spiegel: "Zum Gesamteindruck: spiegelbildlich angelegt. Mein Mann hätte die Wasserwaage gezückt. Aus Freude.",
      bunt: "Zum Gesamteindruck: Radieschen, Salat und Tomaten nebeneinander. Bunt. Ich meine das als Feststellung. Nicht nur.",
      mono: "Zum Gesamteindruck: ausschließlich {sorte}. Konsequent. Man könnte auch sagen: stur. Ich schätze beides.",
      normal: "Zum Gesamteindruck: Man erkennt eine Absicht. Das ist mehr als bei Parzelle 9.",
    },
    kuerbisFrage: "Das Ergebnis ist bedauerlich. Möchten Sie zu Protokoll geben, warum ich keine Abmahnung ausstellen sollte?",
    kuerbisSpaet: "Günther. … Sie wissen von Günther. Nun. Mir fällt gerade auf, dass eine dieser Seiten ohnehin unleserlich war.",
    schweigen: "Kein Einwand. Das ist immerhin korrekt.",
  },

  enden: {
    vorbildlich: { stempel: "Vorbildlich", titel: "Belobigung", stimmung: "milde",
      text: "Der Vorstand stellt fest, dass es nichts festzustellen gibt. Die Parzelle 17 wird als Musterparzelle geführt. Frau Kowalke hat beim Unterschreiben kurz gelächelt. Zeugen sind nicht bekannt." },
    kuerbispate: { stempel: "Vorbildlich", titel: "Belobigung mit Kürbispatenschaft", stimmung: "milde",
      text: "Keine Beanstandungen. Darüber hinaus wird Ihnen, außerhalb des Protokolls, die Patenschaft für einen gewissen Günther übertragen. Vorlesezeit ist dienstags, 16 Uhr. Es gibt Marmorkuchen." },
    geduldet: { stempel: "Geduldet", titel: "Duldungsbescheid", stimmung: "milde",
      text: "Es liegt ein Verstoß vor. Die Vorsitzende hatte an der betreffenden Stelle etwas im Auge. Links. Sie bittet darum, das nicht als Zuneigung zu werten, es sei aber auch nicht verboten." },
    patt: { stempel: "Geduldet", titel: "Duldungsbescheid gemäß Kürbis", stimmung: "ertappt",
      text: "Die Beanstandungen wurden aus Gründen, die 312 kg wiegen, nicht weiter verfolgt. Beide Seiten vereinbaren Stillschweigen. Der Kürbis war bei den Verhandlungen anwesend." },
    abmahnung: { stempel: "Abmahnung", titel: "Abmahnung", stimmung: "empoert",
      text: "Ihnen wird hiermit die erste Abmahnung erteilt. Sie ist gut sichtbar in der Laube aufzuhängen, gerade, auf Augenhöhe der Vorsitzenden (1,58 m). Eine Wiederholung der Woche wird dringend nahegelegt." },
  },
};
