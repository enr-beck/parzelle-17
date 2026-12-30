/* Alle längeren Texte des Spiels. */
import type { Mood, Outcome } from "../types.ts";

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
      good: [
        "{n} Tomatenbeete. Eine gerade Zahl. Ich habe paarweise gezählt, es blieb keine übrig. Schön für die Tomaten.",
        "Tomatenbeete: {n}. Ich habe durch zwei geteilt, und es ging auf. So etwas rettet mir den Abend.",
        "{n} Tomatenbeete, lauter Paare. Ich habe sie nicht gestört. Ich habe nur kurz genickt."],
      bad: [
        "{n} Tomatenbeete. Verlangt ist eine gerade Zahl ab zwei. Irgendwo hier fühlt sich eine Tomate allein. Verstoß.",
        "Tomatenbeete: {n}. Zulässig sind zwei, vier, sechs und so fort. Das „und so fort“ habe ich eigens unterstrichen. Verstoß.",
        "Tomatenbeete: {n}. Ich habe es mit Runden versucht. Die Satzung rundet nicht. Verstoß."] },
    red: { name: "Roter Donnerstag", rule: "Rot ist donnerstags unerwünscht. An Tag 4 dürfen weder Radieschen noch Tomaten geerntet werden.",
      good: [
        "Am Donnerstag wurde nichts Rotes geerntet. Der Donnerstag dankt es Ihnen. Er sagt es nur nicht.",
        "Kein Rot am Donnerstag. Ich selbst trug vorsorglich Grau.",
        "Der Donnerstag verlief ohne Rot. Nur der Sonnenuntergang hat sich nicht daran gehalten. Er bekommt ein Schreiben."],
      bad: [
        "Am Donnerstag wurde Rotes geerntet. {n} mal. Vor aller Augen. Also vor meinen. Verstoß.",
        "Rote Ernten am Donnerstag: {n}. Der Nachtrag hat zwei Zeilen. Das Wort „Rot“ steht in der ersten. Verstoß.",
        "Rote Ernten am Donnerstag: {n}. Ich hatte kurz gehofft, farbenblind zu sein. Ich bin es nicht. Verstoß."] },
    variety: { name: "Sortenproporz", rule: "Bei der Begehung müssen Radieschen, Salat und Tomaten gleichzeitig im Beet stehen.",
      good: [
        "Radieschen, Salat und Tomaten sind anwesend. Damit ist das Gemüse beschlussfähig.",
        "Drei Sorten, alle anwesend. Ich habe sie einzeln aufgerufen. Der Salat hat genickt. Es kann Wind gewesen sein.",
        "Radieschen, Salat, Tomaten. Der Proporz ist gewahrt. Es musste nicht einmal gelost werden."],
      bad: [
        "Es wachsen {n} von drei Sorten. Das Gemüse ist nicht beschlussfähig. Verstoß.",
        "Erschienen sind {n} von drei Sorten. Eine Entschuldigung des fehlenden Gemüses liegt nicht vor. Verstoß.",
        "{n} von drei Sorten. Das ist kein Proporz. Das ist Klüngel. Verstoß."] },
    edge: { name: "Repräsentationsstreifen", rule: "Die sechs Felder ganz rechts am Zaun müssen vollständig bestellt sein. Dort sieht man sie am besten.",
      good: [
        "Der Streifen am Zaun ist vollständig. Ich sehe ihn von der Küche aus. Rein zufällig.",
        "Sechs von sechs Feldern am Zaun. Ich habe heute früh zwei Tassen Tee lang hingesehen. Üblich ist eine.",
        "Der Streifen am Zaun ist lückenlos. Von meiner Seite aus wirkt der ganze Verein dadurch größer."],
      bad: [
        "Am Zaun sind nur {n} von sechs Feldern bestellt. Ich schaue da jeden Morgen hin. Jeden Morgen. Verstoß.",
        "Streifen am Zaun: {n} von sechs Feldern. Repräsentiert wird damit vor allem Erde. Verstoß.",
        "Am Zaun bestellt: {n} von sechs Feldern. Ich habe die Gardine zugezogen. Das tue ich sonst nur bei Gewitter. Verstoß."] },
    neighbors: { name: "Abstandsgebot", rule: "Radieschen und Salat dürfen nicht direkt nebeneinander stehen. Es gab 1962 einen Vorfall.",
      good: [
        "Radieschen und Salat halten Abstand. So kann 1962 endlich ruhen.",
        "Zwischen Radieschen und Salat ist überall Abstand. Man grüßt sich von Weitem. Das ist oft die beste Art.",
        "Radieschen hier, Salat dort. Ich habe den Frieden nachgemessen. Er ist mindestens ein Feld breit."],
      loophole: [
        "Radieschen und Salat können sich nicht streiten, wenn sie nicht beide da sind. Das ist … zulässig. Und ein wenig traurig.",
        "Kein Radieschen neben einem Salat, weil höchstens einer von beiden gekommen ist. So löst man auch Familienfeiern.",
        "Der Abstand ist eingehalten. Er ist sogar unendlich, da eine Seite nicht erschienen ist. Rechnerisch ist das vorbildlich."],
      bad: [
        "Radieschen direkt neben Salat, an {n} Stellen. Haben wir aus 1962 denn nichts gelernt? Verstoß.",
        "Radieschen neben Salat, Fundstellen: {n}. 1962 fing es genauso an. Mit Nähe. Verstoß.",
        "Radieschen und Salat Blatt an Blatt, Fundstellen: {n}. Ich habe sie gebeten auseinanderzurücken. Sie sind verwurzelt. Verstoß."] },
    privacy: { name: "Mindestsichtschutz", rule: "Die Hecke muss mindestens {min} m hoch sein. Die Höchsthöhe gilt weiterhin. Der Vorstand sieht darin keinen Widerspruch.",
      good: [
        "Hoch genug für den Sichtschutz, niedrig genug für die Ordnung. Sie haben das Fenster getroffen. Es ist zehn Zentimeter breit.",
        "{h} m. Man sieht nicht hinein. Ich habe es an drei Stellen versucht, damit es amtlich ist.",
        "{h} m. Der Sichtschutz schützt. Was ich dahinter vermute, bleibt meine Sache."],
      bad: [
        "{h} m. Man kann hineinsehen. Ich möchte gar nicht hineinsehen. Ich muss jetzt. Verstoß.",
        "{h} m. Verlangt sind {min} m. Der Igel hat im Vorbeigehen weggesehen. Aus Takt. Verstoß.",
        "{h} m. Das ist kein Sichtschutz, das ist eine Einladung. Ich habe sie dienstlich angenommen. Verstoß."] },
    cash: { name: "Gemeinnützigkeit", rule: "Bei der Begehung dürfen höchstens {max} € in der Kasse sein. Wir sind ein Verein, kein Konzern.",
      good: [
        "{n} € in der Kasse. Bescheiden. So hat der Verein auch angefangen. Und so ist er geblieben.",
        "{n} € in der Kasse. Ich habe zweimal gezählt und einmal geseufzt. Vor Erleichterung.",
        "{n} €. Das ist kein Vermögen. Das ist Kleingeld mit Haltung."],
      loophole: [
        "{n} € in der Kasse und ein bemerkenswert voller Korb. Gemüse ist kein Bargeld. Ich habe leider selbst dafür gestimmt.",
        "{n} € in der Kasse. Das eigentliche Vermögen liegt im Korb und hat Blätter. Eine Spalte dafür gibt es nicht. Ich habe gesucht.",
        "{n} € in der Kasse. Den Korb habe ich gesehen. Die Satzung sieht ihn nicht. Einer von uns beiden muss nachgeben."],
      bad: [
        "{n} € in der Kasse. Ab dieser Summe spricht man von Kapital. Verstoß.",
        "{n} € in der Kasse. Erlaubt sind {max} €. Mit dem Rest ließen sich ja Dinge tun. Verstoß.",
        "{n} €. Der Deckel der Kasse ging nicht mehr geräuschlos zu. So fängt es bei den Konzernen auch an. Verstoß."] },
    watering: { name: "Wasserzeiten", rule: "Gegossen wird nur vor {to} Uhr. Ein Versehen pro Woche wird hingenommen.",
      good: [
        "Gegossen wurde zu den Wasserzeiten. Die Regentonne lässt ausrichten, sie habe gut geschlafen.",
        "Die Wasserzeiten wurden eingehalten. Die Gießkanne hat nachmittags ein Hobby angefangen. Sie steht.",
        "Der Nachmittag blieb trocken, im zulässigen Rahmen. Das kann ich über wenige Nachmittage schreiben."],
      bad: [
        "Nach {to} Uhr wurde {n} mal gegossen. Nachmittagswasser ist für den Notfall. Und für Tee. Verstoß.",
        "Gießvorgänge nach {to} Uhr: {n}. Einmal ist ein Versehen. Danach nennt man es Gewohnheit. Verstoß.",
        "Gießvorgänge nach {to} Uhr: {n}. Ich habe es plätschern hören. Es klang schön. Das macht es nicht besser. Verstoß."] },
    gifts: { name: "Unbestechlichkeit", rule: "Zuwendungen an die Vorsitzende sind in dieser Woche untersagt. Auch Gemüse. Auch gut gemeintes.",
      good: [
        "Keine Zuwendungen. Vorbildlich unbestechlich. Ich hatte allerdings schon einen Teller hingestellt.",
        "Es wurde nichts überreicht. Ich habe zweimal in meine leere Schürzentasche gesehen. Dienstlich.",
        "Keine Zuwendungen. Sie haben mir eine Woche lang nichts geschenkt, und zwar sehr aufmerksam."],
      loophole: [
        "Keine Zuwendungen. Dass wir beide über gewisse Dinge schweigen, gilt nicht als Zuwendung. Ich habe nachgesehen. Zweimal.",
        "Keine Zuwendungen im Sinne des Nachtrags. Über andere Sinne wurde nicht abgestimmt.",
        "Es wurde nichts überreicht. Was wir beide hinter dem Zaun wissen, ist rund und kein Geschenk."],
      bad: [
        "{n} Zuwendungen an die Vorsitzende. Sie waren sehr gut. Trotzdem. Verstoß.",
        "Zuwendungen an die Vorsitzende: {n}. Ich habe alles aufgegessen, damit es nicht herumliegt. Beweismittel gibt es also keine. Verstoß.",
        "Zuwendungen an die Vorsitzende: {n}. Ich hätte ablehnen müssen. Ich hatte aber gerade die Hände frei. Verstoß."] },
    showBasket: { name: "Schaukorbpflicht", rule: "Zur Begehung liegen mindestens {pieces} Stück Gemüse im Korb. Der Anblick dient der Moral.",
      good: [
        "{n} Stück im Schaukorb. Die Moral hat sich messbar gehoben. Um einen Punkt.",
        "Stück im Schaukorb: {n}. Ich bin einmal um ihn herumgegangen. Das mache ich sonst nur bei Denkmälern.",
        "Stück im Schaukorb: {n}. Man möchte „ah“ sagen. Ich habe „ordnungsgemäß“ gesagt. Es war so gemeint."],
      bad: [
        "{n} Stück im Schaukorb, verlangt sind {pieces}. Das ist kein Schaukorb. Das ist ein Korb. Verstoß.",
        "Stück im Schaukorb: {n}, verlangt sind {pieces}. Zur Schau gestellt wird vor allem Geflecht. Verstoß.",
        "Stück im Schaukorb: {n} statt {pieces}. Die Moral hat hineingesehen und sich wieder hingelegt. Verstoß."] },
    symmetry: { name: "Symmetriegebot", rule: "Die linke und die rechte Hälfte des Beets müssen bei der Begehung spiegelbildlich bepflanzt sein. Es zählt die Sorte, nicht die Größe.",
      good: [
        "Links wie rechts. Ich habe in der Mitte gestanden und mich zum ersten Mal seit Jahren ausgeglichen gefühlt.",
        "Links wie rechts. Ich habe das Beet im Geist zusammengeklappt. Es ging auf. Auch der Geist.",
        "Spiegelbildlich, Feld für Feld. Ein Spiegel hätte es kaum besser gemacht, und der hat ja nur eine Aufgabe."],
      loophole: [
        "Links wächst nichts, rechts wächst nichts. Das ist vollkommen symmetrisch. Ich hatte es mir nur grüner vorgestellt.",
        "Beide Seiten sind gleich leer. So herrscht auch Gerechtigkeit: Es hat niemand etwas.",
        "Nichts spiegelt sich in nichts. Der Nachtrag ist erfüllt. Ich fühle mich trotzdem ein wenig hereingelegt."],
      bad: [
        "Links und rechts stimmen nicht überein. Abweichende Stellen: {n}. Ich musste den Kopf schief halten. Er steht noch so. Verstoß.",
        "Abweichungen zwischen links und rechts: {n}. Das Beet sieht aus, als hätte es sich im Dunkeln angezogen. Verstoß.",
        "Abweichungen zwischen links und rechts: {n}. Ich habe es auch von hinten versucht. Dann waren sie andersherum. Verstoß."] },
    greeting: { name: "Grußpflicht", rule: "Mitglieder führen jeden Tag ein Gespräch mit der Vorsitzenden am Zaun, auch am Tag der Begehung. Der Inhalt ist freigestellt.",
      good: [
        "Sie haben mich jeden Tag gegrüßt. Ich habe eine Strichliste geführt. Sie hängt am Kühlschrank. Aus Gründen der Beweissicherung.",
        "Jeden Tag ein Gespräch. Ich musste mir abends neue Bemerkungen überlegen. Das war viel Arbeit. Es war schöne Arbeit.",
        "Sieben Tage, sieben Gespräche. Mein Mhm ist seitdem merklich lockerer."],
      bad: [
        "Tage ohne Gruß: {n}. Ich stand am Zaun. Ich hatte mir sogar schon etwas zum Wetter überlegt. Verstoß.",
        "Tage ohne Gespräch: {n}. Ich habe dann mit dem Zaunpfahl geredet. Er ist ein guter Zuhörer, aber hölzern. Verstoß.",
        "Tage ohne Gespräch: {n}. Ich habe an der Uhr gerüttelt. An ihr lag es nicht. Verstoß."] },
    afterHours: { name: "Feierabendgebot", rule: "Ab {from} Uhr ruht das Werkzeug. Ein letzter Handgriff pro Woche wird hingenommen. Ernten ist erlaubt, denn es geschieht mit bloßen Händen.",
      good: [
        "Ab {from} Uhr ruhte das Werkzeug. Die Hacke wirkt erholt. Man sieht es am Stiel.",
        "Der Feierabend wurde eingehalten, im zulässigen Rahmen. Die Gießkanne hat zum ersten Mal einen Sonnenuntergang gesehen.",
        "Feierabend ab {from} Uhr, ordnungsgemäß. Abends war es so ruhig, dass ich selbst fast aufgehört hätte."],
      bad: [
        "Handgriffe nach {from} Uhr: {n}. Auch eine Gießkanne hat ein Privatleben. Verstoß.",
        "Handgriffe nach {from} Uhr: {n}. Die Hacke hat dabei gegähnt. Man hörte es bis hierher. Verstoß.",
        "Handgriffe nach {from} Uhr: {n}. Einer war geduldet. Fleiß ist kein Rechtfertigungsgrund. Verstoß."] },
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
<p>Ab und zu taucht beim Hacken etwas auf, das jemand vermisst. Behalten, zurückgeben oder melden? Das Register liegt im Aktenordner.</p>
<p>Wer es ruhiger oder eiliger mag, stellt unter „Ordnung“ oder auf dem Startbildschirm die Uhr um. In Dialogen steht sie still.</p>`,
    rulesTitle: "Was geprüft wird",
    rules: `<ul class="situation"><li><b>Hecke:</b> höchstens {hedge} m. Sie wächst jede Nacht {growth}&nbsp;cm, in der Saison {growthSeason}&nbsp;cm. Die Heckenschere kürzt um {cut}&nbsp;cm.</li>
<li><b>Beet:</b> mindestens {required} der {fields} Felder sind bepflanzt oder wurden diese Woche beerntet.</li>
<li><b>Mittagsruhe:</b> Von {from} bis {to} Uhr sind Hacke und Heckenschere zu laut. Einmal wird es hingenommen.</li>
<li><b>Nachträge:</b> Dazu kommen wechselnde Zusatzregeln. Vor einer einzelnen Woche wählen Sie, ob keiner, zwei oder vier gelten. Sie stehen unter „Ordnung“, samt aktuellem Stand.</li>
<li><b>Anträge:</b> In der Laube lässt sich einmal je Woche gegen Gebühr eine Ausnahme beantragen. Frau Kowalke genehmigt, lehnt ab oder genehmigt etwas anderes.</li>
<li><b>Einspruch:</b> Eine Abmahnung lässt sich einmal anfechten. Dafür muss man wissen, was in der Woche am Brett stand und am Zaun gesagt wurde.</li></ul>
<p><b>Der Aushang</b> hängt jeden Morgen aus und ändert meistens nichts. An manchen Tagen aber gilt er wirklich, zum Beispiel wenn der Regen genehmigt wurde. Auch das steht dann unter „Ordnung“.</p>`,
    kowalkeTitle: "Frau Kowalke",
    kowalke: `<p>Sie steht rechts am Zaun. Ein Gespräch am Tag und etwas Gemüse stimmen sie milder, Lärm in der Mittagsruhe nicht. Ist sie wohlwollend, übersieht sie bei der Begehung einen Verstoß. Zugeben würde sie das nie.</p>`,
    seasonTitle: "Eine Woche oder eine Saison",
    season: `<p>Die einzelne Woche endet mit einem Bescheid. In der Saison bleiben Garten, Geld und Ruf {weeks} Wochen lang erhalten, und es kommen neue Sorten und Dekoration dazu. Bei der {warnings}. Abmahnung ist die Parzelle weg. Gespeichert wird von selbst.</p>`,
    controlsTitle: "Bedienung",
  },

  /* Mini-Games: Frau Kowalke misst die Heckenkante, {n} = Abweichung. form = Bemerkung zum ausgefüllten Formular.
     root = gezogener Löwenzahn, back = am Morgen nach dem Abreißen. scale = Frau Kowalke beim Wiegen, morning steht im Aushang.
     Neue Fassungen bitte nur AM ENDE ergänzen. */
  minigames: {
    hedge: {
      neat: [
        "{n} Millimeter. Ich sage nichts. Ich notiere nur.",
        "{n} Millimeter. Die Wasserwaage hat kurz genickt. Das tut sie sonst nur bei mir.",
        "{n} Millimeter. Ich habe zweimal gemessen. Beim zweiten Mal zum Vergnügen.",
        "{n} Millimeter. An dieser Kante könnte man ein Lineal ausrichten. Ich habe eines geholt. Es stimmt jetzt.",
      ],
      fair: [
        "{n} Millimeter. Das liegt innerhalb der Toleranz. Die Toleranz liegt bei mir.",
        "{n} Millimeter. Von meinem Küchenfenster aus wirkt es gerade. Ich werde öfter von dort schauen.",
        "{n} Millimeter. Die Hecke hat sich bemüht. Sie offenbar auch.",
        "{n} Millimeter. Die Blase der Wasserwaage sucht noch. Sie ist aber guter Dinge.",
      ],
      crooked: [
        "{n} Millimeter. Ich habe die Wasserwaage wieder eingepackt. Sie hat genug gesehen.",
        "{n} Millimeter. Das ist keine Kante, das ist ein Höhenprofil. Ich hänge es zu den Wanderkarten.",
        "{n} Millimeter. Irgendwo stimmt die Höhe. Ich habe die Stelle markiert.",
        "{n} Millimeter. Eine Amsel hat sich daraufgesetzt und ist heruntergerutscht. Ich habe es als Unfall aufgenommen.",
      ],
    },
    form: {
      neat: [
        "Frau Kowalke hält es gegen das Licht und findet auch dort nichts.",
        "Sie hat eine Kopie für sich gemacht. Privat.",
        "Es soll künftig als Muster aushängen. Hinter Glas.",
      ],
      fair: [
        "Sie hat mit Bleistift nachgeholfen. Sehr dünn, damit es niemand merkt.",
        "Ein Feld hat ihr leidgetan. Es wurde nachsichtig gelesen.",
        "Das Kohlepapier hat das meiste davon verstanden.",
      ],
      sloppy: [
        "Es wurde trotzdem angenommen. Der Ordner war gerade offen.",
        "Sie hat es glatt gestrichen. Dreimal. Es lag nicht am Papier.",
        "Die Bearbeitung erfolgt wie üblich. Das Seufzen war gebührenfrei.",
      ],
    },
    root: {
      neat: [
        "Die Wurzel ist länger als der Löwenzahn hoch war. Er hat das nie erwähnt.",
        "Sie halten ihn in der Hand, vollständig. Es fühlt sich an wie eine erledigte Akte.",
        "Er kommt heraus, mit allem, was er hatte. Der Kompost hat schon Platz gemacht.",
        "Unten hängt noch ein wenig Nachbargrundstück daran. Sie klopfen es ab und sagen nichts.",
      ],
      fair: [
        "Ein kurzes Knacken. Der Rest bleibt unten und sieht es ein.",
        "Das meiste ist draußen. Über den Rest wird nicht gesprochen.",
        "Die Spitze fehlt. Sie war vermutlich ohnehin nur beratend tätig.",
      ],
      torn: [
        "Ein Knacken. Oben halten Sie den Löwenzahn, unten bleibt der Löwenzahn.",
        "Er hat losgelassen. Allerdings nur oben. Von unten hört man nichts, und das klingt nach Planung.",
        "Die Blüte ist beschlagnahmt. Die Leitung sitzt weiterhin unter der Erde.",
      ],
      back: [
        "Der Löwenzahn ist wieder da, mit Verstärkung. Sie stehen am Feldrand und sehen zu. Im Weg sind sie nicht.",
        "Am Feldrand steht der Löwenzahn von gestern. Er hat Zeugen mitgebracht. Sie stören niemanden.",
        "Der abgerissene Löwenzahn ist zurück, zu dritt. Frau Kowalke führt sie als Besucher.",
      ],
    },
    scale: {
      morning: "Die Vereinswaage hat sich wiedergefunden, hinter der losen Latte. Günther trägt heute die leichte Mütze.",
      neat: [
        "Ausgeglichen. Bitte atmen Sie noch nicht. … Jetzt. Er hat sein Gewicht gehalten. Ich bin sehr stolz auf ihn. Das steht nicht im Protokoll.",
        "Der Zeiger steht genau in der Mitte. So ruhig hat er zuletzt 1974 gestanden. Da war die Waage kaputt.",
        "Auf den Punkt. Günther hat das natürlich auch gemerkt. Sehen Sie, wie er schaut. Bescheiden.",
        "Das stimmt genau. In Kilogramm darf ich es nicht ausrechnen. Ich habe den Rechner vorsorglich verliehen.",
      ],
      fair: [
        "Beinahe. Die Differenz ist die Mütze. Ich ziehe immer die Mütze ab.",
        "Fast. Er hat gerade eingeatmet, das muss man berücksichtigen.",
        "Der Zeiger zittert knapp daneben. Er ist es nicht gewohnt, dass man ihn ansieht.",
      ],
      off: [
        "Das kann nicht stimmen. Ich schreibe „stattlich“ und unterstreiche es.",
        "Demnach wäre er eine Zwiebel. Sagen Sie das bitte nicht in seiner Gegenwart.",
        "Die Waage ist anderer Meinung als Sie. Ich bin anderer Meinung als die Waage. Günther enthält sich.",
      ],
    },
    /* Haltung bewahren: caught = beim Umdrehen ertappt, der Rest = Urteil danach */
    composure: {
      caught: [
        "Sie bücken sich. Ich notiere: Sport.",
        "Lassen Sie es ruhig liegen. Ich habe es ja nun schon gesehen.",
        "Das lag eben noch anders. Ich sage das nur für mich.",
        "Ich drehe mich noch einmal um. Beim nächsten Mal stehen Sie bitte schon.",
        "Bewegt hat sich hier etwas. Der Zwerg war es nicht, der hat ein Alibi.",
        "Ich habe Augen im Hinterkopf. Heute habe ich die anderen benutzt.",
      ],
      neat: [
        "Hier liegt nichts herum. Vorhin war mir, als läge hier etwas herum. Ich werde die Brille putzen.",
        "Sie stehen sehr gerade. So steht nur jemand, der nichts getan hat. Oder alles.",
        "Tadellos. Es hat ab und zu geklappert. Ich habe es der Hecke zugeschrieben.",
        "Ich habe mich mehrmals umgedreht und jedes Mal war es ordentlicher. Ich sollte das öfter tun.",
      ],
      fair: [
        "Das meiste steht. Der Rest ruht sich aus. Ich habe Verständnis, aber keines, das man abheften kann.",
        "Sie haben sehr unschuldig ausgesehen. Fast durchgehend.",
        "Ein Teil des Gartens ist aufgeräumt. Ich werde diesen Teil in Erinnerung behalten.",
      ],
      messy: [
        "Es liegt alles noch da, wo ich es zuerst gesehen habe. Das nenne ich immerhin beständig.",
        "Ich bin nirgends gestolpert. Ich habe allerdings auch sehr aufgepasst.",
        "Sie haben die Haltung bewahrt. Die Gegenstände haben sich angeschlossen und liegen.",
      ],
    },
  },

  /* Anträge in der Laube. name = Titel mit {n} aus EASING in balance.ts, effect = was dann gilt, {n} ist der neue Grenzwert.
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
      symmetry: { name: "Künstlerische Freiheit im Spiegelbild", effect: "{n} Abweichungen zwischen links und rechts zulässig",
        granted: "Genehmigt. Auch mein Gesicht ist links etwas strenger als rechts. Bisher hat das niemand beanstandet." },
      greeting: { name: "Stilles Vorbeigehen, einmalig", effect: "Tage, an denen der Gruß ausbleiben darf: {n}",
        granted: "Genehmigt. An diesem Tag grüße ich für uns beide. Ich kenne Ihren Text ja inzwischen." },
      afterHours: { name: "Überstunden für das Werkzeug", effect: "{n} Handgriffe nach Feierabend zulässig",
        granted: "Genehmigt. Die Überstunden sind der Gießkanne in Freizeit auszugleichen. Bitte lassen Sie sie ausschlafen." },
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

  /* Einspruch gegen eine Abmahnung. citations: Schlüssel sind Listen und Positionen aus conversations.ts, dahinter erst der richtige Wortlaut, dann ein falscher.
     Neue Aushänge und Gespräche brauchen keinen Eintrag, sie stehen dann nur nicht zur Wahl.
     upheld und dismissed bitte nur AM ENDE ergänzen: Das Spiel merkt sich die Position der bereits gehörten. */
  appeal: {
    form: `<p>Gegen eine Abmahnung ist <b>ein</b> Einspruch zulässig. Er muss sich auf eine Bestimmung berufen, die in dieser Woche am Brett hing oder am Zaun gefallen ist. Im Verein hat beides Paragrafenrang.</p><p><b>Nur eine</b> dieser Bestimmungen ist richtig wiedergegeben. Mit ihr wird aus der Abmahnung eine Duldung.</p>`,
    verdict: { title: "Duldungsbescheid nach Einspruch", text: "Die Abmahnung wird zurückgenommen. Beanstandet bleibt alles, was beanstandet wurde, es wird aber ab sofort geduldet. Frau Kowalke hat den Durchschlag der Abmahnung eigenhändig gelocht und anschließend nicht abgeheftet. So etwas hat es noch nicht gegeben." },
    upheld: [
      "Das ist … wörtlich. Sie lesen meine Aushänge. Ich dachte, das tut nur der Wind. Dem Einspruch wird stattgegeben.",
      "Ich habe nachgeschlagen. Sie haben recht. Ich habe noch einmal nachgeschlagen. Es blieb dabei. Stattgegeben.",
      "Mit der Sache hat das nichts zu tun. Aber es stimmt. Vor die Wahl gestellt, nimmt die Verwaltung das, was stimmt.",
      "Sie zitieren mich gegen mich. Das hat zuletzt mein Mann getan. Er kam damit auch durch.",
    ],
    dismissed: [
      "Ich danke Ihnen sehr für Ihren Einspruch. Er war sauber gefaltet und höflich vorgetragen. Er war nur leider falsch.",
      "Ihr Einspruch hat mir gefallen. Ich hätte ihm gern stattgegeben. Dafür müsste ich allerdings die Wirklichkeit ändern, und das Formular ist vergriffen.",
      "Mit vorzüglicher Hochachtung: nein. Die Hochachtung ist ernst gemeint. Das Nein leider auch.",
      "So steht es nirgends. Es klingt aber gut. Ich lege es zu den Vorschlägen. Die Abmahnung bleibt solange hängen.",
    ],
    certificate: [ // Zitate auf dem Bescheid als Bild
      "Es lag ein Verstoß vor. Dann lag ein Einspruch darauf. Er war schwerer.",
      "Ich wurde wörtlich zitiert. Dagegen ist im Verein nichts vorgesehen.",
    ],
    citations: {
      "notices.middle.0": ["Das Gießgeräusch muss als solches erkennbar bleiben.", "Das Gießgeräusch darf nicht als solches erkennbar sein."],
      "notices.middle.1": ["Zulässig ist ein halber Gartenzwerg je Parzelle.", "Zulässig sind anderthalb Gartenzwerge je Parzelle."],
      "notices.middle.2": ["Auswärtige Bienen melden sich bis 10 Uhr am Vereinsheim.", "Auswärtige Bienen melden sich bis 12 Uhr am Vereinsheim."],
      "notices.middle.3": ["„Moin“ ist nur vormittags und nur einfach zu verwenden.", "„Moin“ ist ganztägig, aber nur doppelt zu verwenden."],
      "notices.middle.4": ["Kürbisse über 5 kg sind ausnahmslos untersagt.", "Kürbisse über 15 kg sind ausnahmslos untersagt."],
      "notices.middle.5": ["Schubkarren stehen nachts mit dem Rad nach Norden.", "Schubkarren stehen nachts mit dem Rad nach Süden."],
      "notices.middle.6": ["Vermisst wird der zwölfte Regenwurm.", "Vermisst wird der zwanzigste Regenwurm."],
      "notices.middle.7": ["Gespräche mit Pflanzen sind erlaubt, solange die Pflanze kaum antwortet.", "Gespräche mit Pflanzen sind erlaubt, sobald die Pflanze antwortet."],
      "notices.middle.8": ["Der Schattenwurf von Wolken ist beim Vorstand anzuzeigen.", "Der Schattenwurf von Wolken ist nicht anzeigepflichtig."],
      "notices.middle.9": ["Wegen des Rechens wurde die Wand ermahnt.", "Wegen des Rechens wurde der Rechen ermahnt."],
      "notices.middle.10": ["Bratwurstgeruch darf über die Grenze, wenn die Bratwurst folgt.", "Bratwurstgeruch darf über die Grenze, wenn die Bratwurst bleibt."],
      "notices.middle.11": ["Der Bescheid an die Maulwürfe wurde in Hügel 3 eingeworfen.", "Der Bescheid an die Maulwürfe wurde in Hügel 7 eingeworfen."],
      "notices.middle.12": ["Gefunden wurde ein linker Gummistiefel.", "Gefunden wurde ein rechter Gummistiefel."],
      "notices.middle.13": ["Die Jury für den Komposthaufen besteht aus einer Person.", "Die Jury für den Komposthaufen besteht aus drei Personen."],
      "notices.middle.14": ["Sonnenblumen wenden sich der Sonne zu, nicht dem Vorstand.", "Sonnenblumen wenden sich dem Vorstand zu, nicht der Sonne."],
      "notices.middle.15": ["Leises Lachen ist gestattet, Kichern bedarf der Schriftform.", "Kichern ist gestattet, leises Lachen bedarf der Schriftform."],
      "notices.middle.16": ["Die Vogelscheuche hat die Mitgliedschaft angenommen.", "Die Vogelscheuche hat die Mitgliedschaft abgelehnt."],
      "notices.middle.17": ["Pfützen gelten ab 40 cm als Gewässer.", "Pfützen gelten ab 80 cm als Gewässer."],
      "notices.middle.18": ["Die Vereinsuhr geht mit Absicht drei Minuten vor.", "Die Vereinsuhr geht mit Absicht drei Minuten nach."],
      "notices.middle.19": ["Im Aushang vom Vortag fehlte ein Punkt.", "Im Aushang vom Vortag fehlte ein Komma."],
      "notices.middle.20": ["Hohe Vögel in der Hecke werden gebeten, sich zu setzen.", "Hohe Vögel in der Hecke werden gebeten, sich zu bücken."],
      "notices.middle.21": ["Gesucht wird noch der Schlüssel zum Haken.", "Gesucht wird noch der Haken zum Schlüssel."],
      "notices.middle.22": ["Gießwasser ist nach Gebrauch nicht zurückzugeben.", "Gießwasser ist nach Gebrauch zurückzugeben."],
      "notices.middle.23": ["Das Tor quietscht beim Öffnen höher als beim Schließen.", "Das Tor quietscht beim Schließen höher als beim Öffnen."],
      "notices.middle.24": ["Der Überflug von Schmetterlingen ist genehmigt.", "Der Überflug von Schmetterlingen ist zu beantragen."],
      "notices.middle.25": ["Pflanzen müssen ihr Namensschild nicht tragen, wenn sie nicht möchten.", "Pflanzen müssen ihr Namensschild tragen, auch wenn sie nicht möchten."],
      "notices.middle.26": ["Der ungeklärte Kaffeeduft trat am Donnerstagmorgen auf.", "Der ungeklärte Kaffeeduft trat am Montagmorgen auf."],
      "notices.middle.27": ["Für Nacktschnecken gilt keine Bekleidungsvorschrift mehr.", "Für Nacktschnecken gilt ab sofort eine Bekleidungsvorschrift."],
      "notices.middle.28": ["Im Protokoll wurde „einstimmig“ durch „ich“ ersetzt.", "Im Protokoll wurde „ich“ durch „einstimmig“ ersetzt."],
      "notices.middle.29": ["Zucchini vor fremden Lauben gelten ab dem dritten Stück als Umzug.", "Zucchini vor fremden Lauben gelten ab dem fünften Stück als Umzug."],
      "notices.middle.30": ["In der Hängematte muss man wirken, als stünde man gleich auf.", "In der Hängematte muss man wirken, als schliefe man fest."],
      "notices.middle.31": ["Die Außenbeleuchtung ist bei Vollmond zu löschen.", "Die Außenbeleuchtung ist bei Neumond zu löschen."],
      "notices.middle.32": ["Pfeifen ist bis einschließlich G-Dur gestattet.", "Pfeifen ist bis einschließlich a-Moll gestattet."],
      "notices.middle.33": ["Der Efeu am Vereinsheim hat Fenster 2 erreicht.", "Der Efeu am Vereinsheim hat Fenster 4 erreicht."],
      "notices.middle.34": ["Die Fahne hängt auf halber Höhe, weil das Seil klemmt.", "Die Fahne hängt auf halber Höhe, weil getrauert wird."],
      "notices.middle.35": ["Für ein einzelnes gefallenes Blatt werden Zeugen gesucht.", "Für ein einzelnes gefallenes Blatt wird der Besitzer gesucht."],
      "notices.middle.36": ["Ein Hauptgarten konnte nicht nachgewiesen werden.", "Ein Vorgarten konnte nicht nachgewiesen werden."],
      "notices.middle.37": ["Das Stehen einer Libelle in der Luft ist kein Parken.", "Das Stehen einer Libelle in der Luft gilt als Parken."],
      "notices.middle.38": ["Wer den Marmorkuchen gefunden hat, darf ihn behalten.", "Wer den Marmorkuchen gefunden hat, muss ihn abgeben."],
      "notices.middle.39": ["Ein Aushang diente nur der Übung.", "Ein Aushang diente nur der Dekoration."],
      "notices.middle.40": ["Fernweh ist an der Pforte abzugeben.", "Heimweh ist an der Pforte abzugeben."],
      "notices.middle.41": ["Vollkommen still war es am Mittwoch um 14:10 Uhr.", "Vollkommen still war es am Mittwoch um 16:10 Uhr."],
      "notices.last.0": ["Zur Begehung wird um festes Schuhwerk gebeten.", "Zur Begehung wird um Hausschuhe gebeten."],
      "notices.last.1": ["Vor der Begehung wurde das Klemmbrett geölt.", "Vor der Begehung wurde das Klemmbrett gefegt."],
      "notices.last.2": ["Zuschauer sind nicht zugelassen, ausgenommen der Igel.", "Zuschauer sind zugelassen, ausgenommen der Igel."],
      "notices.last.3": ["Mitzubringen ist zur Begehung nur eine Parzelle.", "Mitzubringen ist zur Begehung nur ein Klemmbrett."],
      "notices.last.4": ["Das Wetter wurde schriftlich über die Begehung informiert.", "Das Wetter wurde mündlich über die Begehung informiert."],
      "notices.last.5": ["Von Blumen ist abzusehen, außer sie wachsen dort.", "Von Blumen ist abzusehen, auch wenn sie dort wachsen."],
      "notices.last.6": ["Bleistift und Radiergummi sind Zeichen guten Willens.", "Bleistift und Radiergummi sind Beweismittel."],
      "notices.last.7": ["Die Begehung ist keine Drohung, sondern eine Verabredung.", "Die Begehung ist keine Verabredung, sondern eine Drohung."],
      "talks.middle.2": ["Nach der Satzung von 1974 sind Beete mit Freude zu bestellen.", "Nach der Satzung von 1974 sind Beete mit Vorsicht zu bestellen."],
      "talks.middle.4": ["Frau Kowalkes Marmorkuchen hat zwölf Stücke.", "Frau Kowalkes Marmorkuchen hat acht Stücke."],
      "talks.middle.5": ["Genehmigt waren vier Millimeter Regen.", "Genehmigt waren sechs Millimeter Regen."],
      "talks.middle.16": ["Bei der Wahl der Vorsitzenden gab es eine Gegenstimme.", "Bei der Wahl der Vorsitzenden gab es drei Gegenstimmen."],
      "talks.middle.20": ["Der Igel ist bereits der vierte Herr Lehmann.", "Der Igel ist bereits der zweite Herr Lehmann."],
      "talks.middle.21": ["Ein Schuppen von 1987 wurde nachträglich genehmigt.", "Ein Schuppen von 1987 wurde nachträglich abgerissen."],
      "talks.middle.22": ["Die Vorsitzende hat dienstags um 16 Uhr nie Termine.", "Die Vorsitzende hat freitags um 16 Uhr nie Termine."],
      "talks.middle.24": ["Das Du im Verein wurde 1981 beantragt.", "Das Du im Verein wurde 1981 beschlossen."],
      "talks.middle.25": ["Der Regenbogen erschien mit sechs Farben.", "Der Regenbogen erschien mit fünf Farben."],
      "talks.middle.27": ["Der Bleistift der Vorsitzenden wiegt noch vier Gramm.", "Der Bleistift der Vorsitzenden wiegt noch neun Gramm."],
      "talks.middle.30": ["Der Wasserhahn am Weg tropft neunzehnmal in der Minute.", "Der Wasserhahn am Weg tropft neunzigmal in der Minute."],
      "talks.middle.36": ["Nach elf Minuten ohne Notizen wurde etwas notiert.", "Nach elf Stunden ohne Notizen wurde etwas notiert."],
      "talks.middle.40": ["Das Wort „gemütlich“ kommt in der Satzung nicht vor.", "Das Wort „Gemüse“ kommt in der Satzung nicht vor."],
      "talks.middle.41": ["Auf der Wiese stehen neunhundertzwölf Gänseblümchen.", "Auf der Wiese stehen neunhundertzwanzig Gänseblümchen."],
      "talks.last.2": ["Die Strecke der Begehung misst vierhundert Schritte.", "Die Strecke der Begehung misst vierzig Schritte."],
      "talks.last.4": ["Für die Begehung liegen drei strenge Sätze bereit.", "Für die Begehung liegen zehn strenge Sätze bereit."],
      "talks.last.5": ["Der Schirm der Vorsitzenden reicht für anderthalb Personen.", "Der Schirm der Vorsitzenden reicht für drei Personen."],
    },
  },

  alreadyTalked: ["Unser heutiges Gespräch ist bereits protokolliert.", "Für heute ist das Nötige gesagt. Morgen gibt es wieder etwas.", "Ich habe heute schon mehr geredet als im gesamten März.",
    "Heute nicht mehr. Ich muss das Gesagte erst abheften.",
    "Ein Gespräch am Tag. Sonst gewöhnt man sich daran.",
    "Wir hatten heute schon. Es war nett. Mehr wäre Übermut."],

  // Ab hier: Listen sind Fassungen, noch nicht Gehörtes kommt zuerst. Neue bitte am Ende anfügen, der Aktenordner merkt sich die Position
  gift: {
    radish: [
      "Radieschen. Klein, rund, regelkonform. Ich nehme sie … zu den Akten.",
      "Ein Radieschen. Es hat die Farbe eines Verweises und den Charakter eines Lobes. Danke.",
      "Rund, rot, scharf. Zwei dieser Eigenschaften stehen auch in meinem Zeugnis von 1974.",
      "Ein Radieschen. Ich beiße erst hinein, wenn Sie fort sind. Es knackt so persönlich."],
    lettuce: [
      "Ein Salat. Der Kopf sitzt gerade. Das sieht man selten. Bei Salaten und bei Mitgliedern.",
      "Ein Salat. Ich zähle die Blätter später. Zu Hause. Bei Musik.",
      "Ein Salatkopf. Er sieht aus, als hätte er zugehört. Das kann man nicht von jedem Kopf behaupten.",
      "Salat. Das reicht für zwei Teller. Ich erwähne nur die Menge."],
    tomato: [
      "Tomaten. Aus eigenem Anbau. Ich muss kurz etwas am Auge prüfen. Pollen. Es ist nichts.",
      "Eine Tomate. Sie ist noch warm von der Sonne. Ich halte sie nur kurz. Zu Prüfzwecken.",
      "Eine Tomate. Die sind ja fast zu schade zum Abheften.",
      "So rot. Und mir hat niemand etwas gesagt. … Ich meine die Tomate. Sie hätte sich anmelden können."],
  },
  giftLimit: [
    "Mehr als zwei Zuwendungen am Tag müsste ich dem Kassenwart melden. Und der Kassenwart bin auch ich.",
    "Zwei am Tag. Die dritte Zuwendung wäre bereits eine Beziehung. Dafür fehlt das Formular.",
    "Für heute bin ich ausreichend beschenkt. Ich weiß gar nicht, wohin mit dem Gesicht."],

  noise: ["RUHE! Es ist Mittag!", "Das habe ich gehört. Und notiert.", "§ 7! PARAGRAF SIEBEN!", "Ich schlafe! Seit Jahren nicht mehr, aber es geht ums Prinzip!",
    "Notiert. Mit Uhrzeit. Und Ausrufezeichen.",
    "Das war kein Specht!",
    "Der Liegestuhl hat gezittert!",
    "MIT-TAGS-RU-HE! Vier Silben!"],

  fence: ["Ein Zaun, 90 cm, Fichte, senkrecht. Man spürt, dass hier jemand nachgemessen hat.",
         "Jede Latte trägt auf der Rückseite eine Nummer. Es fehlt keine.",
         "Weiter unten ist eine Latte locker. In dieser Kolonie grenzt das an Anarchie.",
    "Zwischen den Latten passt genau ein Bleistift hindurch. Es steckt einer darin.",
    "Der Zaun wurde vor Kurzem abgestaubt.",
    "Auf Augenhöhe ist das Holz ein wenig blanker als sonst. Auf 1,58 m."],
  gapAwake: [
    `<p>Eine lose Latte. Dahinter schimmert etwas Großes, Orangefarbenes unter einer Plane.</p><p>Frau Kowalke steht auf einmal davor. Man hat sie nicht kommen hören.</p><p>„Da gibt es nichts zu sehen. <b>In der Mittagsruhe übrigens auch nicht</b>, da halte ich nämlich die Augen geschlossen.“</p>`,
    "<p>Sie bücken sich nach der losen Latte. Etwas Orangefarbenes ist zu sehen, dann etwas Geblümtes. Das Geblümte ist eine Schürze.</p><p>„Hier wird gerade nicht hineingesehen“, sagt Frau Kowalke. „<b>Zwischen 13 und 15 Uhr könnte ich das allerdings nicht verhindern.</b> Da ruhe ich.“</p>",
    "<p>Die Latte lässt sich genau zwei Finger breit bewegen. Dahinter: eine Plane, eine Rundung, ein Räuspern.</p><p>„Das ist Vereinsgeheimnis“, sagt Frau Kowalke. „Es wird rund um die Uhr bewacht. <b>Außer in der Mittagsruhe.</b> Das hätte ich jetzt nicht sagen sollen.“</p>"],
  gapQuiet: [
    `<p>Frau Kowalke ruht. Sie schieben die lose Latte beiseite und sehen genau hin.</p><p>Unter der Plane liegt <b>ein Kürbis von der Größe eines Kleinwagens</b>. Zulässig wären 5 kg. Er trägt eine selbst gestrickte Mütze und ein Schildchen: „Günther“.</p><p>Darüber ließe sich mit ihr reden. So oder so.</p>`,
    "<p>Aus dem Liegestuhl kommt gleichmäßiges Atmen. Sie schieben die lose Latte zur Seite, die Plane hängt ein wenig schief.</p><p>Darunter ruht, ebenfalls gleichmäßig, <b>ein Kürbis, groß wie ein Kleinwagen</b>. Erlaubt sind 5 kg. Seine Mütze ist handgestrickt, auf dem Schildchen steht „Günther“.</p><p>Darauf könnte man Frau Kowalke ansprechen. Freundlich oder anders.</p>"],
  gapKnown: [
    "Günther ist seit gestern gewachsen. Die Mütze sitzt jetzt knapp.",
    "Günther liegt da wie gestern, nur mehr.",
    "Jemand hat Günthers Schildchen poliert. Er tut, als wäre nichts."],

  pumpkinQuestion: [
    "Sie haben WAS gesehen? … Das ist kein Kürbis. Das ist ein … Sichtschutz. Ein runder.",
    "Durch die Latte. Aha. … Dann haben Sie einen Ball gesehen. Einen sehr ruhigen Ball. Mit Stiel.",
    "Ein Kürbis? Hier? Davon müsste ich ja wissen. … Ich weiß davon. Sprechen Sie bitte leiser."],
  pumpkinFriend: [
    "Er heißt Günther. Ich wollte ihn nach vier Kilo ernten, vorschriftsmäßig. Dann hat er so … geschaut. Sie sind der erste Mensch, dem ich das sage. Wenn Sie möchten, dürfen Sie ihm dienstags etwas vorlesen.",
    "Niemand? Auch nicht der Bezirksverband? … Er heißt Günther. Bei vier Kilo sollte er in den Topf. Ich hatte den Deckel schon in der Hand. Dienstags lese ich ihm vor. Sie dürften das auch. Er mag Stimmen.",
    "Das haben Sie schön gesagt. Ich habe es nur nicht notiert, weil es niemand lesen darf. Er heißt Günther. Bei vier Kilo hätte ich ihn ernten müssen. Da habe ich die Waage verlegt. Wenn Sie ihm dienstags vorlesen möchten: Er hat Zeit."],
  pumpkinLeverage: [
    "Ich verstehe. So eine 17 sind Sie also. … Ich werde bei der Begehung an der passenden Stelle husten und umblättern. Einmal. Und kein Wort zu Günther, er ist empfindlich.",
    "Sie zitieren mir meinen eigenen Paragrafen. Sauber zitiert, leider. … Gut. Bei der Begehung werde ich an einer Stelle Husten bekommen. An einer. Danach ist umgeblättert. Und Günther haben Sie nie gesehen.",
    "Ach so. Ich hatte den Tee schon aufgesetzt. Ich trinke ihn dann allein. … Bei der Begehung werde ich husten und eine Seite überschlagen. Genau eine. Und Günther erfährt nicht, dass er ein Preis war."],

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
     Welche Entscheidung passt, steht unter FINDS in balance.ts. found soll einen Hinweis darauf geben. */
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
    general: ["Weitermachen.", "Ich schaue nur. Dienstlich.", "Ihr Hut sitzt schief. Zulässig, aber schief.", "Mhm.", "Das Beet ist rechtwinklig. Im Großen und Ganzen.", "Ich bin gar nicht da.",
      "Ich zähle nur die Wolken. Ihre auch.",
      "Sie dürfen auch einmal gerade stehen.",
      "Da war ein Schmetterling. Er hatte es eilig.",
      "Bleistift gespitzt. Nur zur Information.",
      "Ich harke hier nur den Weg. Zum dritten Mal.",
      "Tun Sie so, als wäre ich ein Strauch.",
      "Das habe ich gesehen. Es war nichts. Ich habe es gesehen.",
      "Interessant. Mehr sage ich dazu nicht."],
    hedge: ["{h} m. Ich sage nichts. Ich schreibe nur.", "Die Hecke hat jetzt eine Meinung.", "Über der Schnur beginnt die Willkür.",
      "{h} m. Die Schnur weint.",
      "Ich sehe von Ihnen nur noch den Hut.",
      "{h} m. Das ist kein Wuchs, das ist Ehrgeiz.",
      "Die Hecke hat mich eben überragt. Vorsätzlich."],
    beforeQuiet: ["Gleich ist Mittagsruhe. Ich erwähne es nur.",
      "Ich klappe jetzt langsam den Liegestuhl auf.",
      "Noch ein paar Minuten Lärm. Nutzen Sie sie weise.",
      "Die Hacke möchte sich gleich hinlegen. Ich auch."],
    nice: ["Schön machen Sie … also, vorschriftsmäßig.", "Falls Sie Durst haben: Ich habe zu viel Tee gekocht. Mit Absicht.",
      "Ich hätte noch ein Stück Kuchen. Rein rechnerisch.",
      "Sie sind heute vier Minuten früher da als sonst. Schön.",
      "Lassen Sie sich nicht stören. Ich stehe hier gern.",
      "Heute sieht der Garten aus wie Sie. Das war ein Lob.",
      "Wenn Sie summen, summe ich nicht mit. Nur innerlich."],
  },

  hedgeMin: [
    "Tiefer geht es nicht. Unter 80 cm ist es keine Hecke mehr, sondern eine Andeutung.",
    "80 cm. Darunter beginnt der Rasen. Rechtlich gesehen."],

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
      text: [
        "Der Vorstand stellt fest, dass es nichts festzustellen gibt. Die Parzelle 17 wird als Musterparzelle geführt. Frau Kowalke hat beim Unterschreiben kurz gelächelt. Zeugen sind nicht bekannt.",
        "Es liegt nichts vor. Der Vorstand hat das Nichts geprüft, für echt befunden und in dreifacher Ausfertigung abgelegt. Eine davon hängt jetzt in Frau Kowalkes Küche.",
        "Die Parzelle 17 entspricht der Ordnung. Die Ordnung war davon überrascht. Frau Kowalke hat ihr gut zugeredet, danach ging es.",
        "Keine Beanstandungen. Die Vorsitzende hat den Rotstift ungeöffnet wieder mitgenommen. Unterwegs hat sie ihn verschenkt."] },
    pumpkinGodparent: { stamp: "Vorbildlich", title: "Belobigung mit Kürbispatenschaft", mood: "mild",
      text: [
        "Keine Beanstandungen. Darüber hinaus wird Ihnen, außerhalb des Protokolls, die Patenschaft für einen gewissen Günther übertragen. Vorlesezeit ist dienstags, 16 Uhr. Es gibt Marmorkuchen.",
        "Keine Beanstandungen. Zusätzlich erhalten Sie eine Patenschaft, die es nicht gibt, für einen Kürbis, den es nicht gibt. Er heißt Günther und freut sich auf Dienstag, 16 Uhr.",
        "Der Garten ist in Ordnung. Hinter dem Zaun wurde das mit Erleichterung aufgenommen. Die Patenurkunde ist gestrickt und passt auf jeden mittelgroßen Kopf.",
        "Nichts zu beanstanden. Der Vorstand überträgt Ihnen die Patenschaft für Günther. Die Pflichten: vorlesen, schweigen, gelegentlich die Mütze richten."] },
    tolerated: { stamp: "Geduldet", title: "Duldungsbescheid", mood: "mild",
      text: [
        "Es liegt ein Verstoß vor. Die Vorsitzende hatte an der betreffenden Stelle etwas im Auge. Links. Sie bittet darum, das nicht als Zuneigung zu werten, es sei aber auch nicht verboten.",
        "Es liegt ein Verstoß vor. Er wurde zur Kenntnis genommen und dann, nach kurzer Überlegung, wieder zurückgegeben. Frau Kowalke möchte dazu nicht befragt werden.",
        "Es liegt ein Verstoß vor. An der betreffenden Zeile war der Bleistift stumpf. Der Vorstand hat drei Spitzer. Es war keiner auffindbar.",
        "Es liegt ein Verstoß vor. Die Vorsitzende hat genau in diesem Moment einen Vogel bestimmt. Es war eine Amsel. Es ist hier immer eine Amsel."] },
    standoff: { stamp: "Geduldet", title: "Duldungsbescheid gemäß Kürbis", mood: "caught",
      text: [
        "Die Beanstandungen wurden aus Gründen, die 312 kg wiegen, nicht weiter verfolgt. Beide Seiten vereinbaren Stillschweigen. Der Kürbis war bei den Verhandlungen anwesend.",
        "Die Prüfung wurde aus Gründen beendet, die eine Mütze tragen. Frau Kowalke hat gehustet, umgeblättert und noch einmal gehustet. Das zweite Mal war echt.",
        "Von einer Abmahnung wird abgesehen. Von Weiterem wird ebenfalls abgesehen, insbesondere vom Blick hinter den Zaun. Dieser Bescheid vernichtet sich nicht selbst. Bitte helfen Sie ihm.",
        "Beide Seiten haben etwas gesehen. Beide Seiten haben nichts gesehen. Der Vorstand nennt das Gleichgewicht. Es wiegt 312 kg und ist orange."] },
    warning: { stamp: "Abmahnung", title: "Abmahnung", mood: "outraged",
      text: [
        "Ihnen wird hiermit die erste Abmahnung erteilt. Sie ist gut sichtbar in der Laube aufzuhängen, gerade, auf Augenhöhe der Vorsitzenden (1,58 m). Eine Wiederholung der Woche wird dringend nahegelegt.",
        "Ihnen wird hiermit eine Abmahnung erteilt. Das Papier hat Wasserzeichen und Rand, denn auch schlechte Nachrichten haben ein Recht auf Rand. Eine neue Woche wird angeraten. Frau Kowalke hat sie schon angelegt.",
        "Hiermit ergeht eine Abmahnung. Frau Kowalke hat sie dreimal abgeschrieben, bis die Handschrift streng genug aussah. Sie ist gerade aufzuhängen. Die Laube ist es nicht, aber das ist ein anderer Vorgang.",
        "Die Parzelle 17 wird abgemahnt. Der Vorstand bedauert das und hat sein Bedauern beigelegt. Es ist kariert. Sie dürfen es in der nächsten Woche gern noch einmal versuchen."] },
  } satisfies Record<Outcome, { stamp: string; title: string; mood: Mood; text: string[] }>,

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
