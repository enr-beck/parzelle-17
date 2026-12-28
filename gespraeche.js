"use strict";
/* Vorrat an Gesprächen und Aushängen. Jede Woche wird daraus neu gezogen, noch nicht Gesehenes zuerst.
   Neue Einträge bitte jeweils AM ENDE einer Liste anfügen: Das Spiel merkt sich die Position der bereits gesehenen.
   p = Beziehungspunkte der Antwort. */
const VORRAT = {
  gespraeche: {
    erste: [
    { sagt: "Sie sind also die neue 17. Ihr Vorgänger hat diese Parzelle „naturnah“ geführt. So nennen wir das hier nicht mehr.",
      antworten: [
        { t: "Wie nennen Sie es denn?", a: "Ein Verfahren.", p: 5 },
        { t: "Ich lerne die Gartenordnung auswendig.", a: "Welchen Band?", p: 6 },
        { t: "Ein bisschen Wildnis ist doch schön.", a: "Schönheit ist unter „Sonstiges“ geregelt. Ganz hinten.", p: -2 } ] },
    { sagt: "Sie sind wieder da. Ich hatte Sie bereits aus der Liste gestrichen. Mit Bleistift. Aus Vorsicht.",
      antworten: [
        { t: "Aus Vorsicht oder aus Hoffnung?", a: "Aus Bleistift.", p: 6 },
        { t: "Ich habe Sie auch vermisst.", a: "Das habe ich nicht gesagt. Das steht auch nirgends.", p: 5 },
        { t: "Ich dachte, Sie freuen sich.", a: "Freude ist donnerstags.", p: -1 } ] },
    { sagt: "Neue Woche, alte Brombeeren. Ich habe ihnen im Winter ein Schreiben zugestellt. Sie haben nicht reagiert.",
      antworten: [
        { t: "Vielleicht war die Frist zu knapp?", a: "Vierzehn Tage. Wie bei allen.", p: 5 },
        { t: "Dann übernehme ich die Zustellung. Mit der Hacke.", a: "Persönliche Übergabe. Das ist rechtlich am saubersten.", p: 7 },
        { t: "Brombeeren können nicht lesen.", a: "Das ist deren Verantwortung.", p: 1 } ] },
    { sagt: "Guten Tag. Ich habe Ihren Garten bereits besichtigt. Von hier aus. Seit fünf Uhr.",
      antworten: [
        { t: "Um fünf Uhr sieht man doch nichts.", a: "Man sieht das Wesentliche.", p: 5 },
        { t: "Darf ich Ihnen morgen einen Tee bringen?", a: "Kamille. Und ich habe das nicht bestellt.", p: 8 },
        { t: "Haben Sie kein eigenes Hobby?", a: "Doch. Sie stehen gerade darin.", p: 0 } ] },
    ],
    mitte: [
    { sagt: "Ihre Gießkanne quietscht. Ich sage das ohne Wertung. Ich habe es lediglich notiert.",
      antworten: [
        { t: "Ich öle sie noch heute.", a: "Außerhalb der Mittagsruhe, nehme ich an.", p: 5 },
        { t: "In welcher Tonlage?", a: "Fis. Es ist … ein recht sauberes Fis.", p: 6 },
        { t: "Notieren Sie eigentlich alles?", a: "Diese Frage auch.", p: 0 } ] },
    { sagt: "Ein Igel hat die Parzelle 9 betreten. Ohne Antrag. Ich beobachte den Vorgang seit Dienstag.",
      antworten: [
        { t: "Hat er wenigstens gegrüßt?", a: "Er hat genickt. Das lasse ich als Gruß gelten.", p: 6 },
        { t: "Soll ich ihn vertreiben?", a: "Unterstehen Sie sich. Er heißt Herr Lehmann.", p: 1 },
        { t: "Ich stelle ihm Wasser hin.", a: "Flache Schale. Zimmerwarm. Von mir wissen Sie das nicht.", p: 7 } ] },
    { sagt: "In der Satzung von 1974 steht, Beete seien „mit Freude“ zu bestellen. Der Halbsatz ist nie gestrichen worden. Ich habe es mehrfach beantragt.",
      antworten: [
        { t: "Freuen Sie sich denn nie?", a: "Donnerstags. Kurz.", p: 5 },
        { t: "Dann freue ich mich vorschriftsmäßig.", a: "In angemessener Lautstärke, bitte.", p: 6 },
        { t: "Ich stimme für die Streichung.", a: "Sie … haben noch kein Stimmrecht. Schade eigentlich.", p: 3 } ] },
    { sagt: "Mein verstorbener Mann hat die Hecke immer mit der Nagelschere nachgearbeitet. Man hat es nicht gesehen. Aber man hat es gewusst.",
      antworten: [
        { t: "Er klingt sorgfältig.", a: "Das war er. Er hatte eine eigene Wasserwaage. Für den Urlaub.", p: 8 },
        { t: "Das ist auch eine Form von Liebe.", a: "Es ist eine Form von Heckenpflege. Aber … ja.", p: 9 },
        { t: "Mit einer Nagelschere? Ernsthaft?", a: "Ernsthaft. Es gibt hier keinen anderen Modus.", p: -3 } ] },
    { sagt: "Ich backe sonnabends einen Marmorkuchen. Zwölf Stücke. Ich esse eines. Über den Verbleib der übrigen elf führt der Verein keine Akte.",
      antworten: [
        { t: "Das klingt nach viel Kuchen für eine Person.", a: "Rechnerisch ist das korrekt. Ich stelle ein Stück auf den Zaun. Versehentlich.", p: 8 },
        { t: "Wer isst die anderen elf?", a: "Herr Lehmann nimmt zwei.", p: 6 },
        { t: "Ist Kuchen hier genehmigt?", a: "Von mir. 1988.", p: 5 } ] },
    { sagt: "Ich habe den Regenmesser geeicht. Gestern sind 4,2 Millimeter gefallen. Genehmigt waren vier.",
      antworten: [
        { t: "Was passiert mit den 0,2 Millimetern?", a: "Die werden im August verrechnet.", p: 6 },
        { t: "Haben Sie den Regen verwarnt?", a: "Mündlich.", p: 6 },
        { t: "Es ist doch nur Wetter.", a: "Nur Wetter. So reden Leute ohne Regenmesser.", p: -2 } ] },
    { sagt: "Herr Lehmann, der Igel, war heute Nacht wieder unterwegs. Ohne Licht.",
      antworten: [
        { t: "Soll ich ihm einen Reflektor basteln?", a: "Gelb. Nicht orange. Orange macht ihn blass.", p: 8 },
        { t: "Igel brauchen kein Licht.", a: "Das hat mein Mann auch immer gesagt. Kurz vor dem Rechen.", p: 3 },
        { t: "Zeigen Sie ihn doch an.", a: "Ich zeige niemanden an, der schnauft.", p: -1 } ] },
    { sagt: "Früher hatten wir einen Vereinschor. Vier Stimmen. Alle meine.",
      antworten: [
        { t: "Was haben Sie gesungen?", a: "Die Gartenordnung. Paragraf 3 hat einen sehr schönen Refrain.", p: 7 },
        { t: "Singen Sie mir etwas vor?", a: "Nein. … Vielleicht im Herbst. Mit dem Rücken zu Ihnen.", p: 8 },
        { t: "Ein Glück, dass das vorbei ist.", a: "Ich habe absolutes Gehör. Auch für so etwas.", p: -3 } ] },
    { sagt: "Ihre Schuhe hinterlassen Abdrücke. Größe neununddreißig bis dreiundvierzig. Ich grenze es noch ein.",
      antworten: [
        { t: "Ich gehe künftig auf Zehenspitzen.", a: "Dann fehlen mir die Fersen.", p: 5 },
        { t: "Führen Sie eine Fußspurenkartei?", a: "Zwei Schubladen. Die Amseln haben eine eigene.", p: 7 },
        { t: "Das ist mir etwas unheimlich.", a: "Mir auch. Der linke zeigt nach innen.", p: 2 } ] },
    { sagt: "Jemand hat am Vereinsheim ein Herz in den Tisch geritzt. Ich habe es ausgemessen. Es ist nicht symmetrisch.",
      antworten: [
        { t: "Liebe ist selten symmetrisch.", a: "Notieren Sie das bitte nicht. Ich habe es mir schon gemerkt.", p: 8 },
        { t: "Wissen Sie, wer es war?", a: "„H. und I., 1979“. Ich habe einen Verdacht. Ich heiße Ingrid.", p: 9 },
        { t: "Den Tisch sollte man abschleifen.", a: "Unterstehen Sie sich. … Aus Gründen des Denkmalschutzes.", p: -2 } ] },
    { sagt: "Ich habe heute eine Schnecke über die Grundstücksgrenze begleitet. Das hat zwei Stunden gedauert.",
      antworten: [
        { t: "Worüber haben Sie gesprochen?", a: "Über Grenzen. Sie war recht verständig.", p: 7 },
        { t: "Hätten Sie sie nicht tragen können?", a: "Ohne ihr Einverständnis?", p: 4 },
        { t: "Zwei Stunden für eine Schnecke?", a: "Hetzen Sie mich nicht. Sie hat es auch nicht getan.", p: 0 } ] },
    { sagt: "Sagen Sie, gießen Sie von oben oder von unten? Überlegen Sie gut. Danach ordnen wir hier die Menschen ein.",
      antworten: [
        { t: "Von oben. Mit Gefühl.", a: "„Mit Gefühl“ ist kein Winkel. Aber bitte.", p: 5 },
        { t: "In welche Gruppe möchten Sie mich denn?", a: "In die kleine. Bisher bin nur ich drin.", p: 8 },
        { t: "Ich gieße, wie es gerade kommt.", a: "Diese Gruppe trifft sich woanders.", p: -2 } ] },
    { sagt: "Mir ist ein Knopf abgesprungen. Er liegt vermutlich auf Ihrer Seite. Rechtlich ist er damit im Ausland.",
      antworten: [
        { t: "Ich suche ihn und liefere ihn aus.", a: "Formlos genügt. Das ist ein Vertrauensbeweis, falls Sie so etwas sammeln.", p: 8 },
        { t: "Darf ich ihn einpflanzen?", a: "Knöpfe wachsen hier nicht an. Ich habe es 1983 versucht.", p: 6 },
        { t: "Dann gehört er jetzt mir.", a: "So haben Kriege begonnen. Kleine. Mit Nähzeug.", p: -2 } ] },
    { sagt: "Ich habe eine Postkarte vom Meer bekommen. Dort liegt der Sand vollkommen ungeharkt herum.",
      antworten: [
        { t: "Möchten Sie einmal hinfahren?", a: "Mit dem Rechen? Ja. … Sehr gern sogar.", p: 8 },
        { t: "Vielleicht harkt ihn die Flut.", a: "Zweimal täglich. Pünktlich. Das versöhnt mich ein wenig.", p: 7 },
        { t: "Manche Leute mögen das so.", a: "Manche Leute mögen auch Kies.", p: 1 } ] },
    { sagt: "Die Amsel auf dem Dach Ihrer Laube singt seit Montag eine andere Strophe. Es lag kein Änderungsantrag vor.",
      antworten: [
        { t: "Vielleicht ist es ein Entwurf.", a: "Dann erwarte ich ein Wasserzeichen.", p: 6 },
        { t: "Mir gefällt die neue Strophe.", a: "Mir … auch. Der Mittelteil ist mutig.", p: 7 },
        { t: "Ich könnte sie verscheuchen.", a: "Dann wäre ich gezwungen, Sie zu verscheuchen.", p: -3 } ] },
    { sagt: "Sie summen beim Hacken. Ich habe die Melodie aufgeschrieben. Es fehlt ein Schluss.",
      antworten: [
        { t: "Welchen Schluss schlagen Sie vor?", a: "Den ordentlichen. Zurück zum Grundton. Und Hände waschen.", p: 7 },
        { t: "Verzeihung, ich höre damit auf.", a: "Das habe ich nicht verlangt. Ich habe nur den Schluss vermisst.", p: 5 },
        { t: "Ich summe, was ich will.", a: "Ja. Das hört man.", p: -1 } ] },
    { sagt: "Heute vor vierzig Jahren wurde ich Vorsitzende. Es gab eine Gegenstimme. Die war auch von mir. Der Form halber.",
      antworten: [
        { t: "Herzlichen Glückwunsch, Frau Kowalke.", a: "Das hat bisher niemand gesagt. Ich weiß gar nicht, wo ich das eintrage.", p: 9 },
        { t: "Haben Sie die Gegenstimme überzeugt?", a: "Wir arbeiten daran.", p: 7 },
        { t: "Vielleicht wird es Zeit für jemand Neues.", a: "1998 hat das schon einmal jemand gesagt. Er gärtnert jetzt auf einem Balkon.", p: -3 } ] },
    { sagt: "Wolken sind heute keine gemeldet. Trotzdem hängt da eine. Sehen Sie sie? Die rechte. Mit dieser Haltung.",
      antworten: [
        { t: "Sie sieht aus wie ein Schaf.", a: "Wie ein unangemeldetes Schaf.", p: 6 },
        { t: "Sie sieht aus wie ein Aktenordner.", a: "Sie haben ein gutes Auge. Ich sage das nicht oft. Ich zähle mit.", p: 8 },
        { t: "Ich habe zu tun.", a: "Das Schaf offenbar nicht.", p: 0 } ] },
    { sagt: "Ich habe Ihnen eine Mahnung geschrieben und wieder zerrissen. Es war ein Kommafehler darin.",
      antworten: [
        { t: "Ich hätte sie auch mit Fehler genommen.", a: "Das ist sehr anständig. Und völlig ausgeschlossen.", p: 6 },
        { t: "Worum ging es denn?", a: "Das spielt keine Rolle mehr. Der Nebensatz war im Kern falsch.", p: 5 },
        { t: "Soll ich nächstes Mal Korrektur lesen?", a: "Sie dürfen Kommas vorschlagen. Setzen tue ich.", p: 7 } ] },
    { sagt: "Nachts höre ich manchmal das Gemüse wachsen. Es macht ein ganz leises, vorschriftsmäßiges Geräusch.",
      antworten: [
        { t: "Was für ein Geräusch?", a: "„Hm.“ Etwa so. „Hm.“ Sehr beruhigend.", p: 7 },
        { t: "Können Sie sonst nicht schlafen?", a: "Seit das Haus so still ist, nicht immer. Aber hier draußen geht es.", p: 9 },
        { t: "Vielleicht sind das Schnecken.", a: "Jetzt höre ich Schnecken. Vielen Dank.", p: -2 } ] },
    ],
    letzte: [
    { sagt: "Heute Abend also. Ich bin nicht aufgeregt. Ich habe nur den Bleistift dreimal gespitzt.",
      antworten: [
        { t: "Ich freue mich auf Ihren Besuch.", a: "Es ist eine Begehung. Aber ich habe es … gehört.", p: 7 },
        { t: "Soll ich etwas vorbereiten?", a: "Ordnung. Und möglichst keine Überraschungen.", p: 5 },
        { t: "Können wir das nicht ausfallen lassen?", a: "1996 fiel die Begehung aus. Wir sprechen nicht über 1996.", p: -3 } ] },
    { sagt: "Um 18 Uhr also. Ich habe das gute Klemmbrett dabei. Das mit der Feder. Bilden Sie sich nichts darauf ein.",
      antworten: [
        { t: "Ich fühle mich geehrt.", a: "Das sollen Sie auch. Heimlich.", p: 7 },
        { t: "Was macht die Feder?", a: "Klick. Es ist ein sehr befriedigendes Klick.", p: 6 },
        { t: "Ist das alte kaputt?", a: "Das alte ist „in Reserve“. Wie ich mittwochs.", p: 4 } ] },
    { sagt: "Heute wird begangen. Ich habe die Strecke gestern geübt. Vierhundert Schritte. Sie werden zwölf davon nicht mögen.",
      antworten: [
        { t: "Welche zwölf?", a: "Das wüssten Sie wohl gern. Die an der Hecke.", p: 6 },
        { t: "Ich gehe die zwölf mit Ihnen gemeinsam.", a: "Das ist nicht vorgesehen. … Links von mir. Im Gleichschritt.", p: 8 },
        { t: "Können Sie nicht abkürzen?", a: "Abkürzungen sind der Anfang. Danach kommt Kies.", p: -2 } ] },
    { sagt: "Falls es heute Abend streng klingt: Das ist die Stimme fürs Amt. Die andere habe ich auch noch. Irgendwo.",
      antworten: [
        { t: "Ich würde die andere gern einmal hören.", a: "Das war sie eben. Sie haben nicht aufgepasst.", p: 8 },
        { t: "Ich mag die strenge.", a: "Dann haben Sie heute Abend Glück.", p: 6 },
        { t: "Bringen wir es hinter uns.", a: "Vor uns. Hinter uns steht nur die Laube.", p: 0 } ] },
    ],
  },
  aushaenge: {
    mitte: [
    `<p>Betr.: <b>Tropfgeräusche.</b> Gießkannen sind so zu führen, dass das Gießgeräusch als solches erkennbar bleibt.</p>`,
    `<p>Betr.: <b>Gartenzwerge.</b> Die zulässige Höchstzahl beträgt weiterhin null Komma fünf je Parzelle. Halbe Zwerge sind beim Vorstand zu beantragen.</p>`,
    `<p>Betr.: <b>Bienen.</b> Auswärtige Bienen haben sich bis 10 Uhr am Vereinsheim zu melden. Dem ist bisher keine Biene nachgekommen.</p>`,
    `<p>Betr.: <b>Grüßen.</b> Es wird daran erinnert, dass „Moin“ nur vormittags und nur einfach zu verwenden ist. „Moin, moin“ gilt als Ansprache.</p>`,
    `<p>Betr.: <b>Gemüse in Übergröße.</b> Gemäß § 14 b ist der Anbau von Kürbissen über 5 kg <b>ausnahmslos</b> untersagt. Gez. Kowalke. <i>(Das Wort „ausnahmslos“ wurde nachträglich etwas dünner unterstrichen.)</i></p>`,
    `<p>Betr.: <b>Schubkarren.</b> Schubkarren sind nachts mit dem Rad nach Norden abzustellen. Schubkarren, die den Norden nicht finden, sind zu begleiten.</p>`,
    `<p>Betr.: <b>Regenwürmer.</b> Der Bestand wurde neu gezählt. Es sind 4.012. Wer den zwölften vermisst, melde sich bitte. Er ist wohlauf.</p>`,
    `<p>Betr.: <b>Unterhaltungen mit Pflanzen.</b> Diese sind erlaubt, soweit die Pflanze nicht wesentlich antwortet.</p>`,
    `<p>Betr.: <b>Wolken.</b> Schattenwurf durch Wolken ist beim Vorstand anzuzeigen. Formulare liegen im Schatten aus.</p>`,
    `<p>Betr.: <b>Der verschwundene Rechen.</b> Der Vereinsrechen ist wieder da. Er war die ganze Zeit an der Wand. Die Wand wurde ermahnt.</p>`,
    `<p>Betr.: <b>Grillgeruch.</b> Der Geruch von Bratwurst darf die Parzellengrenze nur überschreiten, wenn die Bratwurst folgt.</p>`,
    `<p>Betr.: <b>Maulwürfe.</b> Die Erweiterung des Tunnelnetzes wurde abgelehnt. Der Bescheid wurde in Hügel 3 eingeworfen.</p>`,
    `<p>Betr.: <b>Fundsachen.</b> Gefunden wurden ein Handschuh (links), ein Gummistiefel (links) und eine sehr ordentliche Haarnadel. Die Haarnadel wurde bereits abgeholt. Von mir.</p>`,
    `<p>Betr.: <b>Wettbewerb „Schönster Komposthaufen“.</b> Die Jury konnte sich nicht einigen. Die Jury besteht aus einer Person.</p>`,
    `<p>Betr.: <b>Sonnenblumen.</b> Sonnenblumen haben sich der Sonne zuzuwenden, nicht dem Vorstand. Es war schmeichelhaft, aber unangemessen.</p>`,
    `<p>Betr.: <b>Leises Lachen.</b> Leises Lachen ist ganztägig gestattet. Kichern bedarf der Schriftform.</p>`,
    `<p>Betr.: <b>Vogelscheuchen.</b> Die Vogelscheuche am Vereinsheim wurde versehentlich zweimal zur Mitgliederwerbung eingeladen. Sie hat zugesagt.</p>`,
    `<p>Betr.: <b>Pfützen.</b> Pfützen über 40 cm gelten als Gewässer und sind mit einem Rettungsring auszustatten. Der Rettungsring kann ein Donut sein.</p>`,
    `<p>Betr.: <b>Uhrzeit.</b> Die Vereinsuhr geht drei Minuten vor. Dies ist Absicht. Pünktlichkeit ist keine Obergrenze.</p>`,
    `<p>Betr.: <b>Berichtigung.</b> Im gestrigen Aushang fehlte ein Punkt. Er wird hiermit nachgereicht: <b>.</b></p>`,
    ],
    letzte: [
    `<p>Betr.: <b>Begehung der Parzelle 17.</b> Heute, 18 Uhr. Um festes Schuhwerk und innere Haltung wird gebeten.</p>`,
    `<p>Betr.: <b>Begehung, heute 18 Uhr.</b> Der Weg wurde gefegt, das Klemmbrett geölt. Es besteht kein Grund zur Sorge. Es besteht aber Gelegenheit.</p>`,
    `<p>Betr.: <b>Heutige Begehung der Parzelle 17.</b> Zuschauer sind nicht zugelassen. Ausgenommen ist der Igel. Er hat eine Dauerkarte.</p>`,
    `<p>Betr.: <b>Begehung, 18 Uhr.</b> Mitzubringen sind: eine Parzelle. Der Rest wird gestellt.</p>`,
    ],
  },
};
