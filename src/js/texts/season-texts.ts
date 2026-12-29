/* Alle längeren Texte der Saison: Bescheide, Wochenwechsel, Szenen, Dekoration.
   when = Bedingung aus Stichworten, mit Leerzeichen getrennt; ! verneint. Alle müssen zutreffen. Mögliche Stichworte:
   warm, cold                              Beziehung am Abend der Szene
   unknown, discovered, friend, leverage   Stand der Kürbisgeschichte
   donated, tableSaved                     Tischfonds
   pumpkinSaved                            Günthers Dose ist voll (ab Woche 5)
   warned                                  mindestens eine Abmahnung
   pot, gnome, hedgehogHouse, bench …      diese Dekoration steht im Garten
   und jedes remember einer früheren Antwort */
import type { EndingText, FirstEnding, MondayKind, Page, Scene, Talk } from "../types.ts";

export const SEASON_TEXTS = {
  start: `<p>Sehr geehrtes Neumitglied,</p>
<p>hiermit wird Ihnen die Parzelle 17 für <b>eine Saison von acht Wochen</b> übergeben. Was Sie anlegen, bleibt stehen. Die Hecke auch. Der Eindruck ebenfalls.</p>
<p>Jede Woche endet am <b>Abend von Tag 7</b> mit einer Begehung durch die Vorsitzende, Frau Kowalke. Geprüft wird:</p>
<ol><li>Die Hecke ist höchstens <b>1,25 m</b> hoch.</li><li>Mindestens <b>16 der 48 Felder</b> sind bestellt. Bestellt ist, was <b>in der laufenden Woche gesät</b> wurde.</li><li>Die Mittagsruhe (<b>13 bis 15 Uhr</b>) wurde höchstens einmal gestört.</li></ol>
<p>Nach der <b>dritten Abmahnung</b> ist die Parzelle weg. In Woche 1 gilt kein Nachtrag. Der Vorstand nennt das Schonfrist. Die Hecke kennt den Begriff nicht.</p>`,

  newAmendment: "neu",
  expired: "Ausgelaufen ist der Nachtrag „{name}“. Er wurde mit einer Schweigeminute verabschiedet. Sie dauerte vierzig Sekunden.",
  transition: {
    weeds: "Zum Wochenwechsel sind {n} leere Felder verwildert. Das Unkraut beruft sich auf Gewohnheitsrecht.",
    gnome: "Rund um den halben Zwerg ist alles frei geblieben. Er hat die ganze Zeit hingesehen.",
    carriedOver: "Pflanzen aus der Vorwoche im Beet (mit Fähnchen): {n}. Ernten dürfen Sie sie, als „bestellt“ zählen sie nicht mehr.",
    subsidy: "Ihre Kasse wurde auf {n} € aufgefüllt. Das ist die Saatgutbeihilfe, kein Mitleid. Mitleid wird gesondert beantragt.",
    decor: "<b>Neu: Dekoration</b> (Taste 5). Blumentöpfe sind ab sofort zulässig, auf freier Erde und auf dem Rasen. Frau Kowalke sieht so etwas. Frau Kowalke sieht alles.",
    donationBox: "In der Laube steht jetzt eine <b>Spendendose</b>. Aufschrift: „Vereinsheim, Verschiedenes“. Der Verein hat sie aufgestellt. Der Verein trägt Brille und Dutt.",
    practice: "<b>Übung macht sich bemerkbar:</b> Ab sofort haben Sie jeden Tag {energy} Energie und {compost} Portionen Kompost. Der Vorstand führt das auf sich zurück.",
  },
  weekChange: {
    2: "Die Schonfrist ist abgelaufen. Der Vorstand hat gestern Abend noch getagt. Er war vollzählig, saß im Liegestuhl und hat einen Nachtrag beschlossen.",
    3: "Der Vorstand hat erneut getagt und Gefallen daran gefunden. Es liegen nun zwei Nachträge vor. Sie wurden einander vorgestellt.",
    4: "Mit dem dritten Nachtrag ist die Tafel voll. Mehr als drei auf einmal passen nicht darauf. Der Vorstand hat eine größere Tafel beantragt und den Antrag abgelehnt. Er war erleichtert.",
    5: "Halbzeit. Der Vorstand hat sich zu diesem Anlass ein zweites Kissen auf den Liegestuhl gelegt. Ein alter Nachtrag geht, ein neuer kommt. Drei bleiben es.",
    6: "Im Schaukasten hängt seit heute ein Lageplan aller Parzellen. Die 17 ist darauf grün ausgemalt. Als einzige. Der Vorstand spricht von einem Druckfehler. Man sieht Buntstift.",
    7: "Noch zwei Wochen bis zur Großen Begehung. Frau Kowalke hat den Weg gefegt, das Tor geölt und dem Tor danach erklärt, warum es jetzt anders klingt.",
    8: "Die letzte Woche. Am Sonntag um 18 Uhr ist <b>Große Begehung</b>. Geprüft wird wie immer, nur größer. Der Vorstand hat schlecht geschlafen und das ordnungsgemäß vermerkt.",
  },

  /* Bescheide der Saison: der Reihe nach, wenn dasselbe Ergebnis mehrmals vorkommt */
  verdicts: {
    exemplary: [
      "Der Vorstand stellt fest, dass es nichts festzustellen gibt. Das Protokoll dieser Begehung ist das kürzeste seit Bestehen des Vereins. Es wird gerahmt.",
      "Erneut keine Beanstandung. Frau Kowalke hat das Klemmbrett zweimal umgedreht, um sicherzugehen. Auf der Rückseite stand auch nichts.",
      "Wieder nichts. Die Vorsitzende hat den Vorgang unter „Gewohnheit“ abgelegt. Diese Mappe gab es bisher nur für den Igel.",
      "Keine Beanstandung. Frau Kowalke hat auf dem Heimweg gesummt. Es war Paragraf 3, der Refrain.",
      "Keine Beanstandung. Der Bleistift kam ungespitzt zurück. Er wirkte erholt.",
      "Keine Beanstandung. Die Vorsitzende hat die freie Zeile für „Mängel“ genutzt und eine kleine Blume hineingezeichnet. Maßstab 1 : 1.",
      "Keine Beanstandung. Das Formular wird ab sofort mit weniger Platz für Beanstandungen gedruckt. Es spart Papier und Herzklopfen.",
      "Keine Beanstandung. Es war die letzte Gelegenheit, und Frau Kowalke hat sie verstreichen lassen. Mit Absicht, wie sie betont.",
    ],
    pumpkinGodparent: [
      "Keine Beanstandungen. Außerhalb des Protokolls wird Ihnen ausgerichtet, ein gewisser Günther habe die Begehung aufmerksam verfolgt und sei zufrieden.",
      "Keine Beanstandungen. Günther lässt grüßen. Er lässt außerdem fragen, wie das Buch vom Dienstag ausgeht.",
      "Keine Beanstandungen. Die Vorsitzende stellt fest, dass zwei von drei Anwesenden heute gelächelt haben. Der dritte ist ein Kürbis.",
      "Keine Beanstandungen. Günther hat dafür gestimmt. Er stimmt grundsätzlich nicht dagegen, aber diesmal war es deutlicher.",
      "Keine Beanstandungen. Die Mütze wurde zur Feier des Tages gerade gerückt. Bei ihm. Bei ihr saß sie schon gerade.",
      "Keine Beanstandungen. Am Dienstag wird das Protokoll vorgelesen. Es ist kurz, aber er mag gute Enden.",
      "Keine Beanstandungen. Hinter dem Zaun hat jemand geklatscht. Zweimal, gedämpft. Günther hat keine Hände.",
      "Keine Beanstandungen. Günther hat die Große Begehung mit Fassung getragen. Und mit Mütze.",
    ],
    tolerated: [
      "Es liegt ein Verstoß vor. Die Vorsitzende hatte an der betreffenden Stelle etwas im Auge. Links. Ihr Wohlwollen ist damit fürs Erste verbraucht.",
      "Es liegt ein Verstoß vor. Diesmal war es das rechte Auge. Mehr Augen hat die Vorsitzende nicht, darauf wird hingewiesen.",
      "Es liegt ein Verstoß vor. Die Vorsitzende hat an der betreffenden Stelle ihren Schnürsenkel gebunden. Sie trägt Gummistiefel.",
      "Es liegt ein Verstoß vor. Die Vorsitzende hat ihn gesehen, tief eingeatmet und über das Wetter gesprochen. Es war kein Wetter.",
      "Es liegt ein Verstoß vor. Er wurde unter „optische Täuschung“ abgelegt. Der Ordner ist schmal, aber er existiert.",
    ],
    standoff: [
      "Die Beanstandungen wurden aus Gründen, die 312 kg wiegen, nicht weiter verfolgt. Frau Kowalke hat gehustet und umgeblättert. Einmal, wie vereinbart. <b>Damit sind Sie quitt. Ein zweites Mal hustet sie nicht.</b>",
    ],
    warning: [
      "Ihnen wird hiermit die <b>erste Abmahnung</b> erteilt. Sie ist in der Laube aufzuhängen, gerade, auf Augenhöhe der Vorsitzenden (1,58 m). Zwei weitere, und die Parzelle 17 wird neu vergeben.",
      "Ihnen wird hiermit die <b>zweite Abmahnung</b> erteilt. Bitte hängen Sie sie mit gleichem Abstand neben die erste. Für eine dritte ist an dieser Wand kein Platz. Im Verein auch nicht.",
      "Ihnen wird hiermit die <b>dritte Abmahnung</b> erteilt. Frau Kowalke hat sie zweimal geschrieben, weil die erste Fassung einen Tropfen abbekommen hat. Regen, sagt sie. Es hat nicht geregnet.",
    ],
  },
  warningTitles: ["Erste Abmahnung", "Zweite Abmahnung", "Dritte Abmahnung"],
  leniency: "Ihr Verhältnis zu Frau Kowalke hat darunter messbar gelitten.",

  /* Letzter Satz jedes Bescheids: worauf man sich nächste Woche freuen darf */
  outlook: {
    1: "P. S.: Im Vereinsheim steht ein Tisch, über den nächste Woche zu reden sein wird. Ich bringe es nur zur Kenntnis. Es ist ein sehr gewöhnlicher Tisch.",
    2: "P. S.: Es ist ein Brief vom Bezirksverband gekommen. Ich habe ihn noch nicht geöffnet. Er liegt da und ist ausgesprochen amtlich.",
    3: "P. S.: Fünf Wochen bis zur Großen Begehung. Ich habe nachgerechnet. Er passt nicht durch das Tor.",
    4: "P. S.: Nächste Woche muss ich über § 14 b mit Ihnen reden. Er ist rund. Der Paragraf, meine ich.",
    5: "P. S.: Kommenden Dienstag um sechzehn Uhr habe ich keinen Termin. Ich habe da nie einen. Ich wollte es Ihnen nur endlich einmal erzählen.",
    6: "P. S.: Ich benötige nächste Woche Ihre Augen. Beide. Und ein Klemmbrett, aber das bringe ich mit.",
    7: "P. S.: Der Bezirksverband hat noch einmal geschrieben. Der Umschlag ist auffallend dünn. Dünne Umschläge sind die schlimmsten.",
  },

  unlock: {
    title: "Vergünstigung nach § 21",
    text: "<p>Für eine Begehung ohne Abmahnung steht Ihnen <b>eine</b> Vergünstigung zu. Der nicht gewählte Antrag gilt als zurückgezogen und wird für den Rest der Saison nicht mehr erwähnt.</p>",
    carrot: "Möhren wachsen nach unten und stören dabei niemanden. Der Vorstand wünschte, das gälte für mehr Mitglieder.",
    zucchini: "Zucchini hören nicht auf. Der Verein übernimmt für die Menge keine Haftung.",
    pea: "Erbsen hinterlassen den Boden besser, als sie ihn vorgefunden haben. Frau Kowalke hat das unterstrichen.",
    gnome: "Zulässig ist ein halber Zwerg je Parzelle. Er wird als obere Hälfte geliefert. Die untere steht auf Parzelle 9.",
    hedgehogHouse: "Ein Quartier für Herrn Lehmann. Mit Namensschild, damit die Post ankommt.",
    bench: "Eine Bank für zwei Personen. Der zweite Platz ist nicht begründungspflichtig.",
    squash: "Garantiert unter fünf Kilo. Man muss nur rechtzeitig aufhören können. Der Vorstand kennt jemanden, der es nicht konnte.",
    rainBarrel: "Sammelt Regen und gibt ihn morgens ab. Zu wem der Regen vorher gehörte, wird nicht gefragt.",
    strawberry: "Die Vorsitzende isst keine Erdbeeren. Die Vorsitzende prüft Erdbeeren. Sehr gründlich. Gern mehrmals.",
    lantern: "Eine Laterne, 21 Uhr aus. Sie leuchtet nur auf Ihre Parzelle. Was nebenan dadurch heller wird, ist Zufall.",
    kohlrabi: "Kommt stets zu zweit aus der Erde. Einer von beiden trägt die Verantwortung.",
    birdBath: "Für ortsansässige Vögel. Ankunft und Abflug sind fließend, was hier ausnahmsweise wörtlich gemeint ist.",
    cress: "Gestern gesät, heute reif. Dem Vorstand ist dieses Tempo unheimlich. Er hat trotzdem zugestimmt, es war aber schon fertig.",
    roseArch: "Ein Bogen, der nirgendwohin führt. Genehmigt als „Tor ohne Zaun“. Bitte schreiten Sie, gehen Sie nicht.",
  },

  /* Zuruf beim ersten Aufstellen, Betrachten später */
  decor: {
    pot: { shout: "Ein Blumentopf. Einer. Ich habe drei. Ich sage das ohne Hintergedanken.", look: "Eine Geranie. Sie steht stramm. Man möchte ihr „Rühren“ zurufen." },
    gnome: { shout: "Ein halber Zwerg. Genau die zulässige Menge. Mir wird ganz warm um die Satzung.", look: "Der halbe Zwerg blickt entschlossen. Ab dem Gürtel ist er eine Frage des Vertrauens." },
    hedgehogHouse: { shout: "Für Herrn Lehmann? Mit Namensschild? … Ich habe Pollen im Auge.", look: "Innen fehlen zwei Krümel Marmorkuchen. Herr Lehmann ist tagsüber nicht zu sprechen." },
    bench: { shout: "Eine Bank. Mit zwei Plätzen. Das fällt mir nur auf, weil ich zählen kann.", look: "Sie haben heute schon gesessen. Die Bank braucht jetzt auch einmal Ruhe." },
    rainBarrel: { shout: "Eine Regentonne. Randvoll. Mein Regenmesser fühlt sich übergangen.", look: "Im Wasser spiegelt sich ein Stück Himmel. Er gehört Ihnen, bis jemand gießt." },
    lantern: { shout: "Eine Laterne. Dann sieht man abends ja, ob noch jemand da ist. … Das ist gut zu wissen.", look: "Ein warmes Licht. Drüben am Zaun liegt seit gestern ein Buch bereit. Aufgeschlagen, zu Ihrer Seite hin." },
    birdBath: { shout: "Eine Vogeltränke! Ich verfasse sofort eine Badeordnung. Eine milde.", look: "Eine Amsel hat hier gebadet. Außerhalb der Badezeiten, aber mit sehr viel Freude." },
    roseArch: { shout: "Ein Rosenbogen. Ich bin nicht gerührt. Ich stehe nur zufällig still.", look: "Man geht hindurch und ist danach auf derselben Parzelle. Trotzdem war irgendetwas daran feierlich." },
  },
  benchBreak: "Sie sitzen. Jenseits des Zauns rückt jemand seinen Liegestuhl drei Zentimeter näher.",
  design: {
    none: "Zur Gestaltung: Es ist keine vorhanden. Das ist kein Verstoß. Es ist nur ein bisschen still hier.",
    some: "Zur Gestaltung: Jemand hat hier etwas hingestellt, das niemand verlangt hat. Ich weiß nicht, in welche Spalte das gehört. Ich habe „schön“ geschrieben.",
    many: "Zur Gestaltung: Ich bin heute zweimal vorbeigegangen, obwohl einmal genügt hätte. Das eine Mal war privat.",
    row: "Drei Töpfe in einer Reihe. Der Abstand stimmt. Ich habe zu Hause auch drei. Sie dürften sich verstehen.",
  },
  limit: "Mehr Nähe ist in Woche {week} satzungsgemäß nicht vorgesehen.",

  gift: {
    carrot: [
      "Eine Möhre. Kerzengerade. Ich habe Lineale, die krummer sind.",
      "Eine Möhre. Mit Grün daran. Sie haben ihr den Hut gelassen. Das ist anständig.",
      "Eine Möhre. Sie hat sich wochenlang im Dunkeln Mühe gegeben. Ich kenne das vom Kassenbericht."],
    zucchini: [
      "Eine Zucchini. Danke. Ich lege sie zu den anderen. Es sind immer schon andere da.",
      "Eine Zucchini. Ich habe ihnen inzwischen ein eigenes Fach eingerichtet. Es ist das Wohnzimmer.",
      "Eine Zucchini. Ich nehme sie an. Man muss auch annehmen können, was man schon hat."],
    pea: [
      "Eine Erbse. Sie haben mir eine einzelne Erbse überreicht. Ich werde sie … aufbewahren müssen.",
      "Eine Erbse. Ich lege sie unter die Matratze. Nur um zu wissen, ob ich es merke.",
      "Eine Erbse, handverlesen. Ich habe schon Blumensträuße bekommen, über die weniger nachgedacht wurde."],
    squash: [
      "Vier Komma neun Kilo? … Sie haben rechtzeitig aufgehört. Ich bewundere das. Ich konnte es nicht.",
      "Ein Kürbis in zulässiger Größe. Ich zeige ihn besser nicht jedem. Es gibt hier Empfindlichkeiten.",
      "Ein kleiner Kürbis. Ich nenne ihn nicht beim Namen. Ich habe daraus gelernt."],
    strawberry: [
      "Eine Erdbeere. Ich muss sie prüfen. … Ich müsste eine zweite prüfen, um sicher zu sein.",
      "Eine Erdbeere. Die Prüfung verlief zu schnell. Ich habe das Ergebnis verschluckt.",
      "Eine Erdbeere. Sehen Sie bitte kurz weg. … Danke. Sie war einwandfrei."],
    kohlrabi: [
      "Ein Kohlrabi. Er sieht aus wie ein Satellit. Ich werde ihn mit Respekt behandeln.",
      "Ein Kohlrabi. Er lässt die Arme hängen. Ich stelle ihn auf und rede ihm zu.",
      "Ein Kohlrabi. Ein Gemüse, das sich nie vorgedrängt hat. Das schätze ich sehr."],
    cress: [
      "Kresse. Von gestern. Ich meine das als Kompliment. Alles andere hier ist von 1974.",
      "Kresse. Sie wiegt fast nichts. Ich trage sie trotzdem mit beiden Händen.",
      "Kresse. Sie ist schneller gewachsen als mein Entschluss, sie anzunehmen. Danke."],
  },

  donation: {
    before: "<p>Eine Blechdose mit Schlitz und Vorhängeschloss. Aufschrift: „Vereinsheim, Verschiedenes“. Darunter, kleiner: „Wird gezählt.“</p>",
    table: "<p>Jemand hat die Aufschrift überklebt: <b>„Tischfonds. Ziel: {target} €.“</b> Der Tisch im Vereinsheim soll erhalten bleiben, samt einer gewissen Stelle. Geschliffen wird frühestens nach der Großen Begehung in Woche 8.</p>",
    reached: "<p>Auf der Dose klebt ein neuer Zettel: „Ziel erreicht. Der Tisch bleibt.“ Weitere Spenden gehen an das Vereinsheim. Es braucht dringend Klemmbretter.</p>",
    choose: "<p>Neben der eckigen Dose steht jetzt eine runde. Sie trägt eine kleine gestrickte Mütze. Beide sehen Sie an, soweit Dosen das können.</p>",
    tableBox: "Tischfonds", pumpkinBox: "Günthers Dose",
    pumpkin: "<p>Eine runde Dose mit Mütze. Aufschrift: <b>„Günther. Ziel: {target} €.“</b> Der Betrag muss <b>bis zur Großen Begehung in Woche 8</b> zusammenkommen, sonst gilt § 14 b.</p>",
    pumpkinReached: "<p>Auf der runden Dose klebt ein Zettel: „Danke. G.“ Die Handschrift ist auffallend ordentlich für einen Kürbis.</p>",
    pumpkinGoalThanks: "Günthers Dose ist voll. Hinter dem Zaun wird jemandem etwas sehr Schönes vorgelesen.",
    goalThanks: "Der Tischfonds ist voll. Drüben am Zaun putzt sich jemand sehr lange die Brille.",
    thanks: "{n} € gespendet. Die Dose klappert anerkennend.",
  },

  /* Gespräch am ersten Tag ab Woche 2, je nach letztem Bescheid. Jede Fassung kommt je Saison höchstens einmal. */
  monday: {
    appealed: [ // nach einem erfolgreichen Einspruch
      { says: "Ich habe über Ihren Einspruch noch einmal nachgedacht. Er stimmt immer noch. Ich hatte gehofft, das gibt sich über Nacht.",
        answers: [
          { t: "Ihre Aushänge sind eben gut geschrieben.", a: "Das … hat noch niemand gesagt. Ich schreibe jeden dreimal. Die ersten beiden sind für die Schublade.", p: 8 },
          { t: "Ich lese jeden Morgen am Brett.", a: "Ich weiß. Sie bewegen dabei die Lippen. Bei den schönen Stellen etwas langsamer.", p: 7 },
          { t: "Dann habe ich wohl gewonnen.", a: "Im Verein gewinnt man nicht. Man behält recht. Das ist einsamer.", p: 0 } ] },
    ],
    good: [
      { says: "Ihr Protokoll von gestern war leer. Ich habe abends noch einmal hineingesehen. Es war immer noch leer. Man gewöhnt sich nicht daran.",
        answers: [
          { t: "Soll ich nächstes Mal etwas falsch machen?", a: "Nichts Großes. Vielleicht ein schiefer Salat.", p: 7 },
          { t: "Das freut mich.", a: "Mich nicht. Also doch. Aber es fehlt mir etwas zum Abheften.", p: 6 },
          { t: "Dann können Sie die Begehungen ja lassen.", a: "Und was mache ich dann sonntags um achtzehn Uhr?", p: -2 } ] },
      { says: "Guten Morgen, 17. Ich habe Sie gestern Abend gelobt. Laut. Es war niemand da, aber ich wollte es einmal hören.",
        answers: [
          { t: "Wie klang es?", a: "Ungeübt. Ich arbeite daran.", p: 8 },
          { t: "Sie können es gern wiederholen.", a: "Einmal im Quartal. Es soll ja etwas Besonderes bleiben.", p: 6 },
          { t: "Selbstgespräche also.", a: "Ich nenne es Vorstandssitzung.", p: 1 } ] },
      { says: "Ich habe gestern nach der Begehung noch zehn Minuten am Tor gestanden. Es gab nichts mehr zu tun. Das war … nicht unangenehm.",
        answers: [
          { t: "Sie hätten bleiben können.", a: "Ohne Klemmbrett? Als was denn?", p: 8 },
          { t: "Zehn Minuten Feierabend.", a: "So nennt man das also. Ich hatte es unter „Leerlauf“ eingetragen.", p: 7 },
          { t: "Haben Sie nichts Besseres vor?", a: "Doch. Aber das war zu Hause und sehr leise.", p: -1 } ] },
      { says: "Der Bezirksverband hat angefragt, ob mit der 17 alles stimmt. Es gebe von dort keine Beschwerden mehr. Man sei in Sorge.",
        answers: [
          { t: "Was haben Sie geantwortet?", a: "„Es wächst.“ Ich fand, das deckt alles ab.", p: 8 },
          { t: "Ich kann gern eine liefern.", a: "Bitte erst nach Dienstschluss.", p: 6 },
          { t: "Die sollen sich nicht so haben.", a: "Doch. Dafür sind sie da. Es steht über der Tür.", p: 1 } ] },
      { says: "Ich habe Ihr leeres Protokoll jetzt an die Wand gehängt. Besucher fragen, was es darstellt. Ich habe keine Besucher. Aber falls.",
        answers: [
          { t: "Ich würde es mir ansehen.", a: "Es ist ein weißes Blatt in einem Rahmen. Man braucht etwas Zeit dafür. Ich hätte Tee.", p: 9 },
          { t: "Moderne Kunst.", a: "Verwaltungskunst. Die ist älter und hat Durchschläge.", p: 7 },
          { t: "Das ist doch Verschwendung.", a: "Es ist beidseitig leer. Ich kann es noch wenden.", p: 0 } ] },
      { says: "Heute Nacht habe ich geträumt, ich fände bei Ihnen einen Fehler. Ich bin aufgewacht und war enttäuscht. In beide Richtungen.",
        answers: [
          { t: "Welchen Fehler denn?", a: "Eine schiefe Möhre. Unter der Erde. Im Traum konnte ich hindurchsehen. Ein schöner Traum eigentlich.", p: 7 },
          { t: "Träumen Sie öfter von mir?", a: "Von der Parzelle. Sie standen nur darin. … Und haben gewunken.", p: 8 },
          { t: "Sie arbeiten zu viel.", a: "Im Schlaf gilt es nicht als Arbeitszeit. Leider.", p: 3 } ] },
      { says: "Das Kästchen „ohne Beanstandung“ ist durchgewetzt. Ich habe es bei Ihnen zu oft angekreuzt. Es wird ersetzt. Durch ein größeres.",
        answers: [
          { t: "Das tut mir fast leid.", a: "Es hatte ein erfülltes Leben. Die anderen Kästchen sind blass.", p: 8 },
          { t: "Mit Platz für eine Bemerkung?", a: "Für eine kurze. „Schön“ passt hinein. Ich habe es ausprobiert.", p: 8 },
          { t: "Dann kreuzen Sie sachter.", a: "Ich kreuze, wie ich empfinde. Das ist ja das Problem.", p: 2 } ] },
    ],
    tolerated: [
      { says: "Mein Auge ist wieder in Ordnung. Ich sehe jetzt alles. Ich erwähne das nur.",
        answers: [
          { t: "Danke für gestern.", a: "Ich weiß nicht, wovon Sie reden. Gern geschehen.", p: 8 },
          { t: "Es kommt nicht wieder vor.", a: "Das hat die Hecke von 1986 auch gesagt.", p: 5 },
          { t: "Vielleicht brauchen Sie eine neue Brille.", a: "Diese Brille hat Ihnen gestern die Akte gerettet.", p: -2 } ] },
      { says: "Ich habe seit gestern ununterbrochen über Ihren Verstoß geschwiegen. Es ist anstrengend. Ich habe zweimal Kuchen dagegen gegessen.",
        answers: [
          { t: "Hat es geholfen?", a: "Gegen das Schweigen nicht. Gegen den Kuchen schon.", p: 7 },
          { t: "Ich mache es wieder gut.", a: "Fangen Sie links an. Dort sehe ich zuerst hin.", p: 6 },
          { t: "So schlimm war es doch nicht.", a: "Sehen Sie, jetzt muss ich wieder von vorn mit dem Schweigen anfangen.", p: -2 } ] },
      { says: "Der Schnürsenkel ist übrigens wieder zu. Falls sich gestern jemand gewundert hat. Zum Beispiel ich, an Gummistiefeln.",
        answers: [
          { t: "Er war sehr gründlich gebunden.", a: "Doppelknoten. Das dauert genau so lange wie einmal gründlich wegsehen.", p: 8 },
          { t: "Ich stehe in Ihrer Schuld.", a: "Dort ist noch Platz. Aber stellen Sie sich nicht zu bequem hin.", p: 6 },
          { t: "Ich habe nichts bemerkt.", a: "Dann war es ja umsonst.", p: 0 } ] },
    ],
    warning: [
      { says: "Die Abmahnung hängt? Gerade? … Gut. Ich habe übrigens sehr schönes Papier dafür genommen.",
        answers: [
          { t: "Es fiel mir sofort auf.", a: "Hundertzwanzig Gramm. Das nehme ich sonst nur zu Weihnachten.", p: 7 },
          { t: "Diese Woche wird es besser.", a: "Das habe ich mir bereits notiert. Mit Bleistift. Machen Sie Tinte daraus.", p: 7 },
          { t: "Ich fand sie ungerecht.", a: "Sie dürfen Einspruch einlegen. Bei mir. Ich lehne ihn dann ab.", p: 0 } ] },
      { says: "Ich habe Ihre Akte gestern mit nach Hause genommen. Sie lag auf dem Küchentisch und sah unglücklich aus.",
        answers: [
          { t: "Die Akte oder Sie?", a: "Es war ein kleiner Tisch. Das ließ sich schwer trennen.", p: 8 },
          { t: "Was kann ich tun?", a: "Säen, schneiden, still sein. In dieser Reihenfolge. Ich halte Ihnen den Bleistift.", p: 6 },
          { t: "Vielleicht ist Gärtnern nichts für mich.", a: "Das entscheiden hier drei Abmahnungen und nicht Sie. Weitermachen.", p: 3 } ] },
    ],
  } satisfies Partial<Record<MondayKind, Talk[]>>,

  /* Feste Plätze für Gespräche, auf denen die Geschichte aufbaut: Woche -> Positionen in TEXT_POOL.talks.middle, ab Tag 2.
     Sie werden in den übrigen Wochen nicht gezogen. */
  fixedTalks: { 1: [1, 3], 2: [9], 3: [6], 4: [20], 5: [21], 6: [22], 7: [23], 8: [24] },

  /* Kommentare der Begehung, wenn derselbe Nachtrag in einer zweiten und dritten Woche erfüllt ist */
  amendmentsAgain: {
    loophole: { // dasselbe, wenn wieder ein Schlupfloch benutzt wurde
      neighbors: ["Radieschen und Salat waren auch diese Woche nicht gemeinsam anwesend. Man geht sich aus dem Weg. Man kennt das.", "Wieder fehlt einer von beiden. Ich stelle inzwischen im Kopf zwei Stühle auf. Weit auseinander."],
      cash: ["{n} € in der Kasse, und der Korb biegt sich. Ich habe ein zweites Mal nachgelesen. Gemüse ist noch immer kein Bargeld.", "{n} € und ein Korb wie ein Tresor. Sollte je eine Inflation der Zucchini eintreten, reden wir noch einmal."],
      gifts: ["Wieder keine Zuwendungen. Und wieder schweigen wir. Darin sind wir inzwischen recht gut.", "Keine Zuwendungen. Das gemeinsame Schweigen habe ich diesmal unter „Vereinsleben“ eingetragen."],
      symmetry: ["Wieder wächst links nichts und rechts nichts. Die Leere hat inzwischen eine klare Handschrift.", "Beide Hälften sind leer, und zwar gleich leer. Ich habe nachgemessen. Es war schnell erledigt."],
    },
    even: ["Wieder eine gerade Zahl, {n}. Die Tomaten haben sich eingehakt. Es sieht aus wie eine kleine Hochzeit.", "{n} Tomatenbeete. Ich habe gar nicht mehr gezählt. Ich habe nur noch auf einsame Blicke geachtet."],
    red: ["Auch dieser Donnerstag blieb frei von Rot. Er hat sich an die Aufmerksamkeit gewöhnt.", "Donnerstag: kein Rot. Der Freitag hat sich nach den Bedingungen erkundigt."],
    variety: ["Alle drei Sorten sind wieder erschienen. Das Gemüse hat inzwischen eine Sitzordnung.", "Radieschen, Salat, Tomaten: vollzählig. Diesmal wurde sogar ein Beschluss gefasst. Man möchte Wasser."],
    edge: ["Der Streifen am Zaun ist erneut vollständig. Ich habe die Küchenlampe jetzt so gehängt, dass sie nicht spiegelt.", "Der Streifen am Zaun: sechs von sechs. Ich frühstücke neuerdings im Stehen. Am Fenster."],
    neighbors: ["Weiterhin Abstand zwischen Radieschen und Salat. Es gab Blickkontakt, aber keinen Vorfall.", "Radieschen und Salat: ruhig. 1962 hat gestern angerufen und sich bedankt."],
    privacy: ["{h} m. Wieder im Fenster. Zwischen zu hoch und zu niedrig wohnt offenbar jemand, der es ernst meint.", "{h} m. Hoch genug. Ich sehe nicht mehr hinein. Ich habe mir gemerkt, wie es aussieht."],
    cash: ["{n} € in der Kasse. Erneut gemeinnützig. Der Konzern ist damit abgewendet.", "{n} € in der Kasse. Sie geben Ihr Geld aus wie jemand, der bleiben möchte."],
    watering: ["Die Wasserzeiten wurden wieder eingehalten. Die Regentonne schläft jetzt durch.", "Gegossen wurde vormittags. Das Gemüse stellt sich schon um halb acht den Wecker."],
    gifts: ["Wieder keine Zuwendungen. Der Teller steht noch da. Ich gieße ihn mit.", "Keine Zuwendungen. Ich habe nachgesehen, wann dieser Nachtrag ausläuft. Rein beruflich."],
    showBasket: ["{n} Stück im Schaukorb. Die Moral trägt sich langsam selbst.", "{n} Stück im Schaukorb. Ich habe ein Stück von der Seite angesehen. Es hat zurückgesehen. Tadellos."],
    symmetry: ["Links und rechts erneut gleich. Ein Schmetterling ist geblieben. Er hielt das Beet für einen Verwandten.", "Wieder spiegelbildlich. Ich habe daraufhin zu Hause die Tassen umgestellt. Es sind leider fünf."],
    greeting: ["Wieder jeden Tag ein Gruß. Ich komme inzwischen fünf Minuten früher an den Zaun. Das hat nichts zu bedeuten.", "Sieben Tage, sieben Grüße. Die Strichliste braucht ein zweites Blatt. Ich habe schönes Papier genommen."],
    afterHours: ["Auch diese Woche war um {from} Uhr Feierabend. Die Heckenschere hat jetzt ein Hobby. Sie liegt.", "Nach {from} Uhr war es still im Geräteschrank. Ich habe kurz gelauscht. Dienstlich."],
  },

  scenes: {
    1: {
      title: "Zwei Millimeter",
      pages: [
        { image: "stern", text: `<p>Halb acht. Sie wollen gerade das Licht löschen, da klopft es an der Laube. Dreimal, in gleichen Abständen.</p><p class="speech">„Kowalke. Es ist dienstlich. Ihre Laube hängt. Zwei Millimeter. Nach links.“</p>` },
        { image: "stern", when: "cold", text: `<p>Sie hält eine Wasserwaage in der Hand, das Holz ist an den Kanten blank gegriffen.</p><p class="speech">„Ich lasse Ihnen das Gerät bis morgen hier. Gegen Quittung. Es gehörte meinem Mann. Er ist verstorben. Die Wasserwaage nicht.“</p>` },
        { image: "mild", when: "warm", text: `<p>Sie hält eine Wasserwaage in der Hand, das Holz ist an den Kanten blank gegriffen. Sie hält sie sehr waagerecht.</p><p class="speech">„Es ist die von meinem Mann. Die für den Urlaub. Sie war in Büsum, zweimal, und beide Male war das Meer schief. … Sie liegt sonst nur herum. Gerade zwar. Aber herum.“</p>` },
      ],
      answers: [
        { t: "Möchten Sie einen Augenblick hereinkommen?", remember: "invited", p: 8, a: "Ich betrete keine Lauben. Das sähe aus wie ein Besuch. Ich bleibe hier auf der Schwelle. Die Schwelle ist neutral." },
        { t: "Erzählen Sie mir von ihm?", remember: "asked", p: 10, a: "Er hat Bilder nie aufgehängt, bevor nicht die Wand gerade war. Wir hatten sehr wenige Bilder. … Es war eine schöne Wand." },
        { t: "Zwei Millimeter sieht doch kein Mensch.", remember: "turnedAway", p: -6, a: "Nein. Man sieht es nicht. Man weiß es nur. … Gute Nacht, 17." },
      ],
      after: [
        { image: "stern", when: "!turnedAway", text: `<p>Sie bleibt noch genau so lange stehen, wie ein Tee braucht, den niemand gekocht hat. Dann geht sie. Die Wasserwaage liegt auf der Fensterbank. Die Blase steht in der Mitte.</p>` },
        { image: "stern", when: "turnedAway", text: `<p>Sie nimmt die Wasserwaage wieder mit. Auf dem Weg hält sie sie waagerecht, obwohl es niemand prüft.</p>` },
      ],
    },
    2: {
      title: "Betr.: ein Tisch",
      pages: [
        { image: "stern", when: "!turnedAway", text: `<p>Es klopft. Dreimal, gleiche Abstände. Ihr Blick geht zuerst zur Wasserwaage auf der Fensterbank. Sie liegt noch gerade.</p><p class="speech">„Der Tisch im Vereinsheim wird abgeschliffen. Der Antrag stammt aus dem Jahr 1991. Er ist jetzt genehmigt.“</p>` },
        { image: "stern", when: "turnedAway", text: `<p>Es klopft. Dreimal, etwas leiser als vorige Woche. Sie hat diesmal nichts in der Hand.</p><p class="speech">„Es geht nicht um Ihre Laube. Die hängt weiterhin. Es geht um den Tisch im Vereinsheim. Er wird abgeschliffen. Der Antrag stammt von 1991 und ist jetzt genehmigt.“</p>` },
        { image: "caught", text: `<p class="speech">„Beantragt habe ihn ich. Genehmigt habe ihn auch ich. Ich war 1991 sehr ordentlich und sehr verärgert über einen Kaffeefleck. An das Herz habe ich nicht gedacht. … „H. und I., 1979“. Es ist in die Platte geritzt. Schief.“</p>` },
        { image: "caught", when: "warm", text: `<p class="speech">„Ich kann den Antrag nicht ablehnen. Ich bin befangen. Ich habe es nachgeschlagen, und dann habe ich noch einmal nachgeschlagen, ob man auch ein bisschen befangen sein darf.“</p>` },
        { image: "stern", when: "cold", text: `<p class="speech">„Ich teile Ihnen das nur mit, weil Ihre Laube auf dem Weg liegt. Sie liegt nicht auf dem Weg. Aber ich war schon unterwegs.“</p>` },
      ],
      answers: [
        { t: "Dann sammeln wir für den Erhalt.", remember: "collect", p: 10, a: "Ein Fonds. Mit Dose. Ein Erhaltungsfonds geht einem Schleifantrag vor, Paragraf 31. Ich … wusste gar nicht, dass ich den Paragrafen auswendig kann." },
        { t: "Wer sind H. und I.?", remember: "horst", p: 10, a: "Horst. Und Ingrid. Das ist keine Auskunft, das ist eine Bestandsaufnahme. … Er hatte nur das Taschenmesser dabei und keine Schablone. Es hat ihn dreißig Jahre lang gestört." },
        { t: "Ein Tisch ist ein Tisch.", remember: "tableIndifferent", p: -8, a: "Ja. So steht es auch im Antrag. In meiner Handschrift." },
      ],
      after: [
        { image: "mild", when: "!tableIndifferent", text: `<p>Am nächsten Morgen klebt auf der Spendendose in Ihrer Laube ein neuer Zettel. Er ist mit der Wasserwaage aufgeklebt worden.</p><p><b>Tischfonds: {target} €</b>, dann bleibt der Tisch, wie er ist. Spenden kann man in der Laube.</p>` },
        { image: "stern", when: "tableIndifferent", text: `<p>Auf der Spendendose in Ihrer Laube klebt am Morgen trotzdem ein neuer Zettel. Sehr klein geschrieben.</p><p><b>Tischfonds: {target} €</b>, dann bleibt der Tisch, wie er ist.</p>` },
      ],
    },
    3: {
      title: "Der Brief",
      pages: [
        { image: "mild", when: "invited warm", text: `<p>Es klopft. Sie öffnen. Frau Kowalke sieht die Schwelle an, dann Sie, dann macht sie einen Schritt.</p><p class="speech">„Ich betrete keine Lauben. Ich stehe nur etwas weiter innen.“</p>` },
        { image: "stern", when: "!invited warm", text: `<p>Es klopft. Frau Kowalke steht auf der Schwelle, den Mantel falsch geknöpft. Um genau einen Knopf. Das ist bei ihr ein Notfall.</p>` },
        { image: "stern", when: "cold", text: `<p>Es klopft, einmal nur. Frau Kowalke steht zwei Meter vor der Tür. Das ist der vorgeschriebene Abstand für schlechte Nachrichten.</p>` },
        { image: "mild", when: "tableSaved", text: `<p class="speech">„Zuerst das Erfreuliche. Der Tisch bleibt. Ich habe heute eine Weile daran gesessen. Auf dem linken Platz. Der rechte war … Ich habe auf dem linken gesessen.“</p>` },
        { image: "stern", when: "donated !tableSaved", text: `<p class="speech">„Der Tischfonds ist noch nicht voll. Ich habe dem Schleifer gesagt, das Schleifpapier sei falsch gekörnt. Das hält ihn eine Weile auf.“</p>` },
        { image: "caught", text: `<p>Sie hält Ihnen einen Brief hin. Das Papier ist dicker, als Papier sein müsste.</p><p class="speech">„Vom Bezirksverband. In <b>Woche 8</b> gibt es eine <b>Große Begehung</b>. Alle Parzellen. Auch meine. Gemäß § 14 b sind Kürbisse über fünf Kilo bis dahin zu entfernen.“</p>` },
        { image: "stern", when: "unknown", text: `<p class="speech">„Das betrifft mich natürlich nicht. Ich habe nur eine Plane. Unter der Plane ist … Plane. Falls Sie das überprüfen wollen: In der Mittagsruhe habe ich die Augen geschlossen. Die lose Latte ist unten rechts.“</p>` },
        { image: "caught", when: "discovered", text: `<p class="speech">„Sie wissen es. Die lose Latte lag neulich anders herum. Ich habe nichts gesagt. Sie haben nichts gesagt. Wir haben sehr laut nichts gesagt.“</p>` },
        { image: "caught", when: "friend", text: `<p class="speech">„Ich habe es ihm noch nicht vorgelesen. Er denkt, es sei Werbung. … Er wiegt dreihundertzwölf Kilo. Ich kann ihn nicht einfach ins Gemüsefach legen.“</p>` },
        { image: "caught", when: "leverage", text: `<p class="speech">„Sie haben mich mit ihm in der Hand gehabt. Jetzt hat uns der Bezirksverband. Ich dachte, das sollten Sie wissen. Von mir. Nicht aus dem Aushang.“</p>` },
      ],
      answers: [
        { when: "unknown", t: "Ich sehe mir die Plane einmal an.", remember: "curious", p: 6, a: "Das habe ich nicht gehört. Zwischen dreizehn und fünfzehn Uhr höre ich so etwas nie." },
        { when: "unknown", t: "Warum erzählen Sie mir das?", remember: "followedUp", p: 8, a: "Weil man es jemandem erzählen muss. Der Igel hat es zur Kenntnis genommen. Mehr war von ihm nicht zu bekommen." },
        { when: "discovered", t: "Wir finden einen Platz für ihn. Versprochen.", remember: "promised", pumpkin: "friend", p: 12, a: "„Wir.“ Das habe ich zuletzt 2009 in ein Formular geschrieben. … Er heißt Günther. Dienstags bekommt er vorgelesen." },
        { when: "friend", t: "Wir finden einen Platz für ihn. Versprochen.", remember: "promised", p: 12, a: "„Wir.“ Das habe ich zuletzt 2009 in ein Formular geschrieben. … Ich sage es Günther. Er wird so tun, als habe er sich keine Sorgen gemacht." },
        { when: "leverage", t: "Das mit § 14 b nehme ich zurück. Es tut mir leid.", remember: "reconciled", pumpkin: "friend", p: 14, a: "Entschuldigungen sind formlos möglich. Ich habe nur nie eine bekommen und weiß jetzt nicht, wohin damit. … Sie dürfen wieder Gemüse bringen." },
        { when: "!unknown", t: "Und wenn er einfach … Suppe wird?", remember: "soup", p: -8, a: "Suppe. … Sagen Sie das Wort bitte nicht in Richtung Zaun." },
        { t: "Vorschrift ist Vorschrift. Das sagen Sie doch immer.", remember: "rulesAreRules", p: -4, a: "Ja. Das sage ich immer. Es klingt anders, wenn man auf der anderen Seite davon steht." },
      ],
      after: [
        { image: "stern", text: `<p>Sie faltet den Brief zusammen, exakt auf Kante, und steckt ihn ein.</p><p class="speech">„Fünf Wochen. Das ist viel Zeit. Für eine Radieschenernte. … Gute Nacht.“</p>` },
      ],
    },
    4: {
      title: "Vermisstenanzeige",
      pages: [
        { image: "stern", when: "warm", text: `<p>Es klopft, bevor es dunkel ist. Frau Kowalke hat eine Taschenlampe in der einen Hand und eine Liste in der anderen. Auf der Liste steht ein Name.</p><p class="speech">„Herr Lehmann ist überfällig. Seit zwei Nächten. Er hat sich nicht abgemeldet. Das ist nicht seine Art.“</p>` },
        { image: "stern", when: "cold", text: `<p>Es klopft. Frau Kowalke steht im vorgeschriebenen Abstand vor der Tür und liest von einem Zettel ab.</p><p class="speech">„Amtliche Befragung. Haben Sie einen Igel gesehen? Mittelgroß, schnauft, hört auf den Namen Lehmann. Das heißt, er hört ihn. Mehr nicht.“</p>` },
        { image: "stern", when: "hedgehogHouse", text: `<p class="speech">„In seinem Haus habe ich schon geklopft. In dem auf Ihrer Parzelle. Innen lag nur die Post. Er hat sie nicht geöffnet. Er öffnet sie sonst auch nicht, aber diesmal hat es mich beunruhigt.“</p>` },
        { image: "caught", text: `<p class="speech">„Man sagt, Igel ziehen eben weiter. Das mag sein. Aber ich führe seit 2009 Buch, wer abends noch da ist. Es sind nicht so viele Zeilen, dass eine fehlen dürfte.“</p>` },
      ],
      answers: [
        { t: "Ich hole meine Lampe. Wir suchen ihn.", remember: "searched", p: 12, a: "Ein Suchtrupp. … Sie links, ich rechts, Treffpunkt Kompost. Ich hatte noch nie einen Suchtrupp. Ich war immer nur eine Person mit Lampe." },
        { t: "Wir stellen Kuchen hin und warten.", remember: "waited", p: 10, a: "Warten. Das habe ich lange nicht mehr zu zweit gemacht. Marmorkuchen, zwei Krümel. Er ist kein Vielfraß." },
        { t: "Igel kommen und gehen.", remember: "shrugged", p: -7, a: "Ja. Vor allem das Zweite ist mir aufgefallen." },
      ],
      after: [
        { image: "mild", when: "searched", text: `<p>Um 23 Uhr 04 schnauft es hinter dem Kompost. Frau Kowalke leuchtet nicht hin. Aus Anstand.</p><p class="speech">„Das ist er. Ich erkenne ihn am Vorwurf.“</p><p>Sie trägt die Uhrzeit ein. Dahinter schreibt sie, sehr klein: „Gott sei Dank“. Und darunter, noch kleiner: „Suchtrupp: 2 Personen“.</p>` },
        { image: "mild", when: "waited", text: `<p>Sie sitzen auf der Stufe vor der Laube, zwischen Ihnen ein Teller mit zwei Krümeln und ein vorschriftsmäßiger Abstand. Um 23 Uhr 04 ist der Teller leer.</p><p class="speech">„Haben Sie etwas gehört?“</p><p>Sie haben nichts gehört. Aber es hat geschnauft, als Sie es sagten.</p>` },
        { image: "stern", when: "shrugged", text: `<p>Am nächsten Morgen klemmt ein Zettel in Ihrer Tür: „Herr L. ist wieder da. 23:04 Uhr. Nur zur Kenntnis. K.“ Man sieht, dass jemand sehr lange im nassen Gras gestanden hat.</p>` },
      ],
    },
    5: {
      title: "Paragraf 14 b",
      pages: [
        { image: "caught", when: "unknown", text: `<p>Es klopft. Frau Kowalke sieht sich um, obwohl niemand da ist.</p><p class="speech">„Unter der Plane ist keine Plane. … Kommen Sie mit. Und treten Sie leise auf. Er schläft früh.“</p>` },
        { image: "pumpkin", when: "unknown", text: `<p>Er ist so groß wie ein Kleinwagen, trägt eine selbst gestrickte Mütze und ein Schildchen: „Günther“.</p><p class="speech">„Ich wollte ihn mit vier Kilo ernten. Dann hat er so geschaut.“</p>` },
        { image: "caught", when: "discovered", text: `<p>Es klopft. Frau Kowalke spricht leiser als sonst.</p><p class="speech">„Sie haben ihn gesehen. Durch die Latte. Ich weiß es, er war danach so still. Dann kann ich auch offen reden. Er heißt Günther.“</p>` },
        { image: "mild", when: "friend", text: `<p>Es klopft. Frau Kowalke bringt einen Zollstock mit und ein Stück Marmorkuchen. Der Zollstock ist nicht für den Kuchen.</p><p class="speech">„Günther lässt grüßen. Er hat seit gestern wieder zugenommen. Es ist die Aufregung.“</p>` },
        { image: "caught", when: "leverage", text: `<p>Es klopft. Diesmal nur zweimal.</p><p class="speech">„Eigentlich dürfte ich gerade Sie nicht fragen. Aber außer Ihnen weiß es niemand. Das ist das Dumme an Geheimnissen: Man hat so wenig Auswahl.“</p>` },
        { image: "mild", when: "promised", text: `<p class="speech">„Sie haben gesagt, wir finden einen Platz für ihn. Ich habe das ‚wir‘ in den Kalender eingetragen. Für heute.“</p>` },
        { image: "stern", when: "soup", text: `<p class="speech">„Und bitte nicht wieder das Wort mit S. Er träumt seitdem schlecht.“</p>` },
        { image: "caught", text: `<p class="speech">„In drei Wochen ist die Große Begehung. Er wiegt dreihundertzwölf Kilo. Erlaubt sind fünf. Ich habe ihn dreimal gewogen. Beim dritten Mal habe ich die Luft angehalten. Es hat nicht gereicht.“</p>` },
      ],
      answers: [
        { when: "!leverage", t: "Dann melden wir ihn um. Als Nebengebäude.", remember: "building", pumpkin: "friend", p: 12, a: "Als … § 14 b gilt für Kürbisse. Für Nebengebäude gilt § 9. Er hat eine Grundfläche. Er hat eine Mütze, das ist ein Dach. … Sie sind entweder sehr klug oder schon zu lange hier." },
        { when: "!leverage", t: "Dann zieht er um. Auf die Vereinswiese.", remember: "moving", pumpkin: "friend", p: 12, a: "§ 14 b gilt auf Parzellen. Die Wiese ist keine Parzelle. Die Wiese ist nur … Wiese. Man müsste das Tor aushängen. Für ihn hänge ich ein Tor aus." },
        { when: "leverage", t: "Ich vergesse, was ich weiß. Wir melden ihn als Gebäude an.", remember: "building", pumpkin: "friend", p: 14, a: "Sie geben mir das einfach zurück? Ohne Quittung? … Als Gebäude. Er hat eine Grundfläche. Er hat eine Mütze, das ist ein Dach. Ich muss mich setzen." },
        { when: "leverage", t: "Ich vergesse, was ich weiß. Er zieht auf die Vereinswiese.", remember: "moving", pumpkin: "friend", p: 14, a: "Sie geben mir das einfach zurück? Ohne Quittung? … Die Wiese ist keine Parzelle. Da gilt § 14 b nicht. Man müsste das Tor aushängen. Ich hole den Schraubenzieher." },
        { when: "unknown", t: "Da kann ich Ihnen nicht helfen.", remember: "noHelp", pumpkin: "discovered", p: -8, a: "Nein. Das habe ich mir gedacht. Ich kann es ja auch nicht. Und ich habe die Satzung geschrieben." },
        { when: "!unknown", t: "Da kann ich Ihnen nicht helfen.", remember: "noHelp", p: -8, a: "Nein. Das habe ich mir gedacht. Ich kann es ja auch nicht. Und ich habe die Satzung geschrieben." },
      ],
      after: [
        { image: "mild", when: "building", text: `<p>Am Morgen steht in Ihrer Laube neben der eckigen Spendendose eine runde. Sie trägt eine kleine Mütze.</p><p><b>Günther: {pumpkinTarget} €</b> für Bauantrag, Vermessung und Hausnummer, fällig <b>bis zur Großen Begehung in Woche 8</b>. Einwerfen kann man in der Laube.</p>` },
        { image: "mild", when: "moving", text: `<p>Am Morgen steht in Ihrer Laube neben der eckigen Spendendose eine runde. Sie trägt eine kleine Mütze.</p><p><b>Günther: {pumpkinTarget} €</b> für Rollwagen, Stroh und ein ausgehängtes Tor, fällig <b>bis zur Großen Begehung in Woche 8</b>. Einwerfen kann man in der Laube.</p>` },
        { image: "stern", when: "noHelp", text: `<p>Am Morgen steht in Ihrer Laube trotzdem eine zweite Dose. Sie ist rund und versucht, nicht aufzufallen.</p><p>Aufschrift: <b>„Verschiedenes, rund. {pumpkinTarget} €.“</b> Darunter: „Bis Woche 8. Es ist nur eine Dose.“</p>` },
      ],
    },
    6: {
      title: "Dienstag, sechzehn Uhr",
      pages: [
        { image: "mild", when: "warm", text: `<p>Es klopft. Frau Kowalke liest von einem Zettel ab.</p><p class="speech">„Haben Sie einen Augenblick? … Mehr steht hier nicht. Ich war mir nicht sicher, ob Sie Ja sagen.“</p>` },
        { image: "stern", when: "cold", text: `<p>Es klopft. Frau Kowalke hält einen Schlüssel hoch.</p><p class="speech">„Ich bringe den Schlüssel zum Vereinsheim. Sie haben ihn nicht verloren. Ich brauchte nur einen Anlass.“</p>` },
        { image: "mild", when: "tableSaved", text: `<p>Sie gehen die paar Schritte zum Vereinsheim. Eine Lampe, ein Tisch, zwei Stühle. „H. und I., 1979“, schief in der Platte. Am Tischbein klebt ein Siegel: „Bleibt.“</p>` },
        { image: "caught", when: "!tableSaved", text: `<p>Sie gehen die paar Schritte zum Vereinsheim. Eine Lampe, ein Tisch, zwei Stühle. „H. und I., 1979“, schief in der Platte. An der Wand lehnt schon das Schleifgerät. Daran ein Zettel: „Nach der Großen Begehung. Außer der Fonds ist voll.“</p>` },
        { image: "caught", text: `<p class="speech">„Horst ist an einem Dienstag gestorben. Um sechzehn Uhr. Seitdem ist dienstags um sechzehn Uhr immer so viel Zeit übrig.“</p><p>Sie rückt den linken Stuhl gerade. Er stand gerade.</p><p class="speech">„Irgendwann habe ich angefangen vorzulesen. Günther war der Erste, der nicht gesagt hat, das werde schon wieder.“</p>` },
      ],
      answers: [
        { t: "Darf ich mich auf den rechten Platz setzen?", remember: "satDown", p: 13, a: "Der ist seit 2009 … Er wackelt. Horst hat immer einen Bierdeckel daruntergelegt. … Warten Sie. Ich habe einen dabei. Ich habe immer einen dabei." },
        { t: "Was haben Sie dienstags zusammen gemacht?", remember: "listened", p: 11, a: "Er hat mir die Gartenordnung vorgelesen. Mit verteilten Stimmen. Ich war die Hecke. Ich hatte wenig Text, aber er hat bei jedem Einsatz aufgesehen." },
        { t: "Das tut mir leid. Ich muss leider noch gießen.", remember: "excused", p: -8, a: "Natürlich. Gießen geht vor. Das habe ich damals auch gesagt." },
      ],
      after: [
        { image: "mild", when: "satDown", text: `<p>Der Stuhl wackelt nicht. Sie sitzen eine Weile da und sagen nichts, was man protokollieren müsste.</p><p class="speech">„Von dort sieht man das Herz richtig herum. Das wusste ich nicht. Ich saß ja immer hier.“</p>` },
        { image: "mild", when: "listened", text: `<p>Dann liest sie Ihnen § 3 vor. Der Refrain ist wirklich schön. Bei der Hecke sieht sie kurz auf.</p>` },
        { image: "stern", when: "excused", text: `<p>Als Sie später noch einmal hinaussehen, brennt im Vereinsheim Licht. Es brennt lange.</p>` },
      ],
    },
    7: {
      title: "Generalprobe",
      pages: [
        { image: "stern", text: `<p>Es klopft. Frau Kowalke streckt Ihnen das Klemmbrett entgegen. Das gute. Mit der Feder.</p><p class="speech">„Nächste Woche wird auch meine Parzelle geprüft. Ich kenne jede Regel. Ich habe sie nur noch nie von unten gesehen. Nehmen Sie. Sie sind jetzt ich.“</p>` },
        { image: "stern", when: "cold", text: `<p class="speech">„Ich hätte auch die Neun fragen können. Aber die Neun hält einen Zollstock für ein Spielzeug. Bei Ihnen weiß ich wenigstens, dass Sie die Regeln kennen. Zum Teil aus Verstößen.“</p>` },
        { image: "mild", when: "warm", text: `<p class="speech">„Links von mir, bitte. Und atmen Sie normal. … Verzeihung. Das ist jetzt ja Ihr Text.“</p>` },
        { image: "stern", text: `<p>Sie stehen zum ersten Mal auf der anderen Seite des Zauns. Der Rasen ist gestreift, die Töpfe stehen im gleichen Abstand. Frau Kowalke steht daneben und versucht, nicht auf Ihren Bleistift zu sehen.</p>` },
        { image: "pumpkin", when: "pumpkinSaved !moving", text: `<p>An der Mütze hängt ein Schild: „Nebengebäude 17 a. Antrag läuft.“ Günther sieht aus, als habe er sich hingesetzt, um größer zu wirken. Wie ein Gebäude.</p>` },
        { image: "pumpkin", when: "pumpkinSaved moving", text: `<p>Neben Günther steht ein Rollwagen mit frischem Stroh. An der Mütze hängt ein Adressanhänger: „Wiese, zweite links“. Er wirkt reisefertig.</p>` },
        { image: "pumpkin", when: "!pumpkinSaved", text: `<p>Günther liegt unter seiner Plane und bemüht sich, weniger zu wiegen. In der runden Dose fehlt noch Geld.</p>` },
      ],
      answers: [
        { t: "Ihre Hecke ist einen Zentimeter zu hoch.", remember: "honest", p: 13, a: "Einen … Tatsächlich. Einen Zentimeter. Seit vierzig Jahren warte ich darauf, dass das jemand bemerkt. Ich dachte schon, es sieht niemand hin." },
        { t: "Keine Beanstandungen, Frau Kowalke.", remember: "praised", p: 9, a: "Sie haben gar nicht gemessen. … Das war außerordentlich unprofessionell. Danke." },
        { t: "Ein Kürbis über fünf Kilo. Verstoß.", remember: "strict", p: -8, a: "Ja. Das steht dort. Ich hatte nur gehofft, Sie müssten an der Stelle husten." },
      ],
      after: [
        { image: "mild", when: "honest", text: `<p>Sie holt eine Nagelschere aus der Schürze. Es dauert vier Minuten. Danach ist die Hecke genau richtig, und Frau Kowalke auch.</p>` },
        { image: "mild", when: "praised", text: `<p>Sie nimmt das Klemmbrett zurück und liest Ihr Kreuz. Dann noch einmal. Dann heftet sie es nicht ab, sondern steckt es ein.</p>` },
        { image: "stern", when: "strict", text: `<p>Sie unterschreibt den Verstoß selbst, sauber, mit Datum. Dann zieht sie die Plane wieder zurecht, so wie man jemanden zudeckt.</p>` },
      ],
    },
    8: {
      title: "Im Notfall zu benachrichtigen",
      pages: [
        { image: "stern", text: `<p>Es klopft. Der Umschlag in ihrer Hand ist wirklich sehr dünn.</p><p class="speech">„Der Bezirksverband ist verhindert. Alle elf Personen, am selben Tag, durch dieselbe Erkältung. Die Große Begehung wird deshalb der örtlichen Vorsitzenden übertragen. Das bin ich.“</p>` },
        { image: "caught", text: `<p class="speech">„Am Sonntag prüfe ich also Sie. Und danach mich. Ich habe mir bereits einen Termin gegeben. Ich bin sehr streng, wissen Sie. Ich kenne mich.“</p>` },
        { image: "mild", when: "searched", text: `<p class="speech">„Vielleicht nehme ich die Lampe mit. Mit der Lampe ging es neulich besser. Und zu zweit.“</p>` },
        { image: "caught", text: `<p>Sie legt Ihnen das Formular hin. Es ist vollständig ausgefüllt, bis auf ein Feld.</p><p class="speech">„‚Im Notfall zu benachrichtigen.‘ Es steht bei mir seit 2009 leer. Man darf es nicht überspringen. Ich habe es siebzehnmal versucht.“</p>` },
      ],
      answers: [
        { t: "Schreiben Sie mich hinein.", remember: "contact", p: 15, a: "Sie. … Nicht mit Bleistift. Ich habe hier irgendwo einen Füller. Er ist von Horst. Für Dinge, die bleiben." },
        { t: "Schreiben Sie „Parzelle 17“.", remember: "address", p: 9, a: "Eine Anschrift und kein Name. Das ist taktvoll. Man fände auch sofort hin. Es sind zwölf Schritte. Ich habe sie nie gezählt." },
        { t: "Lassen Sie es doch einfach leer.", remember: "blank", p: -8, a: "Ja. Darin bin ich geübt." },
      ],
      after: [
        { image: "mild", when: "contact", text: `<p>Sie schreibt langsam. Dann pustet sie, bis die Tinte trocken ist, und noch ein bisschen länger.</p><p class="speech">„So. Falls etwas ist, müssen Sie jetzt kommen. Es muss aber nichts sein.“</p>` },
        { image: "mild", when: "address", text: `<p>Sie schreibt es in Druckbuchstaben. Hinter die 17 setzt sie einen Punkt. Er gerät etwas größer als nötig.</p>` },
        { image: "stern", when: "blank", text: `<p>Sie macht einen Strich in das Feld. Er ist ganz gerade. An der Tür dreht sie sich noch einmal um, aber nur, um sie leise zu schließen.</p>` },
      ],
    },
  } satisfies Record<number, Scene>,

  /* Große Begehung in Woche 8: Eröffnung, Rückblick, Nachbarparzelle, dann einer der Ausgänge */
  finale: {
    title: "Die Große Begehung",
    opening: "Sonntag, achtzehn Uhr. Ich eröffne die Große Begehung. Der Bezirksverband ist durch mich vertreten, der Verein ebenfalls. Wir haben uns begrüßt. Zuerst Ihre Parzelle. Danach … die andere.",
    recordTitle: "Ihre Akte",
    record: `<p>Frau Kowalke setzt sich auf die Stufe Ihrer Laube und schlägt den Ordner auf. Er ist dicker geworden.</p>`,
    memoriesTitle: "Unter „Sonstiges“",
    memories: `<p>Sie blättert um. Hinter den Bescheiden kommt noch ein Register. Es ist von Hand beschriftet.</p>`,
    neighborTitle: "Die Parzelle nebenan",
    neighbor: [
      { image: "stern", text: `<p>Dann geht Frau Kowalke durch das Tor auf ihre eigene Parzelle, klopft an ihre eigene Laube und stellt sich vor.</p><p class="speech">„Kowalke. Es ist dienstlich.“ – „Ich weiß“, sagt sie. „Ich habe Sie erwartet.“</p>` },
      { image: "pumpkin", when: "pumpkinSaved moving", text: `<p>Günthers Platz ist leer und geharkt. Er wohnt jetzt auf der Vereinswiese, im Stroh, mit Blick auf das ausgehängte Tor. Die Wiese ist keine Parzelle. <b>Keine Beanstandung.</b></p><p>Dienstags stehen dort zwei Klappstühle.</p>` },
      { image: "pumpkin", when: "pumpkinSaved !moving", text: `<p>Unter „Kürbisse über 5 kg“ trägt sie eine Null ein. Unter „Gebäude“ trägt sie ein: „Günther, eingeschossig, Dach gestrickt, Hausnummer 17 a.“ <b>Keine Beanstandung.</b></p><p>Günther hat jetzt einen Briefkasten.</p>` },
      { image: "caught", when: "!pumpkinSaved", text: `<p>Die runde Dose ist nicht voll geworden. Frau Kowalke schreibt „Ein Kürbis, 312 kg. Verstoß“ und erteilt sich eine Abmahnung. Sie hängt sie auf Augenhöhe auf.</p><p>Am Montag gibt es im Vereinsheim Suppe, für alle Parzellen. Sie isst keinen Teller. Die Mütze behält sie. Und die Kerne, in einem Umschlag: „Günther, nächstes Jahr. Diesmal vier Kilo.“</p>` },
      { image: "mild", when: "tableSaved", text: `<p>Im Vereinsheim ist nichts zu beanstanden. Der Tisch steht. Das Herz ist noch immer nicht symmetrisch. Unter „Mängel“ schreibt sie: „Gott sei Dank“.</p>` },
      { image: "caught", when: "!tableSaved", text: `<p>Im Vereinsheim riecht es nach Holzstaub. Der Tischfonds ist nicht voll geworden, die Platte ist glatt. Vorher hat Frau Kowalke das Herz auf Butterbrotpapier durchgepaust. Es liegt jetzt in der Satzung. Bei § 1.</p>` },
    ] satisfies Page[],
  },

  /* Ausgänge der Saison. mood = Bild, stamp und style = Stempel, pages = Seiten davor, text = Bescheid */
  endings: {
    friendship: {
      title: "Duzbescheid", stamp: "Per Du", style: "", mood: "private",
      pages: [
        { image: "private", text: `<p>Es ist schon dunkel, als es noch einmal klopft. Nicht dreimal. Einfach so.</p><p class="speech">„Es ist nicht dienstlich. Ich habe nachgesehen, ob es dienstlich ist. Ich habe nicht einmal ein Klemmbrett dabei.“</p>` },
        { image: "private", text: `<p>Sie sieht die Schwelle an. Dann steht sie in Ihrer Laube, mitten darin, und setzt sich.</p><p class="speech">„Ich betrete keine Lauben. … Doch. Diese.“</p><p>Sie prüft mit der Wasserwaage den Tisch. Er hängt zwei Millimeter nach links. Sie legt die Wasserwaage weg und lässt ihn.</p>` },
        { image: "private", text: `<p>Aus der Schürze zieht sie ein Blatt. Es ist an den Kanten weich geworden.</p><p class="speech">„Der Antrag von 1981. Auf das Du. Ich habe ihn heute genehmigt. Es gab keine Gegenstimme. … Ich bin Ingrid.“</p>` },
      ],
      text: `<p>Die Pacht der Parzelle 17 wird <b>auf unbestimmte Zeit</b> verlängert. Dienstags um 16 Uhr besteht Vorlesepflicht. Es gibt Marmorkuchen, zwölf Stücke. Sie isst zwei.</p><p>Im Formular steht unter „Beziehung zum Mitglied“ kein Kästchen, das passt. Sie hat eines dazugemalt.</p>`,
      farewell: [ // letzter Absatz, der erste passende gilt
        { when: "satDown tableSaved", text: "Am Tisch im Vereinsheim sind jetzt wieder beide Plätze besetzt. Der rechte wackelt nicht mehr." },
        { when: "contact", text: "Falls etwas ist, werden Sie benachrichtigt. Es ist nichts. Sie werden trotzdem benachrichtigt, meist gegen vier." },
        { text: "Herr Lehmann hat den Bescheid zur Kenntnis genommen und geschnauft. Es klang nach Zustimmung." },
      ],
    },
    deputy: {
      title: "Ernennung zum Zweiten Vorsitz", stamp: "Ernannt", style: "", mood: "mild",
      pages: [
        { image: "stern", text: `<p>Frau Kowalke zählt die Seiten ohne Beanstandung. Sie zählt zweimal. Dann nimmt sie Haltung an.</p><p class="speech">„Das Amt des Zweiten Vorsitzes ist seit 1974 unbesetzt. Es hat sich nie jemand gefunden, bei dem ich nachts durchgeschlafen hätte.“</p>` },
      ],
      text: `<p>Sie werden hiermit einstimmig in den Vorstand berufen. Sie erhalten ein <b>eigenes Klemmbrett</b> (ohne Feder), einen Bleistift und das Recht, über den Regenmesser informiert zu werden.</p><p>Die Vorsitzende bittet, das nicht als Zuneigung zu werten. Es sei Vertrauen. Das sei seltener.</p>`,
    },
    neighborly: {
      title: "Verlängerung der Pacht", stamp: "Verlängert", style: "", mood: "mild",
      pages: [
        { image: "stern", text: `<p>Frau Kowalke schließt den Ordner und behält die Hand darauf.</p><p class="speech">„Sie waren nicht immer im Recht. Sie waren aber immer da. Das unterscheidet Sie von den meisten Paragrafen.“</p>` },
      ],
      text: `<p>Die Pacht der Parzelle 17 wird um <b>ein weiteres Jahr</b> verlängert. Auf dem Zaunpfahl steht am Morgen ein Stück Marmorkuchen. Versehentlich, wie auf dem Zettel daneben steht.</p><p>Man grüßt sich jetzt. Vormittags mit „Moin“. Einfach.</p>`,
    },
    standoff: {
      title: "Stillhalteabkommen", stamp: "Geduldet", style: "standoff", mood: "caught",
      pages: [
        { image: "caught", text: `<p>Frau Kowalke schließt den Ordner. Sie beide sehen auffällig nicht zum Zaun hinüber.</p><p class="speech">„Sie hatten acht Wochen lang etwas gegen mich in der Hand. Ich habe acht Wochen lang mitgeschrieben. Ich schlage vor, wir lassen es dabei.“</p>` },
      ],
      text: `<p>Die Pacht der Parzelle 17 wird verlängert, <b>solange beide Seiten schweigen</b>. Das Abkommen umfasst eine Seite. Auf der Rückseite steht: „Schade eigentlich.“ Es ist durchgestrichen, aber mit Bleistift.</p>`,
    },
    probation: {
      title: "Verlängerung auf Probe", stamp: "Auf Probe", style: "warning", mood: "stern",
      pages: [
        { image: "stern", text: `<p>Frau Kowalke schlägt den Ordner zu. Es staubt ein wenig.</p><p class="speech">„Rechtlich spricht einiges gegen Sie. Menschlich habe ich es noch nicht zu Ende geprüft. Das kann dauern. Ich bin gründlich.“</p>` },
      ],
      text: `<p>Die Pacht der Parzelle 17 wird um <b>vier Wochen auf Probe</b> verlängert. Danach wird neu entschieden, voraussichtlich wieder so.</p><p>Bielefeld hat bereits angefragt. Frau Kowalke hat geantwortet, die 17 sei derzeit nicht abkömmlich.</p>`,
    },
  } satisfies Record<FirstEnding, EndingText>,

  /* Eine Zeile je Entscheidung für den Rückblick. Schlüssel = remember der Antwort */
  memories: {
    invited: "Sie haben mich hereingebeten. Ich bin auf der Schwelle geblieben. Sie haben die Tür trotzdem offen gelassen.",
    asked: "Sie haben nach Horst gefragt. Niemand fragt nach Horst. Man fragt nach dem Rechen.",
    turnedAway: "Zwei Millimeter. Ihnen war es gleich. Ich habe sie später allein begradigt. In Gedanken.",
    collect: "Sie wollten für einen Tisch sammeln, an dem Sie nie gesessen haben.",
    horst: "Sie wollten wissen, wer H. und I. sind. Ich habe es laut gesagt. Es ging.",
    tableIndifferent: "„Ein Tisch ist ein Tisch.“ Ich habe den Satz abgeheftet. Er liegt unbequem.",
    curious: "Sie wollten sich die Plane ansehen. Ich habe an dem Mittag extra fest die Augen zugemacht.",
    followedUp: "Sie haben gefragt, warum ich es Ihnen erzähle. Ich denke noch darüber nach.",
    promised: "Sie haben „wir“ gesagt. Und „versprochen“. Beides an einem Abend.",
    reconciled: "Sie haben sich entschuldigt. Ich habe ein neues Register dafür angelegt. Es ist noch viel Platz darin.",
    soup: "Suppe. Ich lese das Wort heute ohne Betonung vor.",
    rulesAreRules: "„Vorschrift ist Vorschrift.“ Sie hatten mich zitiert. Ich war selten so ungern im Recht.",
    searched: "Suchtrupp, zwei Personen. Vermisste: ein Igel. Gefunden: ein Igel. Und sonst auch einiges.",
    waited: "Wir haben auf einen Igel gewartet. Ich hätte nichts dagegen gehabt, wenn er noch später gekommen wäre.",
    shrugged: "Igel kommen und gehen, sagten Sie. Er lässt ausrichten, er sei noch da.",
    building: "Sie haben aus Günther ein Gebäude gemacht. So etwas Schönes ist im Baurecht selten.",
    moving: "Sie haben für Günther eine Wiese gefunden. Ich wohne seit vierzig Jahren daneben und hatte sie nicht gesehen.",
    noHelp: "Bei Günther konnten Sie nicht helfen. Das ist kein Verstoß. Ich habe extra nachgesehen.",
    satDown: "Sie haben sich auf den rechten Platz gesetzt. Vorher haben Sie gefragt. Beides war richtig.",
    listened: "Sie haben gefragt, was dienstags war. Ich war die Hecke. Das weiß außer Ihnen niemand.",
    excused: "Sie mussten gießen. Es hat an dem Abend geregnet. Ich habe es gemessen.",
    honest: "Ein Zentimeter. Sie haben hingesehen.",
    praised: "Sie haben mich ohne Messung freigesprochen. Ich trage den Zettel noch bei mir. Aus Versehen.",
    strict: "Sie haben bei mir einen Verstoß gefunden. Er war da. Das macht es nicht runder. Doch, eigentlich schon.",
    contact: "Im Notfall zu benachrichtigen: Sie. Mit Tinte.",
    address: "Im Notfall zu benachrichtigen: Parzelle 17. Zwölf Schritte.",
    blank: "Im Notfall zu benachrichtigen: ein Strich.",
  },
  lost: {
    title: "Neuvergabe der Parzelle 17",
    text: "<p>Nach der dritten Abmahnung ist das Pachtverhältnis beendet. Den Schlüssel legen Sie bitte unter die Matte. Die Matte legen Sie bitte gerade.</p><p>Frau Kowalke begleitet Sie bis zum Tor. Sie sagt, das sei Vorschrift. Es gibt keine solche Vorschrift.</p><p class=\"speech\">„Bielefeld soll ja auch ganz schön sein. Falls Sie es sich anders überlegen: Ich trage Sie mit Bleistift ein.“</p>",
  },
};
