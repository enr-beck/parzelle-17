/* Alle längeren Texte des Spiels. */
export const TEXTS = {
  start: `<p>Sehr geehrtes Neumitglied,</p>
<p>hiermit wird Ihnen die Parzelle 17 übergeben. Der Zustand gilt als <b>verwildert im Sinne der Gartenordnung</b>. Ihr Vorgänger nannte ihn „naturnah“. Er ist nicht mehr bei uns. Er wohnt jetzt in Bielefeld.</p>
<p>Am <b>Abend von Tag 7</b> erfolgt die Begehung durch die Vorsitzende, Frau Kowalke. Geprüft wird:</p>
<ol><li>Die Hecke ist höchstens <b>1,25 m</b> hoch.</li><li>Mindestens <b>16 der 48 Felder</b> sind bepflanzt oder wurden diese Woche beerntet.</li><li>Die Mittagsruhe (<b>13 bis 15 Uhr</b>) wurde höchstens einmal gestört.</li></ol>`,
  startAgain: `<p>Sehr geehrtes, inzwischen aktenkundiges Mitglied,</p>
<p>die Parzelle 17 ist erneut verwildert. Der Vorstand kann sich das nicht erklären und hat vorsorglich Sie eingetragen. Es ist Ihre Woche Nr. {number}.</p>
<p>Es gelten unverändert: Hecke höchstens <b>1,25 m</b>, mindestens <b>16 Felder</b> bestellt, Mittagsruhe höchstens einmal gestört.</p>`,
  incompatibleSave: "Ihr alter Spielstand passt nicht mehr zu dieser Fassung. Bitte beginnen Sie neu.",
  amendments: "Per Nachtrag gilt in dieser Woche außerdem:",

  // Zusatzregeln. loophole = Kommentar, wenn ein Schlupfloch benutzt wurde
  extraRules: {
    even: { name: "Tomatenparität", rule: "Tomatenbeete sind bei der Begehung nur in gerader Anzahl zulässig, mindestens zwei.",
      good: "{n} Tomatenbeete. Eine gerade Zahl. Ich habe paarweise gezählt, es blieb keine übrig. Schön für die Tomaten.",
      bad: "{n} Tomatenbeete. Verlangt ist eine gerade Zahl ab zwei. Irgendwo hier fühlt sich eine Tomate allein. Verstoß." },
    red: { name: "Roter Donnerstag", rule: "Rot ist donnerstags unerwünscht. An Tag 4 dürfen weder Radieschen noch Tomaten geerntet werden.",
      good: "Am Donnerstag wurde nichts Rotes geerntet. Der Donnerstag dankt es Ihnen. Er sagt es nur nicht.",
      bad: "Am Donnerstag wurde Rotes geerntet. {n} mal. Vor aller Augen. Also vor meinen. Verstoß." },
    variety: { name: "Sortenproporz", rule: "Bei der Begehung müssen Radieschen, Salat und Tomaten gleichzeitig im Beet stehen.",
      good: "Radieschen, Salat und Tomaten sind anwesend. Damit ist das Gemüse beschlussfähig.",
      bad: "Es wachsen {n} von drei Sorten. Das Gemüse ist nicht beschlussfähig. Verstoß." },
    edge: { name: "Repräsentationsstreifen", rule: "Die sechs Felder ganz rechts am Zaun müssen vollständig bestellt sein. Dort sieht man sie am besten.",
      good: "Der Streifen am Zaun ist vollständig. Ich sehe ihn von der Küche aus. Rein zufällig.",
      bad: "Am Zaun sind nur {n} von sechs Feldern bestellt. Ich schaue da jeden Morgen hin. Jeden Morgen. Verstoß." },
    neighbors: { name: "Abstandsgebot", rule: "Radieschen und Salat dürfen nicht direkt nebeneinander stehen. Es gab 1962 einen Vorfall.",
      good: "Radieschen und Salat halten Abstand. So kann 1962 endlich ruhen.",
      loophole: "Radieschen und Salat können sich nicht streiten, wenn sie nicht beide da sind. Das ist … zulässig. Und ein wenig traurig.",
      bad: "Radieschen direkt neben Salat, an {n} Stellen. Haben wir aus 1962 denn nichts gelernt? Verstoß." },
    privacy: { name: "Mindestsichtschutz", rule: "Die Hecke muss mindestens {min} m hoch sein. Die Höchsthöhe gilt weiterhin. Der Vorstand sieht darin keinen Widerspruch.",
      good: "Hoch genug für den Sichtschutz, niedrig genug für die Ordnung. Sie haben das Fenster getroffen. Es ist zehn Zentimeter breit.",
      bad: "{h} m. Man kann hineinsehen. Ich möchte gar nicht hineinsehen. Ich muss jetzt. Verstoß." },
    cash: { name: "Gemeinnützigkeit", rule: "Bei der Begehung dürfen höchstens {max} € in der Kasse sein. Wir sind ein Verein, kein Konzern.",
      good: "{n} € in der Kasse. Bescheiden. So hat der Verein auch angefangen. Und so ist er geblieben.",
      loophole: "{n} € in der Kasse und ein bemerkenswert voller Korb. Gemüse ist kein Bargeld. Ich habe leider selbst dafür gestimmt.",
      bad: "{n} € in der Kasse. Ab dieser Summe spricht man von Kapital. Verstoß." },
    watering: { name: "Wasserzeiten", rule: "Gegossen wird nur vor {to} Uhr. Ein Versehen pro Woche wird hingenommen.",
      good: "Gegossen wurde zu den Wasserzeiten. Die Regentonne lässt ausrichten, sie habe gut geschlafen.",
      bad: "Nach {to} Uhr wurde {n} mal gegossen. Nachmittagswasser ist für den Notfall. Und für Tee. Verstoß." },
    gifts: { name: "Unbestechlichkeit", rule: "Zuwendungen an die Vorsitzende sind in dieser Woche untersagt. Auch Gemüse. Auch gut gemeintes.",
      good: "Keine Zuwendungen. Vorbildlich unbestechlich. Ich hatte allerdings schon einen Teller hingestellt.",
      loophole: "Keine Zuwendungen. Dass wir beide über gewisse Dinge schweigen, gilt nicht als Zuwendung. Ich habe nachgesehen. Zweimal.",
      bad: "{n} Zuwendungen an die Vorsitzende. Sie waren sehr gut. Trotzdem. Verstoß." },
    showBasket: { name: "Schaukorbpflicht", rule: "Zur Begehung liegen mindestens {pieces} Stück Gemüse im Korb. Der Anblick dient der Moral.",
      good: "{n} Stück im Schaukorb. Die Moral hat sich messbar gehoben. Um einen Punkt.",
      bad: "{n} Stück im Schaukorb, verlangt sind {pieces}. Das ist kein Schaukorb. Das ist ein Korb. Verstoß." },
  },

  controlsTouch: `<div class="keys"><b>Antippen</b><span>Hinlaufen, benutzen, ernten, reden</span>
<b>Wischen</b><span>Zur Laube oder zum Zaun schauen</span>
<b>Ordnung</b><span>Vereinsordnung und Pause. Die Punkte zeigen, ob gerade alles erfüllt ist.</span>
<b>Akten</b><span>Aktenordner mit allen Bescheiden</span></div>`,
  controls: `<div class="keys"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> oder Pfeile</span><span>Laufen</span>
<span><kbd>E</kbd> oder Klick</span><span>Benutzen, ernten, reden</span>
<span><kbd>1</kbd> bis <kbd>4</kbd></span><span>Werkzeug wählen (<kbd>3</kbd> nochmals: andere Saat)</span>
<span><kbd>R</kbd></span><span>Vereinsordnung und Pause</span>
<span><kbd>F</kbd></span><span>Aktenordner mit allen Bescheiden</span></div>`,
  growing: `<p><b>So wächst Gemüse:</b> hacken, säen, jeden Tag gießen, schlafen, ernten. Jede Aktion mit einem Werkzeug kostet 1 Energie.</p>`,

  // Spielanleitung. data-tool wird durch das Bild des Werkzeugs ersetzt
  guide: {
    goal: `<p>Sie haben <b>{days} Tage</b>, um eine verwilderte Parzelle vorzeigbar zu machen. Am letzten Tag um {inspection}&nbsp;Uhr kommt Frau Kowalke zur Begehung. Sie bringt ein Klemmbrett mit.</p>`,
    growingTitle: "So wächst Gemüse",
    growing: `<ol class="guide-steps"><li><i data-tool="hoe"></i><span><b>Hacken.</b> Unkraut braucht einen Durchgang, Brombeeren brauchen zwei.</span></li>
<li><i data-tool="seed"></i><span><b>Säen.</b> Saatgut kostet Geld. Radieschen sind schnell, Tomaten bringen mehr ein.</span></li>
<li><i data-tool="can"></i><span><b>Gießen,</b> und zwar jeden Tag. Trockenes Gemüse wächst über Nacht nicht.</span></li>
<li><i data-tool="basket"></i><span><b>Ernten</b> kostet nichts. In der Laube wird das Gemüse verkauft oder verschenkt.</span></li></ol>
<p>Jede Aktion mit einem Werkzeug kostet 1 Energie und {minutes} Minuten. Wer in der Laube schläft, hat morgens wieder volle Energie. Der Kompost gibt einmal am Tag kostenlos Vorsprung beim Wachsen.</p>
<p>Ab und zu taucht beim Hacken etwas auf, das jemand vermisst. Behalten, zurückgeben oder melden? Das Register liegt im Aktenordner.</p>`,
    rulesTitle: "Was geprüft wird",
    rules: `<ul class="situation"><li><b>Hecke:</b> höchstens {hedge} m. Sie wächst jede Nacht {growth}&nbsp;cm, die Heckenschere kürzt um {cut}&nbsp;cm.</li>
<li><b>Beet:</b> mindestens {required} der {fields} Felder sind bepflanzt oder wurden diese Woche beerntet.</li>
<li><b>Mittagsruhe:</b> Von {from} bis {to} Uhr sind Hacke und Heckenschere zu laut. Einmal wird es hingenommen.</li>
<li><b>Nachträge:</b> Dazu kommen wechselnde Zusatzregeln. Sie stehen unter „Ordnung“, samt aktuellem Stand.</li>
<li><b>Anträge:</b> In der Laube lässt sich einmal je Woche gegen Gebühr eine Ausnahme beantragen. Frau Kowalke genehmigt, lehnt ab oder genehmigt etwas anderes.</li></ul>
<p><b>Der Aushang</b> hängt jeden Morgen aus und ändert meistens nichts. An manchen Tagen aber gilt er wirklich, zum Beispiel wenn der Regen genehmigt wurde. Auch das steht dann unter „Ordnung“.</p>`,
    kowalkeTitle: "Frau Kowalke",
    kowalke: `<p>Sie steht rechts am Zaun. Ein Gespräch am Tag und etwas Gemüse stimmen sie milder, Lärm in der Mittagsruhe nicht. Ist sie wohlwollend, übersieht sie bei der Begehung einen Verstoß. Zugeben würde sie das nie.</p>`,
    seasonTitle: "Eine Woche oder eine Saison",
    season: `<p>Die einzelne Woche endet mit einem Bescheid. In der Saison bleiben Garten, Geld und Ruf {weeks} Wochen lang erhalten, und es kommen neue Sorten und Dekoration dazu. Bei der {warnings}. Abmahnung ist die Parzelle weg. Gespeichert wird von selbst.</p>`,
    controlsTitle: "Bedienung",
  },

  /* Anträge in der Laube. name = Titel mit {n} aus EASING in balance.js, effect = was dann gilt, {n} ist der neue Grenzwert.
     rejected, changed und exempt bitte nur AM ENDE ergänzen: Das Spiel merkt sich die Position der bereits gehörten. */
  applications: {
    form: `<p>In der Schublade liegt ein Formularblock mit Kohlepapier. Je Woche ist <b>ein</b> Antrag zulässig. Eine Ausnahme gilt bis einschließlich der Begehung.</p><p>Die Gebühr beträgt <b>{fee}</b>. Sie wird für die Prüfung erhoben, nicht für das Ergebnis.</p>`,
    urgent: "Darin enthalten ist ein Eilzuschlag. Frau Kowalke schreibt heute schneller. Man sieht es der Schrift an. Sie bedauert das.",
    kinds: {
      hedge: { name: "Hecke, vorübergehend {n} cm mehr Meinungsfreiheit", effect: "Hecke bis {n}\u00a0m zulässig",
        granted: "Genehmigt. Die Hecke darf etwas lauter denken. Ich habe die Schnur höher gehängt. Sie war noch nie so weit oben. Sie hält sich tapfer." },
      squares: { name: "Anerkennung von {n} Feldern als Landschaft", effect: "{n} bestellte Felder genügen",
        granted: "Genehmigt. Die Felder gelten bis zur Begehung als Landschaft. Bitte schauen Sie gelegentlich ergriffen hin." },
      quiet: { name: "Mittagsruhe, {n} Geräusch zusätzlich", effect: "{n} Störungen zulässig",
        granted: "Genehmigt. Ich werde das Geräusch im Liegestuhl erwarten. Es soll bitte nicht zu originell sein." },
      even: { name: "Einzelstellung für eine Tomate", effect: "ungerade Zahl zulässig, ab {n} Tomatenbeeten",
        granted: "Genehmigt. Nicht jede Tomate muss ein Paar sein. Ich habe das früher anders gesehen. Dann war ich selbst eine Weile ungerade." },
      red: { name: "Rot am Donnerstag, in Maßen", effect: "{n} rote Ernten an Tag 4 zulässig",
        granted: "Genehmigt. Der Donnerstag wurde in Kenntnis gesetzt. Er hat es gefasst aufgenommen." },
      variety: { name: "Entschuldigtes Fehlen einer Sorte", effect: "{n} der drei Sorten genügen",
        granted: "Genehmigt. Eine Sorte gilt als entschuldigt. Ein Attest ist nicht nötig. Ich wüsste auch nicht, wer es ausstellt." },
      edge: { name: "Lücken im Repräsentationsstreifen", effect: "{n} der sechs Felder am Zaun genügen",
        granted: "Genehmigt. Ich werde beim Frühstück an den Lücken vorbeisehen. Das wird eine Umstellung. Auch für das Ei." },
      neighbors: { name: "Begegnung von Radieschen und Salat", effect: "{n} Berührungen zulässig",
        granted: "Genehmigt. Aber nur unter Aufsicht. Und 1962 wird bitte nicht angesprochen." },
      privacy: { name: "Sichtschutz, {n} cm mehr Durchblick", effect: "Hecke ab {n}\u00a0m zulässig",
        granted: "Genehmigt. Falls sich dabei unsere Blicke treffen: Ein Nicken genügt. Meines dauert etwa eine Sekunde." },
      cash: { name: "Vorübergehender Wohlstand", effect: "bis zu {n} in der Kasse zulässig",
        granted: "Genehmigt. Sie dürfen bis zur Begehung wohlhabend sein. Lassen Sie es sich bitte nicht anmerken." },
      watering: { name: "Gießen am Nachmittag, aus Mitgefühl", effect: "{n} mal spätes Gießen zulässig",
        granted: "Genehmigt. Durst hält sich nicht an Paragrafen. Ich habe ihm welche vorgelesen." },
      gifts: { name: "Zuwendungen ohne Hintergedanken", effect: "{n} Geschenke zulässig",
        granted: "In dieser Sache bin ich befangen. Ich habe deshalb besonders streng geprüft. Genehmigt. Der Teller steht noch." },
      showBasket: { name: "Schaukorb mit Fantasieanteil", effect: "{n} Stück im Korb genügen",
        granted: "Genehmigt. Das fehlende Gemüse denke ich mir dazu. Ich werde es mir sehr ordentlich denken." },
    },
    rejected: [
      "Abgelehnt. Die Begründung umfasst vier Seiten. Ich fasse zusammen: nein.",
      "Abgelehnt. Das Feld „Grund“ war ausgefüllt. So etwas macht misstrauisch.",
      "Abgelehnt. Da könnte ja jeder kommen. Es kommt zwar niemand. Aber er könnte.",
      "Abgelehnt. Ich habe den Antrag zweimal gelesen. Beim zweiten Mal hat er mir leidgetan.",
      "Abgelehnt. Die Gebühr kann ich nicht erstatten. Sie hat sich in der Kasse schon eingelebt.",
      "Abgelehnt, mit Bedauern. Das Bedauern ist gebührenfrei. Nehmen Sie es ruhig mit.",
    ],
    changed: [
      "In dieser Form war Ihr Antrag nicht genehmigungsfähig. In einer anderen schon. Ich habe mir erlaubt, die andere zu wählen.",
      "Das gewünschte Kästchen ist auf dem Formular sehr klein. Ich habe das daneben genehmigt. Es war noch nie angekreuzt. Es hat sich gefreut.",
      "Genehmigt. Also, das nicht. Aber etwas. Ich wollte Sie nicht mit leeren Händen gehen lassen.",
      "Beantragt haben Sie das eine, gebraucht haben Sie nach meiner Einschätzung das andere. Meine Einschätzung ist in der Gebühr enthalten.",
      "Das Kohlepapier war verrutscht. Der Verein steht zu seinen Durchschlägen. Es gilt, was da steht.",
      "Ich habe Ihren Antrag sinngemäß genehmigt. Der Sinn ist von mir.",
    ],
    exempt: [ // Begehung: ohne die Ausnahme wäre es ein Verstoß
      "Das wäre ein Verstoß. Es liegt jedoch eine Ausnahmegenehmigung vor, unterschrieben von mir. Ich habe die Unterschrift geprüft. Sie ist echt.",
      "Unzulässig, aber genehmigt. Einen schöneren Zustand kennt die Verwaltung nicht.",
      "Ich hatte schon Luft geholt. Dann fiel mir Ihr Antrag ein. Die Luft habe ich behalten.",
      "Nach der Ordnung ein Verstoß. Nach Aktenlage nicht. Die Akte gewinnt. Ich habe sie selbst angelegt.",
      "Hier greift Ihre Ausnahme. Ich habe sie mitgebracht, in einer Klarsichthülle. Für besondere Schriftstücke habe ich zwei.",
      "Mein Bleistift wollte das Wort „Verstoß“ schreiben. Ich habe ihm den Bescheid gezeigt. Er hat sich entschuldigt.",
    ],
  },

  alreadyTalked: ["Unser heutiges Gespräch ist bereits protokolliert.", "Für heute ist das Nötige gesagt. Morgen gibt es wieder etwas.", "Ich habe heute schon mehr geredet als im gesamten März."],

  gift: {
    radish: "Radieschen. Klein, rund, regelkonform. Ich nehme sie … zu den Akten.",
    lettuce: "Ein Salat. Der Kopf sitzt gerade. Das sieht man selten. Bei Salaten und bei Mitgliedern.",
    tomato: "Tomaten. Aus eigenem Anbau. Ich muss kurz etwas am Auge prüfen. Pollen. Es ist nichts.",
  },
  giftLimit: "Mehr als zwei Zuwendungen am Tag müsste ich dem Kassenwart melden. Und der Kassenwart bin auch ich.",

  noise: ["RUHE! Es ist Mittag!", "Das habe ich gehört. Und notiert.", "§ 7! PARAGRAF SIEBEN!", "Ich schlafe! Seit Jahren nicht mehr, aber es geht ums Prinzip!"],

  fence: ["Ein Zaun, 90 cm, Fichte, senkrecht. Man spürt, dass hier jemand nachgemessen hat.",
         "Jede Latte trägt auf der Rückseite eine Nummer. Es fehlt keine.",
         "Weiter unten ist eine Latte locker. In dieser Kolonie grenzt das an Anarchie."],
  gapAwake: `<p>Eine lose Latte. Dahinter schimmert etwas Großes, Orangefarbenes unter einer Plane.</p><p>Frau Kowalke steht auf einmal davor. Man hat sie nicht kommen hören.</p><p>„Da gibt es nichts zu sehen. <b>In der Mittagsruhe übrigens auch nicht</b>, da halte ich nämlich die Augen geschlossen.“</p>`,
  gapQuiet: `<p>Frau Kowalke ruht. Sie schieben die lose Latte beiseite und sehen genau hin.</p><p>Unter der Plane liegt <b>ein Kürbis von der Größe eines Kleinwagens</b>. Zulässig wären 5 kg. Er trägt eine selbst gestrickte Mütze und ein Schildchen: „Günther“.</p><p>Darüber ließe sich mit ihr reden. So oder so.</p>`,
  gapKnown: "Günther ist seit gestern gewachsen. Die Mütze sitzt jetzt knapp.",

  pumpkinQuestion: "Sie haben WAS gesehen? … Das ist kein Kürbis. Das ist ein … Sichtschutz. Ein runder.",
  pumpkinFriend: "Er heißt Günther. Ich wollte ihn nach vier Kilo ernten, vorschriftsmäßig. Dann hat er so … geschaut. Sie sind der erste Mensch, dem ich das sage. Wenn Sie möchten, dürfen Sie ihm dienstags etwas vorlesen.",
  pumpkinLeverage: "Ich verstehe. So eine 17 sind Sie also. … Ich werde bei der Begehung an der passenden Stelle husten und umblättern. Einmal. Und kein Wort zu Günther, er ist empfindlich.",

  /* Günther vorlesen. Je Buch der Reihe nach ein Kapitel, danach von vorn.
     Neue Kapitel bitte AM ENDE anfügen: Das Spiel merkt sich, wie weit gelesen wurde.
     Platzhalter: {from} Beginn, {day} Tag der Woche, {n} Anzahl der Vorlesestunden */
  reading: {
    morning: "<b>Heute ist Dienstag.</b> Ab {from} Uhr wartet Günther an der losen Latte. Er hat nichts gesagt, aber man sieht es ihm an.",
    call: "Es ist Dienstag, nach vier. Ich stelle das nur fest. Laut.",
    otherDay: "Günther ist seit gestern gewachsen. Vorgelesen wird dienstags ab {from} Uhr, also an Tag {day}.",
    early: "Günther wartet schon. Vorgelesen wird ab {from} Uhr. Er kann die Uhr nicht lesen, aber er übt.",
    late: "Günther schläft schon. Er hat bis sechs gewartet. Nächsten Dienstag wieder, ab {from} Uhr.",
    done: "Günther denkt noch über das Kapitel nach. Man sollte ihn dabei nicht unterbrechen.",
    intro: `<p>Sie schieben die lose Latte beiseite. Auf einem umgedrehten Eimer liegen drei Bücher, der Größe nach. Günthers Mütze sitzt heute besonders gerade.</p><p>Frau Kowalke harkt drei Schritte weiter eine Stelle, an der nichts liegt.</p><p class="speech">„Lassen Sie sich nicht stören. Ich höre nicht zu. Bitte etwas lauter.“</p>`,
    books: {
      novel: { name: "Die Spur im Spinat", chapters: [
        `<p>Ein Kriminalroman. In der Kolonie Morgenruh verschwindet in der Nacht vor der Preisverleihung der Kürbis Adalbert: vierzig Kilo, alleinstehend, allseits beliebt. Kommissarin Distel findet ein leeres Beet und eine Tür, die von innen geharkt wurde.</p><p>Günther hört auf zu wachsen. Er hört jetzt nur noch zu.</p><p class="speech">„Vierzig Kilo“, sagt Frau Kowalke. „Er findet das schmal.“</p>`,
        `<p>Seite 40. Jemand hat das Spinatbeet mit Straßenschuhen betreten, Größe dreiundvierzig. Kommissarin Distel vernimmt den Gärtner. Er trägt Gummistiefel und hat ein Alibi: Er hat gegossen. Der Salat bestätigt das.</p><p>Hinter dem Zaun wird nicht mehr geharkt.</p><p class="speech">„Ich weiß, wer es war. Ich sage nichts. Achten Sie auf die Schnürsenkel. Jetzt habe ich doch etwas gesagt.“</p>`,
        `<p>Der Kassenwart gesteht. Leider etwas anderes: Er hat 1962 Radieschen neben Salat gesetzt. Kommissarin Distel dankt für die Offenheit und findet in seinem Schuppen einen Topf. Achtzig Liter. Frisch geputzt.</p><p>Eine Hand kommt durch die Latte und blättert zwei Seiten auf einmal um.</p><p class="speech">„Da steht nichts. Nur ein Rezept.“</p><p>Günthers Mütze ist ihm über die Augen gerutscht. Er lässt sie dort.</p>`,
        `<p>Eine Zeugin hat nachts eine Schubkarre gesehen, darin einen sehr runden Fahrgast unter einer Decke. Geschoben hat sie die Vorsitzende der Kolonie. In Straßenschuhen. Kommissarin Distel klopft bei ihr an, dreimal, in gleichen Abständen. Die Vorsitzende öffnet und sagt: „Adalbert war niemals …“</p><p>Hier endet das Kapitel.</p><p class="speech">„Das können Sie doch nicht so stehen lassen“, sagt Frau Kowalke. Dann sieht sie auf die Uhr. „Doch. Die Stunde ist um. Aber es ist sehr unhöflich von dem Kapitel.“</p>`,
        `<p>„… niemals in Sicherheit“, sagt die Vorsitzende. Nach der Preisverleihung sollte er in den Topf. Sie hat ihn nicht gestohlen. Sie hat ihn mitgenommen. Kommissarin Distel sieht die Decke an, die Mütze, das Kissen. Dann klappt sie ihr Notizbuch zu.</p><p>Die letzte Seite ist nicht gedruckt. Sie ist eingeklebt, exakt auf Kante, und mit Bleistift geschrieben: „Adalbert bekam einen Platz mit Morgensonne. Niemand stellte einen Antrag dagegen. Ende.“</p><p>Es ist eine Weile still. Dann wird wieder geharkt, sehr gründlich.</p><p class="speech">„Das Original war schwächer. Es endete mit Petersilie.“</p>` ] },
      bylaws: { name: "Satzung von 1974", chapters: [
        `<p>§ 1: „Der Verein ist ein Verein.“ § 2 regelt die Ausnahmen. Sie lesen mit ruhiger Stimme und machen nach jedem Absatz eine Pause, damit er sich setzen kann.</p><p>Günther hört zu wie jemand, der hofft, nicht vorzukommen.</p><p class="speech">„§ 1 ist der persönlichste“, sagt Frau Kowalke.</p>`,
        `<p>§ 3, der mit dem Refrain. Beim ersten Mal lesen Sie ihn allein. Beim zweiten Mal summt hinter dem Zaun jemand mit. Beim dritten Mal sind es vier Stimmen, und alle gehören Frau Kowalke.</p><p>Günther klatscht nicht. Aber ein Blatt ist abgefallen, und es klang anerkennend.</p>`,
        `<p>§ 7, Mittagsruhe. So etwas liest man flüsternd. Frau Kowalke flüstert den zweiten Absatz mit, ohne hinzusehen. Bei „Rasenmäher“ zieht sie Günther die Mütze über die Ohren. Dort, wo sie Ohren vermutet.</p><p>Danach schläft er. Man erkennt es daran, dass sich nichts ändert.</p>`,
        `<p>Auf § 14 a folgt § 14 c. Dazwischen halten zwei Büroklammern drei Seiten zusammen. Daran klebt ein Zettel: „Klemmt.“</p><p class="speech">„Das ist altersbedingt“, sagt Frau Kowalke. „Lesen Sie einfach weiter. § 14 c ist sehr schön. Er handelt von Stangenbohnen.“</p><p>Sie lesen von Stangenbohnen. Günther sieht aus wie jemand, dem gerade nichts vorgeworfen wird.</p>` ] },
      catalog: { name: "Samenkatalog, Frühjahr", chapters: [
        `<p>Seite 1 bis 20, Radieschen. „Rund, zart, frühreif.“ – „Rund, knackig, standfest.“ – „Rund.“ Günther wird mit jedem Eintrag ein wenig gerader.</p><p class="speech">„Er fühlt sich angesprochen“, sagt Frau Kowalke. „Lesen Sie das mit dem ‚rund‘ noch einmal.“</p>`,
        `<p>Die Kürbisse, mit Bildern. „Handlich, anderthalb Kilo, passt in jeden Haushalt.“ Sie halten die Seite an die Latte, damit Günther etwas sehen kann.</p><p class="speech">„Nicht so nah“, sagt Frau Kowalke. „Die auf Seite 34 ist seine Cousine. Mütterlicherseits. Man hat sich aus den Augen verloren, als er das Fensterbrett verließ.“</p>`,
        `<p>Rosen. Sie lesen: „Nummer 114. Öfterblühend, duftend, auch für halbschattige Lagen.“ Das Harken hört auf.</p><p class="speech">„Die 114 bitte noch einmal. Günther hat sie akustisch nicht verstanden.“</p><p>Sie lesen die 114 noch dreimal. Günther versteht sie jedes Mal etwas besser.</p>`,
        `<p>Zuletzt der Bestellschein: Name, Anschrift, Menge. Sie füllen ihn zu dritt aus. Bestellt wird eine Tüte Wiesenblumen, gemischt.</p><p class="speech">„Gemischt“, sagt Frau Kowalke. „Man weiß dann gar nicht, was kommt.“ Sie denkt darüber nach. „Schreiben Sie zwei Tüten.“</p><p>Günther unterschreibt nicht. Er ist aber dafür.</p>` ] },
    },
    memory: { // Rückblick am Ende der Saison
      once: "Sie haben Günther einmal vorgelesen. Er spricht noch davon. Auf seine Art.",
      several: "Sie haben Günther {n} mal vorgelesen. Ich habe jedes Mal dieselbe Stelle geharkt. Sie ist jetzt sehr ordentlich.",
      finished: "Sie haben die Spur im Spinat zu Ende gelesen. Auch die letzte Seite. Zu der Handschrift haben Sie nichts gesagt. Danke.",
    },
  },

  /* Fundsachen beim Hacken: found = was auftaucht, to = Knopf fürs Zurückgeben, danach je Entscheidung eine Antwort.
     Welche Entscheidung passt, steht unter FINDS in balance.js. found soll einen Hinweis darauf geben. */
  finds: {
    button: { name: "Ein Knopf", to: "Frau Kowalke zurückgeben",
      found: "<p>Zwischen zwei Wurzeln liegt ein dunkelblauer Knopf mit vier Löchern. Der Faden daran ist sauber verknotet, dreifach.</p><p>Am Zaun hält jemand seine Strickjacke mit der Hand zu und sieht in eine andere Richtung.</p>",
      keep: "<p>Sie stecken den Knopf ein. Er passt an nichts, was Sie besitzen.</p><p class=\"speech\">„Es zieht heute“, sagt Frau Kowalke über den Zaun. „An einer ganz bestimmten Stelle.“</p>",
      return: "<p class=\"speech\">„Mein Knopf. Er war also bei Ihnen. … Hat er sich benommen? Ich nähe ihn heute Abend an. Mit fünf Fäden. Einmal Ausland reicht ihm.“</p>",
      report: "<p class=\"speech\">„Eigentümerin: ich. Finder: Sie. Entgegengenommen von: mir. Die Aufbewahrungsfrist beträgt sechs Monate. So lange halte ich die Jacke eben zu.“</p>" },
    glove: { name: "Ein linker Handschuh", to: "Frau Kowalke zurückgeben",
      found: "<p>Ein Gartenhandschuh, links. Er ist leer, Sie haben nachgesehen.</p><p>Im Schaukasten war neulich schon von einem linken Handschuh die Rede. Dies ist ein anderer. Jemand sollte darüber Buch führen.</p>",
      keep: "<p>Sie probieren ihn an. Er sitzt. Der rechte fehlt Ihnen jetzt mehr als vorher.</p><p class=\"speech\">„Das wäre dann der zweite linke in dieser Kolonie“, sagt Frau Kowalke. „Eine Serie. Und Sie tragen sie an der Hand.“</p>",
      return: "<p class=\"speech\">„Das ist nicht meiner. Meine sind beide da. Links und rechts, in getrennten Schubladen. Sie sollen sich aufeinander freuen.“</p>",
      report: "<p class=\"speech\">„Noch ein linker. Damit sind es zwei. Ich lege sie nebeneinander, dann ist es wenigstens beinahe ein Paar. Sehr aufmerksam von Ihnen. Jetzt habe ich eine Statistik.“</p>" },
    gnomeHalf: { name: "Die untere Hälfte eines Zwergs", to: "Nach Parzelle 9 bringen",
      found: "<p>Zwei Stiefel, eine Hose, ein Gürtel. Darüber nichts. Es ist ein Gartenzwerg, aber nur bis zur Mitte.</p><p>Zulässig ist ein halber Zwerg je Parzelle, und auch der nur mit Genehmigung.</p>",
      keep: "<p>Sie stellen die Stiefel in die Laube, mit den Spitzen zur Tür.</p><p class=\"speech\">„Ein ungenehmigter halber Zwerg“, sagt Frau Kowalke. „Er könnte jederzeit gehen. Das ist ja das Beunruhigende.“</p>",
      return: "<p>Parzelle 9 dankt und lehnt ab. Dort steht bereits eine untere Hälfte.</p><p class=\"speech\">„Mit zweien wäre es rechnerisch ein ganzer Zwerg“, sagt Frau Kowalke. „Einer ohne Kopf. Ich habe schon Vorstände gesehen, die so aussahen.“</p>",
      report: "<p class=\"speech\">„Eins Komma null Unterteile, das sind null Komma fünf Zwerge. Zulässig, sofern gemeldet. Sie haben ihn gemeldet. Ich könnte Sie … Ich könnte Ihnen die Hand geben. Rein rechnerisch.“</p>" },
    marble: { name: "Eine Murmel", to: "Frau Kowalke fragen",
      found: "<p>Eine Glasmurmel, blau, mit einem gelben Wirbel darin. Hält man sie gegen die Sonne, wird es auf der Hand ein wenig Sommer.</p><p>Kein Name, kein Aktenzeichen. So etwas gehört dem, der sich darüber freut.</p>",
      keep: "<p>Sie stecken die Murmel ein. Danach fassen Sie noch dreimal in die Tasche, ob sie noch da ist.</p><p class=\"speech\">„Ich habe nichts gesehen“, sagt Frau Kowalke. „Aber wenn Sie sie ins Licht halten: etwas weiter nach links. Dann sehe ich es auch.“</p>",
      return: "<p class=\"speech\">„Mir gehört sie nicht. Ich hatte als Kind eine grüne. Ich habe sie nie rollen lassen, sie hätte ja wegrollen können. … Behalten Sie Ihre. Und lassen Sie sie rollen.“</p>",
      report: "<p class=\"speech\">„Eine Murmel. Farbe: blau. Zweck: … Dafür gibt es kein Kästchen. Ich hätte sie an Ihrer Stelle einfach eingesteckt. Aber nun liegt der Vorgang da und rollt.“</p>" },
    pencil: { name: "Ein Bleistiftstummel", to: "Frau Kowalke zurückgeben",
      found: "<p>Ein grüner Bleistift, vier Zentimeter lang, an beiden Enden gespitzt. Im Holz stehen winzige Zahnabdrücke, alle im gleichen Abstand.</p><p>In dieser Kolonie schreibt nur eine Person so viel.</p>",
      keep: "<p>Sie stecken ihn hinter das Ohr. Sofort haben Sie das Bedürfnis, etwas zu beanstanden.</p><p class=\"speech\">„Der hat mir noch gefehlt“, sagt Frau Kowalke. Sie meint es wörtlich.</p>",
      return: "<p class=\"speech\">„Der Grüne! Mit ihm habe ich die Fassung von 1974 geschrieben. Er kennt Paragrafen, die es gar nicht in die Satzung geschafft haben. … Sie dürfen ihn einmal halten. So. Das war jetzt einmal.“</p>",
      report: "<p class=\"speech\">„Ich brauche einen Bleistift, um den Bleistift einzutragen. Den habe ich jetzt. Aber er ist beschlagnahmt. Von mir. Bis Freitag.“</p>" },
    label: { name: "Ein altes Pflanzschild", to: "Frau Kowalke in die Hand drücken",
      found: "<p>Ein Holzschild, dunkel von der Erde. Darauf steht in gewissenhafter alter Schrift: „Radieschen, 1962“.</p><p>Der Pfeil darunter zeigt nach links. Links wuchs damals, wie man hört, Salat. Das Schild sieht aus wie ein Beweisstück.</p>",
      keep: "<p>Sie lehnen das Schild in der Laube an die Wand. Über Nacht dreht es sich zur Wand.</p><p class=\"speech\">„Sie haben etwas zu 1962 gefunden und es für sich behalten?“, fragt Frau Kowalke. „So hat es damals auch angefangen.“</p>",
      return: "<p class=\"speech\">„Nicht mir in die Hand! Jetzt sind meine Abdrücke darauf. Ich war 1962 noch gar nicht im Verein, und nun stecke ich mitten in der Sache.“</p>",
      report: "<p class=\"speech\">„Fundstelle, Himmelsrichtung, Lage des Pfeils. Danke. Nach all den Jahren endlich ein Beweisstück. Der Salat war also links. Ich muss mich setzen. Es war immer von rechts die Rede.“</p>" },
    seedPacket: { name: "Eine leere Samentüte", to: "Frau Kowalke fragen",
      found: "<p>„Kürbis, kleinbleibend. Handlich. Höchstens vier Kilo.“ Die Tüte ist leer. Hinten steht mit Bleistift: „1 Korn genügt.“</p><p>Drüben am Zaun ist es sehr still geworden. Vielleicht muss man nicht alles zur Sprache bringen.</p>",
      keep: "<p>Sie falten die Tüte zusammen und stecken sie ein, ohne ein Wort.</p><p class=\"speech\">„Schönes Wetter“, sagt Frau Kowalke nach einer Weile. Es ist bewölkt. Sie sagt es trotzdem sehr herzlich.</p>",
      return: "<p class=\"speech\">„Eine Samentüte. Nie gesehen. Der Hersteller schreibt ‚höchstens vier Kilo‘, und das ist … eine Einschätzung. Ich möchte zu diesem Hersteller nichts sagen. Außer in meinem Brief an ihn. Er hat elf Seiten.“</p>",
      report: "<p class=\"speech\">„Fundsache: eine Tüte. Inhalt: keiner. Verbleib des Inhalts: … Das Feld lasse ich frei. Die Tinte ist gerade leer. In allen Stiften. Auch in den Bleistiften.“</p>" },
    jar: { name: "Ein Schraubglas mit Zettel", to: "Frau Kowalke geben",
      found: "<p>Im Glas liegt ein gefalteter Zettel. Die Schrift ist rund und eilig: „Übernächstes Wochenende baue ich ihr einen Schuppen. Ihr bitte nichts sagen, sie kennt die Bauordnung. 1987.“</p><p>Unten hat jemand ein kleines Haus gezeichnet. Es steht schief, aber es hat Blumen am Fenster.</p>",
      keep: "<p>Sie stellen das Glas in die Laube. Es sieht dort aus, als sei es bei den falschen Leuten.</p><p class=\"speech\">„Sie haben da ein Glas“, sagt Frau Kowalke. „Ich kenne den Deckel. Ich frage nicht. Ich habe es nur gesagt.“</p>",
      return: "<p>Sie liest es zweimal. Dann schraubt sie das Glas wieder zu, sehr sacht.</p><p class=\"speech\">„Die Schrift ist von meinem Mann. … Ich wusste davon. Ich stand in der Küche und habe drei Wochenenden lang nicht hingesehen. Es war das lauteste Geheimnis der Kolonie. Danke, dass Sie es mir bringen.“</p>",
      report: "<p class=\"speech\">„Ein Schwarzbau, schriftlich angekündigt. Dafür gibt es ein Formular. Ich fülle es aus. … Ich fülle es morgen aus. Ich habe Pollen im Auge, und das Papier darf nicht nass werden.“</p>" },
    key: { name: "Ein kleiner Schlüssel", to: "Frau Kowalke zurückgeben",
      found: "<p>Ein Messingschlüssel mit Anhänger. Darauf steht: „Haken“.</p><p>Laut Schaukasten wird der Schlüssel zum Haken gesucht. Am Haken hängt der Schlüssel zum Vereinsheim. Das ist ein Fall für den Dienstweg.</p>",
      keep: "<p>Sie haben jetzt einen Schlüssel, der einen Haken öffnet. Macht verändert Menschen. Bisher merken Sie nichts.</p><p class=\"speech\">„Das Vereinsheim bleibt dann eben zu“, sagt Frau Kowalke. „Ich kann durch das Fenster hineinwinken.“</p>",
      return: "<p class=\"speech\">„Mir persönlich? Ich darf ihn nicht annehmen. Er gehört dem Haken. Der Haken gehört dem Verein. Und ich bin gerade privat hier. Seit elf Uhr. Legen Sie ihn auf den Pfosten, dann finde ich ihn später dienstlich.“</p>",
      report: "<p class=\"speech\">„Schlüssel zum Haken, Eingang bestätigt, mit Stempel und Uhrzeit. Seit vier Jahren klettere ich für die Vorstandssitzung durch das Fenster. Mit Rock. Ich werde heute durch die Tür gehen. Zweimal.“</p>" },
    tin: { name: "Eine Keksdose", to: "Nach Bielefeld schicken",
      found: "<p>Eine rote Keksdose. Darin ein Zettel: „An die nächste 17. Ich habe nichts gejätet und viel geschlafen. Es war herrlich. Nehmen Sie die Dose, ich brauche in Bielefeld keine.“</p><p>Dazu vier Kekse. Sie sind steinhart, aber sie sind Ihnen ausdrücklich zugedacht.</p>",
      keep: "<p>Sie nehmen die Dose an. Ein Keks geht noch, wenn man Zeit mitbringt.</p><p class=\"speech\">„Von Ihrem Vorgänger“, sagt Frau Kowalke. „Er war eine Zumutung. Er hat mir jedes Jahr zu Weihnachten eine Karte geschrieben. ‚Es wächst‘, stand darin. Immer nur das.“</p>",
      return: "<p>Sie packen die Dose für Bielefeld ein. Am Zaun wird der Kopf geschüttelt.</p><p class=\"speech\">„Er schickt sie Ihnen zurück“, sagt Frau Kowalke. „Er hat auch meine Abmahnungen zurückgeschickt. Mit gepressten Gänseblümchen.“</p>",
      report: "<p class=\"speech\">„Eine Dose, vier Kekse, ein Geständnis. ‚Nichts gejätet.‘ Ich habe es immer gewusst. Aber es steht Ihr Name darauf, gewissermaßen. Holen Sie die Dose nach der Aktenaufnahme wieder ab.“</p>" },
    fork: { name: "Eine Kuchengabel", to: "Frau Kowalke zurückgeben",
      found: "<p>Eine silberne Kuchengabel, tadellos gerade. Auf dem Stiel ist eine kleine 12 eingraviert. Es muss also noch elf andere geben, und die liegen vermutlich exakt nebeneinander.</p><p>An den Zinken klebt etwas, das einmal Marmorkuchen gewesen sein könnte.</p>",
      keep: "<p>Sie essen Ihr Butterbrot jetzt mit Kuchengabel. Es schmeckt vornehmer und etwas nach Schuld.</p><p class=\"speech\">„Elf“, sagt Frau Kowalke halblaut am Zaun. „Elf, elf, elf.“ Es klingt, als zähle sie Schubladen.</p>",
      return: "<p class=\"speech\">„Die Zwölfte! Ich backe für zwölf und habe jahrelang für elf gedeckt. Es kamen nie zwölf. Es kam auch nie einer. Aber jetzt wäre eine Gabel für Sie da. Das ist eine Bestandsmeldung, keine Einladung.“</p>",
      report: "<p class=\"speech\">„Eine Kuchengabel mit Inventarnummer. Meiner eigenen. Ich muss mich jetzt als Verliererin eintragen. Das Feld heißt wirklich so. Ich beantrage eine Umbenennung.“</p>" },
    coin: { name: "Fünfzig Pfennig", to: "Frau Kowalke für die Vereinskasse geben",
      found: "<p>Ein Fünfzigpfennigstück, geprägt 1974. Damals bekam man dafür eine Kugel Eis und noch etwas heraus.</p><p>Kaufen kann man damit nichts mehr. Aber es lag mit der Zahl nach oben, und das soll Glück bringen. Dem, der es aufhebt.</p>",
      keep: "<p>Sie polieren die Münze am Ärmel und stecken sie ein. Das Glück fühlt sich erst einmal kalt an.</p><p class=\"speech\">„Nicht ausgeben“, sagt Frau Kowalke. „Glück wird nicht gewechselt. Ich habe das bei der Sparkasse einmal versucht.“</p>",
      return: "<p class=\"speech\">„Die Vereinskasse führt Euro. Ich müsste die Münze umrechnen, auf fünfundzwanzig Komma fünf sechs Cent. Für die Komma fünf sechs habe ich keine Spalte. Aber der Gedanke wird verbucht.“</p>",
      report: "<p class=\"speech\">„Fundgeld unter zehn Euro ist nicht meldepflichtig. Unter zehn D-Mark auch nicht. Ich habe es trotzdem dreifach ausgefertigt. Ich wusste nicht, wohin mit den Händen.“</p>" },
  },

  calls: {
    general: ["Weitermachen.", "Ich schaue nur. Dienstlich.", "Ihr Hut sitzt schief. Zulässig, aber schief.", "Mhm.", "Das Beet ist rechtwinklig. Im Großen und Ganzen.", "Ich bin gar nicht da."],
    hedge: ["{h} m. Ich sage nichts. Ich schreibe nur.", "Die Hecke hat jetzt eine Meinung.", "Über der Schnur beginnt die Willkür."],
    beforeQuiet: ["Gleich ist Mittagsruhe. Ich erwähne es nur."],
    nice: ["Schön machen Sie … also, vorschriftsmäßig.", "Falls Sie Durst haben: Ich habe zu viel Tee gekocht. Mit Absicht."],
  },

  hedgeMin: "Tiefer geht es nicht. Unter 80 cm ist es keine Hecke mehr, sondern eine Andeutung.",

  /* Kommentare bei der Begehung: je Situation mehrere Fassungen, noch nicht Gehörtes kommt zuerst.
     Neue Fassungen bitte AM ENDE einer Liste anfügen: Das Spiel merkt sich die Position der bereits gehörten.
     Platzhalter: {h} Heckenhöhe, {slack} cm bis zur Schnur, {n} Anzahl, {required} verlangte Felder, {crop} Gemüse */
  inspection: {
    opening: [
      "18 Uhr. Ich eröffne hiermit die Begehung der Parzelle 17. Anwesend: ich. Und Sie. Wir gehen das der Reihe nach durch.",
      "Es ist 18 Uhr. Ich stelle die Beschlussfähigkeit fest. Ich bin beschlussfähig. Bitte gehen Sie links von mir und atmen Sie normal.",
      "Guten Abend. Dies ist kein Besuch. Wenn es einer wäre, hätte ich Kuchen dabei. … Der Kuchen in meiner Tasche ist Zufall. Wir beginnen.",
      "18 Uhr und null Minuten. Ich stand schon seit zehn vor am Tor, aber das zählt nicht. Klemmbrett. Bleistift. Haltung. Bitte.",
      "Es ist 18 Uhr. Ich habe heute den Gürtel mit der Werkzeugtasche angelegt. Zollstock links, Zuversicht rechts. Wir beginnen.",
      "Guten Abend. Ich habe unterwegs beschlossen, unvoreingenommen zu sein. Es hat bis zum Tor gehalten. Ich versuche es noch einmal. Guten Abend.",
      "18 Uhr. Der Bleistift ist gespitzt, die Brille geputzt, der Kopf leer. Also: frei. Ich meinte frei. Wir beginnen.",
      "Es ist 18 Uhr. Falls Sie nervös sind: Ich bin es auch. Ich habe es nur besser abgeheftet.",
    ],
    hedge: {
      close: [
        "{h} m. {slack} Zentimeter Luft bis zur Schnur. Sie leben gern gefährlich. Aber Sie leben.",
        "{h} m. {slack} Zentimeter unter der Grenze. Ich habe den Zollstock zweimal umgedreht. Er bleibt dabei.",
        "{h} m. Das ist zulässig. Es ist die Sorte zulässig, bei der ich nachts noch einmal aufstehe und nachsehe.",
        "{h} m. Noch {slack} Zentimeter. Die Hecke weiß, wo die Schnur hängt. Man sieht es ihr an.",
        "{h} m. {slack} Zentimeter. Dazwischen passt ein Brief. Ich habe es mit einem Brief geprüft. Es war Ihrer.",
        "{h} m. Bis zur Schnur sind es {slack} Zentimeter. Die Schnur hat die Luft angehalten. Ich habe ihr gesagt, sie darf jetzt.",
        "{h} m. {slack} Zentimeter. Sie schneiden Hecken wie andere Leute Kuchen: bis kurz vor den Teller.",
        "{h} m. {slack} Zentimeter Abstand. Früher hätte ich gesagt: knapp. Heute sage ich: mit Gefühl.",
      ],
      good: [
        "{h} m. Ordnungsgemäß. Ich habe zweimal gemessen, weil ich es nicht glauben wollte.",
        "{h} m. Eine Hecke mit Manieren. Ich habe ihr zugenickt. Halten Sie das bitte aus dem Protokoll heraus.",
        "{h} m. Oben gerade, unten grün. Mehr verlangt die Satzung nicht, und mehr verlange ich auch vom Leben nicht.",
        "{h} m. Ich hatte mir für diesen Punkt eine Viertelstunde freigehalten. Jetzt stehen wir hier. Schöne Hecke.",
        "{h} m. Die Hecke hat stillgehalten beim Messen. Das tun sie nur bei Leuten, die sie mögen.",
        "{h} m. Ich habe die Zahl schon vom Weg aus geschätzt und lag richtig. Einer von uns beiden hat sich an den anderen gewöhnt.",
        "{h} m. Ich habe mich beim Ablesen gebückt und beim Aufstehen gelächelt. Das hängt zeitlich zusammen, mehr nicht.",
        "{h} m. Mein Mann hätte nichts mehr nachzuschneiden gehabt. Er hätte trotzdem die Nagelschere geholt.",
      ],
      bare: [
        "{h} m. Zulässig. Obwohl man jetzt sehr viel voneinander sieht.",
        "{h} m. Eine Mindesthöhe kennt die Grundordnung nicht. Bisher musste sie auch noch niemand vermissen.",
        "{h} m. Das ist weniger eine Hecke als ein Hinweis auf eine Hecke. Aber der Hinweis ist regelkonform.",
        "{h} m. Der Igel kann jetzt darüber hinwegsehen. Er wirkt ein wenig überfordert von der Aussicht.",
        "{h} m. Ich kann Ihnen jetzt beim Frühstück zusehen. Ich tue es nicht. Sie hatten Marmelade.",
        "{h} m. So niedrig, dass ich beim Messen in die Knie gehen musste. Eine Hecke, vor der man sich verneigt. Auch gut.",
        "{h} m. Mein Liegestuhl ist jetzt von Ihnen aus einsehbar. Ich habe das gute Kissen aufgelegt.",
        "{h} m. Man könnte sich über diese Hecke hinweg die Hand geben. Ich stelle das nur fest.",
      ],
      bad: [
        "{h} m. Das ist keine Hecke, das ist ein Hochhaus mit Blättern. Verstoß.",
        "{h} m. Ich habe hinaufgesehen. Hinauf! Zu einer Hecke! Verstoß.",
        "{h} m. Die Schnur hängt nicht zur Zierde dort. Sie hat auch Gefühle. Verstoß.",
        "{h} m. Ab dieser Höhe müsste ich eigentlich den Luftraum benachrichtigen. Verstoß.",
      ],
    },
    bed: {
      good: [
        "{n} von 48 Feldern. Es wächst, wo es wachsen soll. Beinahe überall.",
        "{n} von 48 Feldern. Das Drittel ist erreicht. Ich habe die Felder einzeln begrüßt, dabei zählt es sich leichter.",
        "{n} von 48 Feldern. Hier hat jemand gearbeitet. Ich sehe es am Boden. Und an Ihren Knien.",
        "{n} von 48 Feldern. Die Vorgabe ist erfüllt. Die übrigen Felder dürfen sich davon gern etwas abschauen.",
        "{n} von 48 Feldern. Ich habe nur einmal gezählt. So weit ist es mit uns gekommen.",
        "{n} von 48 Feldern. Es ist nicht viel darüber, aber es ist darüber. Mit dieser Haltung bin ich Vorsitzende geworden.",
        "{n} von 48 Feldern. Alles frisch bestellt. Der Boden sieht aus, als hätte er Pläne.",
        "{n} von 48 Feldern. Das ist ein Drittel und ein wenig guter Wille. Ich habe beides notiert.",
      ],
      many: [
        "{n} von 48 Feldern! Das ist kein Garten mehr, das ist Pflichterfüllung.",
        "{n} von 48 Feldern. Ich musste beim Zählen umblättern. Das ist mir hier noch nie passiert.",
        "{n} von 48 Feldern. Verlangt waren {required}. Haben Sie zwischendurch eigentlich geschlafen? Rein statistisch gefragt.",
        "{n} von 48 Feldern. Wenn das Schule macht, müssen wir die Satzung nach oben öffnen. Ich nehme schon einmal Anlauf.",
        "{n} von 48 Feldern. Ich habe Ihnen einen zweiten Bogen mitgebracht. Ich trage neuerdings immer einen bei mir.",
        "{n} von 48 Feldern. Der Regenwurm Nummer zwölf hat um Versetzung hierher gebeten.",
        "{n} von 48 Feldern. Das ist mehr, als ich Finger, Zehen und Geduld habe. Sehr gut.",
        "{n} von 48 Feldern. Ich habe das Ergebnis laut vorgelesen. Es hat jemand anerkennend geschnauft. Vermutlich Herr Lehmann.",
      ],
      fresh: [
        "{n} von 48 Feldern. Das meiste wurde auffällig heute gesät. Die Satzung sagt „bepflanzt“. Sie sagt leider nicht, seit wann.",
        "{n} von 48 Feldern. Die Erde ist noch ganz aufgeregt. Manche dieser Samen wissen selbst noch nicht, dass sie gesät sind.",
        "{n} von 48 Feldern, überwiegend von heute. Ich nenne das nicht Trick. Ich nenne es „fristgerecht“, und ich betone es dabei sehr deutlich.",
        "{n} von 48 Feldern. Man sieht noch nichts, aber es ist vorhanden. So ähnlich wie meine gute Laune.",
      ],
      bad: [
        "{n} von 48 Feldern. Verlangt sind {required}. Der Rest ist, ich zitiere mein Klemmbrett, „Gegend“. Verstoß.",
        "{n} von 48 Feldern. Es sollten {required} sein. Ich habe auch unter den Brombeeren nachgesehen. Dort waren Brombeeren. Verstoß.",
        "{n} von 48 Feldern. Das Wort „naturnah“ steht mir auf der Zunge. Ich schlucke es hinunter. Es schmeckt nach Löwenzahn. Verstoß.",
        "{n} statt {required} Felder. Ihr Vorgänger hatte in Bielefeld übrigens auch keinen Erfolg. Er hat jetzt eine Zimmerpflanze. Verstoß.",
      ],
    },
    quiet: {
      good: [
        "Keine einzige Störung der Mittagsruhe. Ich habe so gut geruht, dass ich mir Sorgen gemacht habe.",
        "Mittagsruhe: ohne Vorkommnisse. Mittwoch habe ich eine Feder fallen hören. Sie wurde ermahnt. Sie nicht. Also die Feder schon.",
        "Kein Lärm zwischen 13 und 15 Uhr. Es war so still, dass ich mich denken hören konnte. Es ging um Sie. Nichts Schlimmes.",
        "Null Störungen. Ich habe die Null zweimal nachgezogen, damit sie schön rund wird.",
        "Keine Störung. Ich bin einmal aufgewacht, weil es so ruhig war. Dann habe ich weitergeruht. Aus Dankbarkeit.",
        "Mittagsruhe: eingehalten. Ich habe durch die geschlossenen Augen gesehen, wie Sie auf Zehenspitzen gingen. Das war hübsch.",
        "Kein Lärm. Der Liegestuhl hat zum ersten Mal seit Jahren nicht geknarrt. Er wollte wohl auch nicht stören.",
        "Null Störungen. Ich könnte mich daran gewöhnen. Ich habe schon damit begonnen.",
      ],
      once: [
        "Eine Störung. Eine ist zulässig. Ich hatte gerade vom Vereinsheim geträumt. Es war frisch gestrichen.",
        "Eine Störung. Die erlaubt die Ordnung, weil 1974 jemand niesen musste. Sie haben Ihr Niesen hiermit verbraucht.",
        "Eine Störung der Mittagsruhe. Ich bin nicht erschrocken. Mein Tee ist erschrocken. Zulässig.",
        "Einmal war es laut. Einmal darf es das. Ich habe es trotzdem notiert, aber in Schönschrift.",
        "Eine Störung. Ich habe sie an der Tonlage erkannt. Sie hacken in d-Moll. Zulässig.",
        "Eine Störung. Die Amsel hat sich beschwert, nicht ich. Ich habe sie auf die Ordnung verwiesen.",
      ],
      bad: [
        "{n} Störungen der Mittagsruhe. Ich habe jede einzeln abgeheftet. Mit Uhrzeit. Verstoß.",
        "{n} Störungen. Bei der zweiten habe ich noch gehofft, es sei ein Specht. Es war kein Specht. Verstoß.",
        "{n} Störungen der Mittagsruhe. Der Liegestuhl und ich haben darüber gesprochen. Wir sind beide enttäuscht. Verstoß.",
        "{n} mal Lärm in der Mittagsruhe. Ich könnte Ihnen den Rhythmus vorklopfen. Ich tue es nicht. Aber ich könnte. Verstoß.",
      ],
    },
    impression: {
      empty: [
        "Zum Gesamteindruck: Es ist sehr … übersichtlich.",
        "Zum Gesamteindruck: viel Platz. Man könnte hier hervorragend etwas anbauen.",
        "Zum Gesamteindruck: Der Garten hält sich alle Möglichkeiten offen. Ausnahmslos alle.",
        "Zum Gesamteindruck: Er ist schnell gewonnen. Das ist aber auch das Einzige, was ich dazu notiert habe.",
        "Zum Gesamteindruck: aufgeräumt. So sieht ein Garten aus, der gerade ausgeatmet hat.",
        "Zum Gesamteindruck: Das meiste ist wohl schon geerntet. Ich habe mir den Rest dazugedacht. Er stand sehr ordentlich.",
        "Zum Gesamteindruck: Erde. Ehrliche Erde. Man sieht ihr nichts nach, aber auch nichts an.",
        "Zum Gesamteindruck: Es ist viel Himmel in diesem Garten. Ich habe ihn nicht mitgezählt.",
      ],
      rows: [
        "Zum Gesamteindruck: sortenreine Reihen. Ich muss mich einen Moment setzen. Vor Ordnung.",
        "Zum Gesamteindruck: jede Reihe eine Sorte. Man könnte ein Lineal anlegen. Ich habe ein Lineal angelegt. Danke.",
        "Zum Gesamteindruck: Reihen. Echte Reihen. Ich habe heute früh schon einmal heimlich herübergesehen und bin gleich noch einmal zurückgegangen.",
        "Zum Gesamteindruck: Hier weiß jedes Gemüse, wo es hingehört. Das können nicht viele von sich behaupten.",
        "Zum Gesamteindruck: Reihen, wieder Reihen. Ich habe das Lineal zu Hause gelassen. Zum ersten Mal. Es fühlt sich leicht an.",
        "Zum Gesamteindruck: Man könnte nach diesen Reihen eine Uhr stellen, wenn Uhren aus Gemüse wären.",
        "Zum Gesamteindruck: So gerade Reihen hatte zuletzt das Einmaleins. Und das hatte weniger Blätter.",
        "Zum Gesamteindruck: Ich bin die Reihen abgegangen. Dann bin ich sie zurückgegangen. Ich hatte dafür keinen Grund.",
      ],
      mirrored: [
        "Zum Gesamteindruck: spiegelbildlich angelegt. Mein Mann hätte die Wasserwaage gezückt. Aus Freude.",
        "Zum Gesamteindruck: links wie rechts. Ich habe es mit einem Handspiegel überprüft. Danach saß auch meine Frisur.",
        "Zum Gesamteindruck: symmetrisch. Das macht man nicht aus Versehen. Das macht man für jemanden, der es bemerkt. … Ich habe es bemerkt.",
        "Zum Gesamteindruck: Man könnte diesen Garten in der Mitte falten, und es ginge auf. Bitte falten Sie ihn nicht.",
        "Zum Gesamteindruck: links gleich rechts. Ich habe mich genau in die Mitte gestellt. Man fühlt sich dort sehr gerecht.",
      ],
      colorful: [
        "Zum Gesamteindruck: Radieschen, Salat und Tomaten nebeneinander. Bunt. Ich meine das als Feststellung. Nicht nur.",
        "Zum Gesamteindruck: alle drei Sorten. Es sieht aus wie ein Salat, der noch nichts davon weiß.",
        "Zum Gesamteindruck: Rot, Grün, noch ein Rot. Eine Farbe mehr, und ich hätte einen Festausschuss einberufen müssen.",
        "Zum Gesamteindruck: vielfältig. Ich hatte für dieses Wort bisher kein Kästchen. Ich habe eines dazugemalt.",
        "Zum Gesamteindruck: Es sieht aus wie das Titelbild eines Samenkatalogs. Seite 1. Nicht die Rückseite, wie bei der Neun.",
        "Zum Gesamteindruck: bunt gemischt und trotzdem friedlich. Ich überlege, das Gemüse einmal zu einer Sitzung einzuladen.",
        "Zum Gesamteindruck: drei Sorten, keine Streitigkeiten. Ich habe Ausschüsse mit weniger Teilnehmern erlebt, die das nicht geschafft haben.",
        "Zum Gesamteindruck: farbenfroh. Ich trage seit heute übrigens einen bunten Knopf. Innen. Es besteht kein Zusammenhang.",
      ],
      mono: [
        "Zum Gesamteindruck: ausschließlich {crop}. Konsequent. Man könnte auch sagen: stur. Ich schätze beides.",
        "Zum Gesamteindruck: {crop}. Und daneben: {crop}. Ich habe das Protokoll mit Unterführungszeichen ausgefüllt.",
        "Zum Gesamteindruck: nur {crop}. Sie haben sich entschieden. Die meisten Menschen schaffen das nicht einmal beim Kuchen.",
        "Zum Gesamteindruck: {crop}, so weit das Auge reicht. Es reicht bis zum Zaun. Dahinter bin ich.",
      ],
      normal: [
        "Zum Gesamteindruck: Man erkennt eine Absicht. Das ist mehr als bei Parzelle 9.",
        "Zum Gesamteindruck: Es ist ein Garten. Ich weiß, das klingt nach wenig. Sie haben die anderen nicht gesehen.",
        "Zum Gesamteindruck: ordentlich genug, um nichts zu sagen. Unordentlich genug, um hinzusehen. Ich habe hingesehen.",
        "Zum Gesamteindruck: Hier wurde etwas versucht. Ich achte das. Im Rahmen der Möglichkeiten. Ihrer.",
        "Zum Gesamteindruck: Dieser Garten sieht aus, als käme morgen wieder jemand. Das schreibe ich nicht oft.",
        "Zum Gesamteindruck: Es wirkt, als kenne hier jemand jedes Blatt beim Namen. Ich erwarte keine Liste. Aber ich nähme eine.",
        "Zum Gesamteindruck: unverwechselbar die 17. Das war früher eine Beschwerde.",
        "Zum Gesamteindruck: Ich habe lange nach dem richtigen Wort gesucht. Es steht jetzt da. Ich lese es nicht vor.",
      ],
    },
    pumpkinQuestion: [
      "Das Ergebnis ist bedauerlich. Möchten Sie zu Protokoll geben, warum ich keine Abmahnung ausstellen sollte?",
      "Nach diesem Stand läuft es auf eine Abmahnung hinaus. Sie haben das letzte Wort. Es darf auch ein Satz sein.",
      "Ich hole jetzt gleich das rote Formular heraus. Es klemmt etwas in der Tasche. Möchten Sie solange noch etwas vorbringen?",
    ],
    pumpkinLate: [
      "Günther. … Sie wissen von Günther. Nun. Mir fällt gerade auf, dass eine dieser Seiten ohnehin unleserlich war.",
      "Woher kennen Sie seinen … Das Wetter ist schön heute. Eine Windböe hat soeben ein Blatt vom Klemmbrett gerissen. Sie haben sie auch gespürt.",
      "Leiser. Er kann Sie hören. … Eine Beanstandung könnte sich als Rechenfehler herausstellen. Ich bin plötzlich sehr schlecht im Rechnen.",
    ],
    silence: [
      "Kein Einwand. Das ist immerhin korrekt.",
      "Keine Ausreden. Das hatte ich in vierzig Jahren erst zweimal. Es ändert nichts. Aber ich habe es bemerkt.",
      "Sie stehen dazu. Aufrecht sogar. Das trage ich unter „Sonstiges“ ein. Es ist die schönste Rubrik.",
    ],
  },

  outcomes: {
    exemplary: { stamp: "Vorbildlich", title: "Belobigung", mood: "mild",
      text: "Der Vorstand stellt fest, dass es nichts festzustellen gibt. Die Parzelle 17 wird als Musterparzelle geführt. Frau Kowalke hat beim Unterschreiben kurz gelächelt. Zeugen sind nicht bekannt." },
    pumpkinGodparent: { stamp: "Vorbildlich", title: "Belobigung mit Kürbispatenschaft", mood: "mild",
      text: "Keine Beanstandungen. Darüber hinaus wird Ihnen, außerhalb des Protokolls, die Patenschaft für einen gewissen Günther übertragen. Vorlesezeit ist dienstags, 16 Uhr. Es gibt Marmorkuchen." },
    tolerated: { stamp: "Geduldet", title: "Duldungsbescheid", mood: "mild",
      text: "Es liegt ein Verstoß vor. Die Vorsitzende hatte an der betreffenden Stelle etwas im Auge. Links. Sie bittet darum, das nicht als Zuneigung zu werten, es sei aber auch nicht verboten." },
    standoff: { stamp: "Geduldet", title: "Duldungsbescheid gemäß Kürbis", mood: "caught",
      text: "Die Beanstandungen wurden aus Gründen, die 312 kg wiegen, nicht weiter verfolgt. Beide Seiten vereinbaren Stillschweigen. Der Kürbis war bei den Verhandlungen anwesend." },
    warning: { stamp: "Abmahnung", title: "Abmahnung", mood: "outraged",
      text: "Ihnen wird hiermit die erste Abmahnung erteilt. Sie ist gut sichtbar in der Laube aufzuhängen, gerade, auf Augenhöhe der Vorsitzenden (1,58 m). Eine Wiederholung der Woche wird dringend nahegelegt." },
  },

  /* Zitate auf dem Bescheid als Bild. Es sehen auch Leute, die das Spiel nicht kennen: Wendungen der Geschichte nicht verraten */
  certificate: {
    outcomes: {
      exemplary: [
        "Ich habe nichts gefunden. Ich habe zweimal gesucht. Das zweite Mal aus Freude.",
        "An dieser Hecke könnte man ein Lineal eichen. Ich habe es getan.",
        "Bitte ändern Sie nichts. Auch nicht aus Versehen.",
      ],
      pumpkinGodparent: [
        "Keine Beanstandung. Dienstag, 16 Uhr. Mehr steht nicht im Protokoll, und mehr sage ich auch nicht.",
        "Man kann sich auf Sie verlassen. Ich habe das geprüft, während Sie wegsahen.",
        "Vorbildlich. Der Marmorkuchen ist davon unabhängig. Weitgehend.",
      ],
      tolerated: [
        "Ich hatte etwas im Auge. Es war ungefähr so groß wie der Verstoß.",
        "Geduldet heißt nicht gebilligt. Es heißt, dass ich gerade woanders hingesehen habe.",
        "Ich habe den Verstoß gesehen und beschlossen, dass er mich nicht gesehen hat.",
      ],
      standoff: [
        "Ich habe nichts zu beanstanden. Sie haben nichts zu erzählen. Guten Abend.",
        "Über die Gründe dieses Bescheids gebe ich keine Auskunft. Auch mir selbst nicht.",
        "Es gibt Dinge, die wiegen schwerer als eine Hecke. Bitte fragen Sie nicht, wie viel.",
      ],
      warning: [
        "Bitte gerade aufhängen. Ich komme mit der Wasserwaage.",
        "Ich bin nicht wütend. Ich bin schriftlich.",
        "Nehmen Sie es nicht persönlich. Es steht nur Ihre Parzelle darauf.",
      ],
    },
    endings: {
      friendship: ["Ich habe das Formular dreimal gelesen. Es spricht nichts dagegen. Es spricht sogar etwas dafür."],
      deputy: ["Willkommen im Vorstand. Ihr Klemmbrett hat keine Feder. Die Feder muss man sich verdienen."],
      neighborly: ["Ein weiteres Jahr. Ich habe es mit Kugelschreiber eingetragen."],
      standoff: ["Wir haben uns auf Schweigen geeinigt. Es war ein sehr gutes Gespräch."],
      probation: ["Vier Wochen auf Probe. Ich habe schon Menschen kürzer gekannt und länger bereut."],
    },
  },
};
