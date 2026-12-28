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

  steuerungTouch: `<div class="tasten"><b>Antippen</b><span>Hinlaufen, benutzen, ernten, reden</span>
<b>Wischen</b><span>Zur Laube oder zum Zaun schauen</span>
<b>Ordnung</b><span>Vereinsordnung und Pause. Die Punkte zeigen, ob gerade alles erfüllt ist.</span>
<b>Akten</b><span>Aktenordner mit allen Bescheiden</span></div>
<p><b>So wächst Gemüse:</b> hacken, säen, jeden Tag gießen, schlafen, ernten. Jede Aktion mit einem Werkzeug kostet 1 Energie.</p>`,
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

  /* Kommentare bei der Begehung: je Situation mehrere Fassungen, noch nicht Gehörtes kommt zuerst.
     Neue Fassungen bitte AM ENDE einer Liste anfügen: Das Spiel merkt sich die Position der bereits gehörten.
     Platzhalter: {h} Heckenhöhe, {luft} cm bis zur Schnur, {n} Anzahl, {soll} verlangte Felder, {sorte} Gemüse */
  begehung: {
    auftakt: [
      "18 Uhr. Ich eröffne hiermit die Begehung der Parzelle 17. Anwesend: ich. Und Sie. Wir gehen das der Reihe nach durch.",
      "Es ist 18 Uhr. Ich stelle die Beschlussfähigkeit fest. Ich bin beschlussfähig. Bitte gehen Sie links von mir und atmen Sie normal.",
      "Guten Abend. Dies ist kein Besuch. Wenn es einer wäre, hätte ich Kuchen dabei. … Der Kuchen in meiner Tasche ist Zufall. Wir beginnen.",
      "18 Uhr und null Minuten. Ich stand schon seit zehn vor am Tor, aber das zählt nicht. Klemmbrett. Bleistift. Haltung. Bitte.",
    ],
    hecke: {
      knapp: [
        "{h} m. {luft} Zentimeter Luft bis zur Schnur. Sie leben gern gefährlich. Aber Sie leben.",
        "{h} m. {luft} Zentimeter unter der Grenze. Ich habe den Zollstock zweimal umgedreht. Er bleibt dabei.",
        "{h} m. Das ist zulässig. Es ist die Sorte zulässig, bei der ich nachts noch einmal aufstehe und nachsehe.",
        "{h} m. Noch {luft} Zentimeter. Die Hecke weiß, wo die Schnur hängt. Man sieht es ihr an.",
      ],
      gut: [
        "{h} m. Ordnungsgemäß. Ich habe zweimal gemessen, weil ich es nicht glauben wollte.",
        "{h} m. Eine Hecke mit Manieren. Ich habe ihr zugenickt. Halten Sie das bitte aus dem Protokoll heraus.",
        "{h} m. Oben gerade, unten grün. Mehr verlangt die Satzung nicht, und mehr verlange ich auch vom Leben nicht.",
        "{h} m. Ich hatte mir für diesen Punkt eine Viertelstunde freigehalten. Jetzt stehen wir hier. Schöne Hecke.",
      ],
      kahl: [
        "{h} m. Zulässig. Obwohl man jetzt sehr viel voneinander sieht.",
        "{h} m. Eine Mindesthöhe kennt die Grundordnung nicht. Bisher musste sie auch noch niemand vermissen.",
        "{h} m. Das ist weniger eine Hecke als ein Hinweis auf eine Hecke. Aber der Hinweis ist regelkonform.",
        "{h} m. Der Igel kann jetzt darüber hinwegsehen. Er wirkt ein wenig überfordert von der Aussicht.",
      ],
      schlecht: [
        "{h} m. Das ist keine Hecke, das ist ein Hochhaus mit Blättern. Verstoß.",
        "{h} m. Ich habe hinaufgesehen. Hinauf! Zu einer Hecke! Verstoß.",
        "{h} m. Die Schnur hängt nicht zur Zierde dort. Sie hat auch Gefühle. Verstoß.",
        "{h} m. Ab dieser Höhe müsste ich eigentlich den Luftraum benachrichtigen. Verstoß.",
      ],
    },
    beet: {
      gut: [
        "{n} von 48 Feldern. Es wächst, wo es wachsen soll. Beinahe überall.",
        "{n} von 48 Feldern. Das Drittel ist erreicht. Ich habe die Felder einzeln begrüßt, dabei zählt es sich leichter.",
        "{n} von 48 Feldern. Hier hat jemand gearbeitet. Ich sehe es am Boden. Und an Ihren Knien.",
        "{n} von 48 Feldern. Die Vorgabe ist erfüllt. Die übrigen Felder dürfen sich davon gern etwas abschauen.",
      ],
      viel: [
        "{n} von 48 Feldern! Das ist kein Garten mehr, das ist Pflichterfüllung.",
        "{n} von 48 Feldern. Ich musste beim Zählen umblättern. Das ist mir hier noch nie passiert.",
        "{n} von 48 Feldern. Verlangt waren {soll}. Haben Sie zwischendurch eigentlich geschlafen? Rein statistisch gefragt.",
        "{n} von 48 Feldern. Wenn das Schule macht, müssen wir die Satzung nach oben öffnen. Ich nehme schon einmal Anlauf.",
      ],
      frisch: [
        "{n} von 48 Feldern. Das meiste wurde auffällig heute gesät. Die Satzung sagt „bepflanzt“. Sie sagt leider nicht, seit wann.",
        "{n} von 48 Feldern. Die Erde ist noch ganz aufgeregt. Manche dieser Samen wissen selbst noch nicht, dass sie gesät sind.",
        "{n} von 48 Feldern, überwiegend von heute. Ich nenne das nicht Trick. Ich nenne es „fristgerecht“, und ich betone es dabei sehr deutlich.",
        "{n} von 48 Feldern. Man sieht noch nichts, aber es ist vorhanden. So ähnlich wie meine gute Laune.",
      ],
      schlecht: [
        "{n} von 48 Feldern. Verlangt sind {soll}. Der Rest ist, ich zitiere mein Klemmbrett, „Gegend“. Verstoß.",
        "{n} von 48 Feldern. Es sollten {soll} sein. Ich habe auch unter den Brombeeren nachgesehen. Dort waren Brombeeren. Verstoß.",
        "{n} von 48 Feldern. Das Wort „naturnah“ steht mir auf der Zunge. Ich schlucke es hinunter. Es schmeckt nach Löwenzahn. Verstoß.",
        "{n} statt {soll} Felder. Ihr Vorgänger hatte in Bielefeld übrigens auch keinen Erfolg. Er hat jetzt eine Zimmerpflanze. Verstoß.",
      ],
    },
    ruhe: {
      gut: [
        "Keine einzige Störung der Mittagsruhe. Ich habe so gut geruht, dass ich mir Sorgen gemacht habe.",
        "Mittagsruhe: ohne Vorkommnisse. Mittwoch habe ich eine Feder fallen hören. Sie wurde ermahnt. Sie nicht. Also die Feder schon.",
        "Kein Lärm zwischen 13 und 15 Uhr. Es war so still, dass ich mich denken hören konnte. Es ging um Sie. Nichts Schlimmes.",
        "Null Störungen. Ich habe die Null zweimal nachgezogen, damit sie schön rund wird.",
      ],
      einmal: [
        "Eine Störung. Eine ist zulässig. Ich hatte gerade vom Vereinsheim geträumt. Es war frisch gestrichen.",
        "Eine Störung. Die erlaubt die Ordnung, weil 1974 jemand niesen musste. Sie haben Ihr Niesen hiermit verbraucht.",
        "Eine Störung der Mittagsruhe. Ich bin nicht erschrocken. Mein Tee ist erschrocken. Zulässig.",
        "Einmal war es laut. Einmal darf es das. Ich habe es trotzdem notiert, aber in Schönschrift.",
      ],
      schlecht: [
        "{n} Störungen der Mittagsruhe. Ich habe jede einzeln abgeheftet. Mit Uhrzeit. Verstoß.",
        "{n} Störungen. Bei der zweiten habe ich noch gehofft, es sei ein Specht. Es war kein Specht. Verstoß.",
        "{n} Störungen der Mittagsruhe. Der Liegestuhl und ich haben darüber gesprochen. Wir sind beide enttäuscht. Verstoß.",
        "{n} mal Lärm in der Mittagsruhe. Ich könnte Ihnen den Rhythmus vorklopfen. Ich tue es nicht. Aber ich könnte. Verstoß.",
      ],
    },
    eindruck: {
      leer: [
        "Zum Gesamteindruck: Es ist sehr … übersichtlich.",
        "Zum Gesamteindruck: viel Platz. Man könnte hier hervorragend etwas anbauen.",
        "Zum Gesamteindruck: Der Garten hält sich alle Möglichkeiten offen. Ausnahmslos alle.",
        "Zum Gesamteindruck: Er ist schnell gewonnen. Das ist aber auch das Einzige, was ich dazu notiert habe.",
      ],
      reihen: [
        "Zum Gesamteindruck: sortenreine Reihen. Ich muss mich einen Moment setzen. Vor Ordnung.",
        "Zum Gesamteindruck: jede Reihe eine Sorte. Man könnte ein Lineal anlegen. Ich habe ein Lineal angelegt. Danke.",
        "Zum Gesamteindruck: Reihen. Echte Reihen. Ich habe heute früh schon einmal heimlich herübergesehen und bin gleich noch einmal zurückgegangen.",
        "Zum Gesamteindruck: Hier weiß jedes Gemüse, wo es hingehört. Das können nicht viele von sich behaupten.",
      ],
      spiegel: [
        "Zum Gesamteindruck: spiegelbildlich angelegt. Mein Mann hätte die Wasserwaage gezückt. Aus Freude.",
        "Zum Gesamteindruck: links wie rechts. Ich habe es mit einem Handspiegel überprüft. Danach saß auch meine Frisur.",
        "Zum Gesamteindruck: symmetrisch. Das macht man nicht aus Versehen. Das macht man für jemanden, der es bemerkt. … Ich habe es bemerkt.",
        "Zum Gesamteindruck: Man könnte diesen Garten in der Mitte falten, und es ginge auf. Bitte falten Sie ihn nicht.",
      ],
      bunt: [
        "Zum Gesamteindruck: Radieschen, Salat und Tomaten nebeneinander. Bunt. Ich meine das als Feststellung. Nicht nur.",
        "Zum Gesamteindruck: alle drei Sorten. Es sieht aus wie ein Salat, der noch nichts davon weiß.",
        "Zum Gesamteindruck: Rot, Grün, noch ein Rot. Eine Farbe mehr, und ich hätte einen Festausschuss einberufen müssen.",
        "Zum Gesamteindruck: vielfältig. Ich hatte für dieses Wort bisher kein Kästchen. Ich habe eines dazugemalt.",
      ],
      mono: [
        "Zum Gesamteindruck: ausschließlich {sorte}. Konsequent. Man könnte auch sagen: stur. Ich schätze beides.",
        "Zum Gesamteindruck: {sorte}. Und daneben: {sorte}. Ich habe das Protokoll mit Unterführungszeichen ausgefüllt.",
        "Zum Gesamteindruck: nur {sorte}. Sie haben sich entschieden. Die meisten Menschen schaffen das nicht einmal beim Kuchen.",
        "Zum Gesamteindruck: {sorte}, so weit das Auge reicht. Es reicht bis zum Zaun. Dahinter bin ich.",
      ],
      normal: [
        "Zum Gesamteindruck: Man erkennt eine Absicht. Das ist mehr als bei Parzelle 9.",
        "Zum Gesamteindruck: Es ist ein Garten. Ich weiß, das klingt nach wenig. Sie haben die anderen nicht gesehen.",
        "Zum Gesamteindruck: ordentlich genug, um nichts zu sagen. Unordentlich genug, um hinzusehen. Ich habe hingesehen.",
        "Zum Gesamteindruck: Hier wurde etwas versucht. Ich achte das. Im Rahmen der Möglichkeiten. Ihrer.",
      ],
    },
    kuerbisFrage: [
      "Das Ergebnis ist bedauerlich. Möchten Sie zu Protokoll geben, warum ich keine Abmahnung ausstellen sollte?",
      "Nach diesem Stand läuft es auf eine Abmahnung hinaus. Sie haben das letzte Wort. Es darf auch ein Satz sein.",
      "Ich hole jetzt gleich das rote Formular heraus. Es klemmt etwas in der Tasche. Möchten Sie solange noch etwas vorbringen?",
    ],
    kuerbisSpaet: [
      "Günther. … Sie wissen von Günther. Nun. Mir fällt gerade auf, dass eine dieser Seiten ohnehin unleserlich war.",
      "Woher kennen Sie seinen … Das Wetter ist schön heute. Eine Windböe hat soeben ein Blatt vom Klemmbrett gerissen. Sie haben sie auch gespürt.",
      "Leiser. Er kann Sie hören. … Eine Beanstandung könnte sich als Rechenfehler herausstellen. Ich bin plötzlich sehr schlecht im Rechnen.",
    ],
    schweigen: [
      "Kein Einwand. Das ist immerhin korrekt.",
      "Keine Ausreden. Das hatte ich in vierzig Jahren erst zweimal. Es ändert nichts. Aber ich habe es bemerkt.",
      "Sie stehen dazu. Aufrecht sogar. Das trage ich unter „Sonstiges“ ein. Es ist die schönste Rubrik.",
    ],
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
