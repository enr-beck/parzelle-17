/* Vorrat an Gesprächen und Aushängen. Jede Woche wird daraus neu gezogen, noch nicht Gesehenes zuerst.
   Neue Einträge bitte jeweils AM ENDE einer Liste anfügen: Das Spiel merkt sich die Position der bereits gesehenen.
   p = Beziehungspunkte der Antwort. */
import type { TextPool } from "../types.ts";

export const TEXT_POOL: TextPool = {
  talks: {
    first: [
    { says: "Sie sind also die neue 17. Ihr Vorgänger hat diese Parzelle „naturnah“ geführt. So nennen wir das hier nicht mehr.",
      answers: [
        { t: "Wie nennen Sie es denn?", a: "Ein Verfahren.", p: 5 },
        { t: "Ich lerne die Gartenordnung auswendig.", a: "Welchen Band?", p: 6 },
        { t: "Ein bisschen Wildnis ist doch schön.", a: "Schönheit ist unter „Sonstiges“ geregelt. Ganz hinten.", p: -2 } ] },
    { says: "Sie sind wieder da. Ich hatte Sie bereits aus der Liste gestrichen. Mit Bleistift. Aus Vorsicht.",
      answers: [
        { t: "Aus Vorsicht oder aus Hoffnung?", a: "Aus Bleistift.", p: 6 },
        { t: "Ich habe Sie auch vermisst.", a: "Das habe ich nicht gesagt. Das steht auch nirgends.", p: 5 },
        { t: "Ich dachte, Sie freuen sich.", a: "Freude ist donnerstags.", p: -1 } ] },
    { says: "Neue Woche, alte Brombeeren. Ich habe ihnen im Winter ein Schreiben zugestellt. Sie haben nicht reagiert.",
      answers: [
        { t: "Vielleicht war die Frist zu knapp?", a: "Vierzehn Tage. Wie bei allen.", p: 5 },
        { t: "Dann übernehme ich die Zustellung. Mit der Hacke.", a: "Persönliche Übergabe. Das ist rechtlich am saubersten.", p: 7 },
        { t: "Brombeeren können nicht lesen.", a: "Das ist deren Verantwortung.", p: 1 } ] },
    { says: "Guten Tag. Ich habe Ihren Garten bereits besichtigt. Von hier aus. Seit fünf Uhr.",
      answers: [
        { t: "Um fünf Uhr sieht man doch nichts.", a: "Man sieht das Wesentliche.", p: 5 },
        { t: "Darf ich Ihnen morgen einen Tee bringen?", a: "Kamille. Und ich habe das nicht bestellt.", p: 8 },
        { t: "Haben Sie kein eigenes Hobby?", a: "Doch. Sie stehen gerade darin.", p: 0 } ] },
    ],
    middle: [
    { says: "Ihre Gießkanne quietscht. Ich sage das ohne Wertung. Ich habe es lediglich notiert.",
      answers: [
        { t: "Ich öle sie noch heute.", a: "Außerhalb der Mittagsruhe, nehme ich an.", p: 5 },
        { t: "In welcher Tonlage?", a: "Fis. Es ist … ein recht sauberes Fis.", p: 6 },
        { t: "Notieren Sie eigentlich alles?", a: "Diese Frage auch.", p: 0 } ] },
    { says: "Ein Igel hat die Parzelle 9 betreten. Ohne Antrag. Ich beobachte den Vorgang seit Dienstag.",
      answers: [
        { t: "Hat er wenigstens gegrüßt?", a: "Er hat genickt. Das lasse ich als Gruß gelten.", p: 6 },
        { t: "Soll ich ihn vertreiben?", a: "Unterstehen Sie sich. Er heißt Herr Lehmann.", p: 1 },
        { t: "Ich stelle ihm Wasser hin.", a: "Flache Schale. Zimmerwarm. Von mir wissen Sie das nicht.", p: 7 } ] },
    { says: "In der Satzung von 1974 steht, Beete seien „mit Freude“ zu bestellen. Der Halbsatz ist nie gestrichen worden. Ich habe es mehrfach beantragt.",
      answers: [
        { t: "Freuen Sie sich denn nie?", a: "Donnerstags. Kurz.", p: 5 },
        { t: "Dann freue ich mich vorschriftsmäßig.", a: "In angemessener Lautstärke, bitte.", p: 6 },
        { t: "Ich stimme für die Streichung.", a: "Sie … haben noch kein Stimmrecht. Schade eigentlich.", p: 3 } ] },
    { says: "Mein verstorbener Mann hat die Hecke immer mit der Nagelschere nachgearbeitet. Man hat es nicht gesehen. Aber man hat es gewusst.",
      answers: [
        { t: "Er klingt sorgfältig.", a: "Das war er. Er hatte eine eigene Wasserwaage. Für den Urlaub.", p: 8 },
        { t: "Das ist auch eine Form von Liebe.", a: "Es ist eine Form von Heckenpflege. Aber … ja.", p: 9 },
        { t: "Mit einer Nagelschere? Ernsthaft?", a: "Ernsthaft. Es gibt hier keinen anderen Modus.", p: -3 } ] },
    { says: "Ich backe sonnabends einen Marmorkuchen. Zwölf Stücke. Ich esse eines. Über den Verbleib der übrigen elf führt der Verein keine Akte.",
      answers: [
        { t: "Das klingt nach viel Kuchen für eine Person.", a: "Rechnerisch ist das korrekt. Ich stelle ein Stück auf den Zaun. Versehentlich.", p: 8 },
        { t: "Wer isst die anderen elf?", a: "Herr Lehmann nimmt zwei.", p: 6 },
        { t: "Ist Kuchen hier genehmigt?", a: "Von mir. 1988.", p: 5 } ] },
    { says: "Ich habe den Regenmesser geeicht. Gestern sind 4,2 Millimeter gefallen. Genehmigt waren vier.",
      answers: [
        { t: "Was passiert mit den 0,2 Millimetern?", a: "Die werden im August verrechnet.", p: 6 },
        { t: "Haben Sie den Regen verwarnt?", a: "Mündlich.", p: 6 },
        { t: "Es ist doch nur Wetter.", a: "Nur Wetter. So reden Leute ohne Regenmesser.", p: -2 } ] },
    { says: "Herr Lehmann, der Igel, war heute Nacht wieder unterwegs. Ohne Licht.",
      answers: [
        { t: "Soll ich ihm einen Reflektor basteln?", a: "Gelb. Nicht orange. Orange macht ihn blass.", p: 8 },
        { t: "Igel brauchen kein Licht.", a: "Das hat mein Mann auch immer gesagt. Kurz vor dem Rechen.", p: 3 },
        { t: "Zeigen Sie ihn doch an.", a: "Ich zeige niemanden an, der schnauft.", p: -1 } ] },
    { says: "Früher hatten wir einen Vereinschor. Vier Stimmen. Alle meine.",
      answers: [
        { t: "Was haben Sie gesungen?", a: "Die Gartenordnung. Paragraf 3 hat einen sehr schönen Refrain.", p: 7 },
        { t: "Singen Sie mir etwas vor?", a: "Nein. … Vielleicht im Herbst. Mit dem Rücken zu Ihnen.", p: 8 },
        { t: "Ein Glück, dass das vorbei ist.", a: "Ich habe absolutes Gehör. Auch für so etwas.", p: -3 } ] },
    { says: "Ihre Schuhe hinterlassen Abdrücke. Größe neununddreißig bis dreiundvierzig. Ich grenze es noch ein.",
      answers: [
        { t: "Ich gehe künftig auf Zehenspitzen.", a: "Dann fehlen mir die Fersen.", p: 5 },
        { t: "Führen Sie eine Fußspurenkartei?", a: "Zwei Schubladen. Die Amseln haben eine eigene.", p: 7 },
        { t: "Das ist mir etwas unheimlich.", a: "Mir auch. Der linke zeigt nach innen.", p: 2 } ] },
    { says: "Jemand hat am Vereinsheim ein Herz in den Tisch geritzt. Ich habe es ausgemessen. Es ist nicht symmetrisch.",
      answers: [
        { t: "Liebe ist selten symmetrisch.", a: "Notieren Sie das bitte nicht. Ich habe es mir schon gemerkt.", p: 8 },
        { t: "Wissen Sie, wer es war?", a: "„H. und I., 1979“. Ich habe einen Verdacht. Ich heiße Ingrid.", p: 9 },
        { t: "Den Tisch sollte man abschleifen.", a: "Unterstehen Sie sich. … Aus Gründen des Denkmalschutzes.", p: -2 } ] },
    { says: "Ich habe heute eine Schnecke über die Grundstücksgrenze begleitet. Das hat zwei Stunden gedauert.",
      answers: [
        { t: "Worüber haben Sie gesprochen?", a: "Über Grenzen. Sie war recht verständig.", p: 7 },
        { t: "Hätten Sie sie nicht tragen können?", a: "Ohne ihr Einverständnis?", p: 4 },
        { t: "Zwei Stunden für eine Schnecke?", a: "Hetzen Sie mich nicht. Sie hat es auch nicht getan.", p: 0 } ] },
    { says: "Sagen Sie, gießen Sie von oben oder von unten? Überlegen Sie gut. Danach ordnen wir hier die Menschen ein.",
      answers: [
        { t: "Von oben. Mit Gefühl.", a: "„Mit Gefühl“ ist kein Winkel. Aber bitte.", p: 5 },
        { t: "In welche Gruppe möchten Sie mich denn?", a: "In die kleine. Bisher bin nur ich drin.", p: 8 },
        { t: "Ich gieße, wie es gerade kommt.", a: "Diese Gruppe trifft sich woanders.", p: -2 } ] },
    { says: "Mir ist ein Knopf abgesprungen. Er liegt vermutlich auf Ihrer Seite. Rechtlich ist er damit im Ausland.",
      answers: [
        { t: "Ich suche ihn und liefere ihn aus.", a: "Formlos genügt. Das ist ein Vertrauensbeweis, falls Sie so etwas sammeln.", p: 8 },
        { t: "Darf ich ihn einpflanzen?", a: "Knöpfe wachsen hier nicht an. Ich habe es 1983 versucht.", p: 6 },
        { t: "Dann gehört er jetzt mir.", a: "So haben Kriege begonnen. Kleine. Mit Nähzeug.", p: -2 } ] },
    { says: "Ich habe eine Postkarte vom Meer bekommen. Dort liegt der Sand vollkommen ungeharkt herum.",
      answers: [
        { t: "Möchten Sie einmal hinfahren?", a: "Mit dem Rechen? Ja. … Sehr gern sogar.", p: 8 },
        { t: "Vielleicht harkt ihn die Flut.", a: "Zweimal täglich. Pünktlich. Das versöhnt mich ein wenig.", p: 7 },
        { t: "Manche Leute mögen das so.", a: "Manche Leute mögen auch Kies.", p: 1 } ] },
    { says: "Die Amsel auf dem Dach Ihrer Laube singt seit Montag eine andere Strophe. Es lag kein Änderungsantrag vor.",
      answers: [
        { t: "Vielleicht ist es ein Entwurf.", a: "Dann erwarte ich ein Wasserzeichen.", p: 6 },
        { t: "Mir gefällt die neue Strophe.", a: "Mir … auch. Der Mittelteil ist mutig.", p: 7 },
        { t: "Ich könnte sie verscheuchen.", a: "Dann wäre ich gezwungen, Sie zu verscheuchen.", p: -3 } ] },
    { says: "Sie summen beim Hacken. Ich habe die Melodie aufgeschrieben. Es fehlt ein Schluss.",
      answers: [
        { t: "Welchen Schluss schlagen Sie vor?", a: "Den ordentlichen. Zurück zum Grundton. Und Hände waschen.", p: 7 },
        { t: "Verzeihung, ich höre damit auf.", a: "Das habe ich nicht verlangt. Ich habe nur den Schluss vermisst.", p: 5 },
        { t: "Ich summe, was ich will.", a: "Ja. Das hört man.", p: -1 } ] },
    { says: "Heute vor vierzig Jahren wurde ich Vorsitzende. Es gab eine Gegenstimme. Die war auch von mir. Der Form halber.",
      answers: [
        { t: "Herzlichen Glückwunsch, Frau Kowalke.", a: "Das hat bisher niemand gesagt. Ich weiß gar nicht, wo ich das eintrage.", p: 9 },
        { t: "Haben Sie die Gegenstimme überzeugt?", a: "Wir arbeiten daran.", p: 7 },
        { t: "Vielleicht wird es Zeit für jemand Neues.", a: "1998 hat das schon einmal jemand gesagt. Er gärtnert jetzt auf einem Balkon.", p: -3 } ] },
    { says: "Wolken sind heute keine gemeldet. Trotzdem hängt da eine. Sehen Sie sie? Die rechte. Mit dieser Haltung.",
      answers: [
        { t: "Sie sieht aus wie ein Schaf.", a: "Wie ein unangemeldetes Schaf.", p: 6 },
        { t: "Sie sieht aus wie ein Aktenordner.", a: "Sie haben ein gutes Auge. Ich sage das nicht oft. Ich zähle mit.", p: 8 },
        { t: "Ich habe zu tun.", a: "Das Schaf offenbar nicht.", p: 0 } ] },
    { says: "Ich habe Ihnen eine Mahnung geschrieben und wieder zerrissen. Es war ein Kommafehler darin.",
      answers: [
        { t: "Ich hätte sie auch mit Fehler genommen.", a: "Das ist sehr anständig. Und völlig ausgeschlossen.", p: 6 },
        { t: "Worum ging es denn?", a: "Das spielt keine Rolle mehr. Der Nebensatz war im Kern falsch.", p: 5 },
        { t: "Soll ich nächstes Mal Korrektur lesen?", a: "Sie dürfen Kommas vorschlagen. Setzen tue ich.", p: 7 } ] },
    { says: "Nachts höre ich manchmal das Gemüse wachsen. Es macht ein ganz leises, vorschriftsmäßiges Geräusch.",
      answers: [
        { t: "Was für ein Geräusch?", a: "„Hm.“ Etwa so. „Hm.“ Sehr beruhigend.", p: 7 },
        { t: "Können Sie sonst nicht schlafen?", a: "Seit das Haus so still ist, nicht immer. Aber hier draußen geht es.", p: 9 },
        { t: "Vielleicht sind das Schnecken.", a: "Jetzt höre ich Schnecken. Vielen Dank.", p: -2 } ] },
    { says: "Der Igel ist übrigens schon der vierte Herr Lehmann. Das Amt bleibt, nur der Igel wechselt.",
      answers: [
        { t: "Wer war der erste?", a: "Den hat mein Mann benannt. Nach seinem Abteilungsleiter. Er schnaufte genauso und kam auch immer erst nach Feierabend.", p: 8 },
        { t: "Wird er gewählt?", a: "Er wird vorgefunden. Das ist das ältere Verfahren.", p: 6 },
        { t: "Dann ist er ja ersetzbar.", a: "Das sind wir alle. Man sagt es nur nicht beim Frühstück.", p: -2 } ] },
    { says: "Mein Mann hat 1987 einen Schuppen gebaut. Ohne Genehmigung. Ich habe ihn nachträglich genehmigt. Nachts. Mit der Taschenlampe.",
      answers: [
        { t: "Das nenne ich einen Liebesbrief.", a: "Es war ein Bauantrag. Zwei Seiten. Er hat ihn sich trotzdem eingerahmt.", p: 9 },
        { t: "Dann geht so etwas also doch?", a: "Mit Formular geht alles. Ohne Formular ist es Romantik.", p: 7 },
        { t: "Das war Amtsmissbrauch.", a: "Ja. Mein einziger. Ich habe ihn sehr genossen.", p: 2 } ] },
    { says: "Dienstags um sechzehn Uhr habe ich nie Termine. Seit Jahren nicht. Falls Sie einmal einen brauchen: nicht dienstags um sechzehn Uhr.",
      answers: [
        { t: "Was machen Sie da?", a: "Vorlesen. Also: lesen. Laut. In eine bestimmte Richtung.", p: 8 },
        { t: "Ich merke es mir.", a: "Danke. Bisher haben alle „warum“ gesagt. Ich hätte mir eine Antwort ausdenken müssen.", p: 7 },
        { t: "Also genau dann, wenn ich könnte.", a: "Ja. Das haben Dienstage so an sich.", p: -1 } ] },
    { says: "Alle Parzellen werden geprüft. Nur meine nicht. Ich habe mir 1994 einen Termin angeboten, aber ich war verhindert.",
      answers: [
        { t: "Soll ich einmal nachsehen?", a: "Bei mir? Sie? … Ich müsste vorher fegen. Den Rasen.", p: 8 },
        { t: "Sie bestehen doch bestimmt.", a: "Das sagen alle, die nicht geprüft werden. Ich sage es auch.", p: 6 },
        { t: "Das ist aber praktisch.", a: "Es ist einsam. Aber praktisch, ja.", p: 0 } ] },
    { says: "Im Verein gilt das Sie. 1981 wurde das Du beantragt. Der Antrag liegt in meiner Schublade. Ziemlich weit oben.",
      answers: [
        { t: "Wer hat ihn gestellt?", a: "Das ist vertraulich. Die Handschrift ist sehr ordentlich. Es ist meine.", p: 8 },
        { t: "Man soll nichts überstürzen.", a: "Eben. Fünfundvierzig Jahre sind für einen Antrag kein Alter.", p: 7 },
        { t: "Dann entscheiden Sie ihn halt.", a: "„Halt“. So wird im Verein seit 1974 nichts entschieden.", p: -1 } ] },
    { says: "Ich habe heute früh einen Regenbogen gesehen. Sechs Farben. Die siebte war vermutlich krankgemeldet.",
      answers: [
        { t: "Welche hat gefehlt?", a: "Indigo. Das ist aber auch keine Farbe, das ist eine Behauptung.", p: 7 },
        { t: "Haben Sie sich trotzdem gefreut?", a: "Zu sechs Siebteln.", p: 7 },
        { t: "Den darf man nicht so genau nehmen.", a: "Dann ist es kein Regenbogen, dann ist es nasses Licht.", p: -1 } ] },
    { says: "Auf Parzelle 4 wurde gelacht. Um halb neun. Ich habe nachgesehen, es gab einen Grund. Der Vorgang ist geschlossen.",
      answers: [
        { t: "Was war denn der Grund?", a: "Ein Hut im Teich. Es war nicht mein Hut. Sonst wäre es kein Grund gewesen.", p: 6 },
        { t: "Haben Sie mitgelacht?", a: "Einmal. Nach innen. Das ist nicht meldepflichtig.", p: 8 },
        { t: "Darf man das nicht?", a: "Man darf. Aber doch nicht einfach so.", p: 1 } ] },
    { says: "Ich habe meinen Bleistift gewogen. Vier Gramm. Im Frühjahr waren es noch sechs. Zwei Gramm sind also Protokoll.",
      answers: [
        { t: "Und wie viel davon ist über mich?", a: "Ein halbes Gramm. Das ist mehr, als die Neun in zehn Jahren geschafft hat.", p: 8 },
        { t: "Kaufen Sie doch einen neuen.", a: "Er ist eingeschrieben. Im doppelten Sinne.", p: 4 },
        { t: "Sie brauchen wirklich Urlaub.", a: "Ich hatte Urlaub. 1997. Es hat geregnet und niemand hat es gemessen.", p: -1 } ] },
    { says: "Heute hat mich jemand auf dem Weg gegrüßt und dabei den Hut gezogen. Ich musste mich kurz an der Hecke festhalten.",
      answers: [
        { t: "Das würde ich auch gern tun.", a: "Sie tragen einen Strohhut. Der zählt halb. Aber die Absicht wird vermerkt.", p: 7 },
        { t: "Wer war es denn?", a: "Der Wind, wie sich herausstellte. Der Hut kam allein.", p: 6 },
        { t: "Hüte sind doch altmodisch.", a: "Das bin ich auch. Wir haben uns gut verstanden.", p: 0 } ] },
    { says: "Ich lese gerade einen Kriminalroman. Auf Seite 40 betritt jemand ein Beet mit Straßenschuhen. Ich weiß jetzt, wer der Täter ist.",
      answers: [
        { t: "Und wenn es der Gärtner war?", a: "Ein Gärtner trägt keine Straßenschuhe. Das ist ja gerade das Entlastende.", p: 7 },
        { t: "Lesen Sie mir einmal vor?", a: "Dienstags lese ich schon jemandem vor. Er ist ein sehr aufmerksamer Zuhörer. Rund, aber aufmerksam.", p: 8 },
        { t: "Verraten Sie bitte nichts.", a: "Das habe ich soeben getan. Ich nehme es zurück. Vergessen Sie Seite 40.", p: 3 } ] },
    { says: "Der Wasserhahn am Weg tropft. Neunzehn Tropfen in der Minute. Vor einer Woche waren es achtzehn. Er wird leichtsinnig.",
      answers: [
        { t: "Ich ziehe ihn fest.", a: "Eine Vierteldrehung. Nicht mehr. Er soll sich nicht schämen.", p: 7 },
        { t: "Vielleicht wird er nur älter.", a: "Dann hat er mein Verständnis. Trotzdem neunzehn.", p: 6 },
        { t: "Neunzehn Tropfen sind doch nichts.", a: "Sagen Sie das einmal dem zwanzigsten.", p: -1 } ] },
    { says: "Ich habe Ihre Laube heute von der Seite betrachtet. Sie hat ein freundliches Profil. Das ist mir vorher nie aufgefallen.",
      answers: [
        { t: "Von Ihrer Seite aus?", a: "Von meiner Seite aus. Ja. Man muss dafür ein wenig näher an den Zaun treten.", p: 8 },
        { t: "Kommen Sie doch einmal herein.", a: "Ich sprach vom Profil. Hinein sieht man da nicht. … Leider.", p: 7 },
        { t: "Das Dach ist undicht.", a: "Das sagt man nicht über jemanden, der gerade gelobt wird.", p: 0 } ] },
    { says: "Ich habe ausgerechnet, wie oft ich in meinem Leben „Mhm“ gesagt habe. Es ist eine fünfstellige Zahl.",
      answers: [
        { t: "Mhm.", a: "… Das war sehr sauber ausgeführt. Mit kurzem Anlauf.", p: 8 },
        { t: "Und was bedeutet es?", a: "Je nach Betonung „ja“, „nein“ oder „Ihre Hecke“.", p: 7 },
        { t: "Reden Sie doch in ganzen Sätzen.", a: "Ganze Sätze hebe ich mir für Abmahnungen auf.", p: -1 } ] },
    { says: "Ein Kind hat mich heute gefragt, ob ich hier die Königin bin. Ich habe die Satzung konsultiert. Es steht nichts dagegen.",
      answers: [
        { t: "Dann verneige ich mich.", a: "Nur leicht. Sonst sieht man den Hut von oben, und er sitzt schief.", p: 8 },
        { t: "Was haben Sie dem Kind gesagt?", a: "„Kommissarisch.“ Es war zufrieden.", p: 7 },
        { t: "Sie sind die Vorsitzende.", a: "Danke. Ich hatte es für einen Vormittag vergessen. Es war ein schöner Vormittag.", p: 2 } ] },
    { says: "Es gibt zwei Sorten Menschen. Die einen rollen den Schlauch auf. Die anderen haben einen Schlauch gehabt.",
      answers: [
        { t: "Ich rolle ihn auf.", a: "Links- oder rechtsherum? Nein, sagen Sie nichts. Ich möchte noch ein wenig hoffen.", p: 6 },
        { t: "Ich habe eine Gießkanne.", a: "Eine dritte Sorte. Ich muss die Kartei erweitern.", p: 7 },
        { t: "Es gibt auch Wichtigeres.", a: "Ja. Das liegt dann aber auch irgendwo herum.", p: -2 } ] },
    { says: "Der Briefträger bringt mir seit Jahren dieselben drei Prospekte. Heute waren es zwei. Ich mache mir Gedanken.",
      answers: [
        { t: "Um den Prospekt?", a: "Um den Briefträger. Der dritte war immer der mit den Gartenmöbeln. Er weiß, dass ich ihn mag.", p: 8 },
        { t: "Ich könnte Ihnen etwas schreiben.", a: "Mit Absender? Dann müsste ich antworten. … Ich hätte Briefpapier.", p: 9 },
        { t: "Weniger Papier ist doch gut.", a: "Für die Bäume. Ich bin aber kein Baum.", p: 0 } ] },
    { says: "Ich habe versucht, einen Nachmittag lang nichts zu notieren. Nach elf Minuten habe ich notiert, wie es läuft.",
      answers: [
        { t: "Elf Minuten sind ein Anfang.", a: "Es waren zehn. Die elfte habe ich für das Protokoll gebraucht.", p: 7 },
        { t: "Und wie lief es?", a: "„Unruhig.“ Doppelt unterstrichen. Die zweite Linie hat gutgetan.", p: 6 },
        { t: "Das ist doch keine Leistung.", a: "Versuchen Sie es einmal. Ich stoppe die Zeit.", p: -1 } ] },
    { says: "Haben Sie schon einmal einer Tomate beim Rotwerden zugesehen? Man muss sehr diskret sein. Sie merkt es.",
      answers: [
        { t: "Wohin sehen Sie dann?", a: "Auf den Salat daneben. Und nur aus dem Augenwinkel hinüber.", p: 7 },
        { t: "Vielleicht wird sie Ihretwegen rot.", a: "So etwas hat zuletzt 1978 jemand zu mir gesagt. Auf einem Vereinsfest. Er hatte ein Taschenmesser dabei.", p: 9 },
        { t: "Das macht die Sonne.", a: "Sie nehmen den Dingen gern das Geheimnis, nicht wahr?", p: -2 } ] },
    { says: "Ich habe gestern bei Ihnen Licht gesehen. In der Laube. Um 21 Uhr 14. Es sah nach jemandem aus, der noch da ist.",
      answers: [
        { t: "Hat Sie das gestört?", a: "Nein. Im Gegenteil. Ich habe meines auch noch angelassen. Bis 21 Uhr 30.", p: 9 },
        { t: "Ich habe die Satzung gelesen.", a: "Welchen Teil? … Nein, verraten Sie es nicht. Ich möchte es mir vorstellen.", p: 7 },
        { t: "Beobachten Sie mich abends?", a: "Ich beobachte den Weg. Ihr Fenster steht ihm nur im Weg.", p: 0 } ] },
    { says: "Am Vereinsheim fehlt eine Dachpfanne. Man sieht dort jetzt ein kleines Stück Himmel. Es ist nicht einmal quadratisch.",
      answers: [
        { t: "Vielleicht lässt man es so.", a: "Ein ständiger Himmel. Im Vereinsheim. … Ich setze es auf die Tagesordnung. Ganz unten, wo es ruhig ist.", p: 8 },
        { t: "Ich habe noch eine Dachpfanne.", a: "Farbton? „Rot“ ist keine Antwort. Es gibt elf Rot.", p: 5 },
        { t: "Dann regnet es hinein.", a: "Es regnet auf Tagesordnungspunkt drei. Der war ohnehin strittig.", p: 3 } ] },
    { says: "Ich habe das Wort „gemütlich“ in unserer Satzung gesucht. Es kommt nicht vor. „Gemüse“ kommt 114-mal vor.",
      answers: [
        { t: "Alphabetisch sind die beiden Nachbarn.", a: "Das ist mir nie aufgefallen. Sie stehen Wand an Wand. Und reden nicht miteinander.", p: 8 },
        { t: "Beantragen wir es?", a: "„Wir.“ … Ich müsste erst nachsehen, ob es dafür ein Formular gibt.", p: 8 },
        { t: "Mir reicht das Gemüse.", a: "Mir auch. Das war ja gerade der Befund.", p: 1 } ] },
    { says: "Auf meiner Wiese stehen neunhundertzwölf Gänseblümchen. Gestern waren es neunhundertelf. Ich habe die Neue begrüßt.",
      answers: [
        { t: "Wie heißt sie?", a: "912. Sie hat sich noch nicht dazu geäußert.", p: 6 },
        { t: "Darf man eines pflücken?", a: "Dann stimmt die Liste nicht mehr. … Eines. Ich zähle solange woanders hin.", p: 8 },
        { t: "Bei mir wächst auch etwas Neues.", a: "Ja. Ich habe es gesehen. Es heißt Giersch, und ich begrüße es nicht.", p: 0 } ] },
    ],
    last: [
    { says: "Heute Abend also. Ich bin nicht aufgeregt. Ich habe nur den Bleistift dreimal gespitzt.",
      answers: [
        { t: "Ich freue mich auf Ihren Besuch.", a: "Es ist eine Begehung. Aber ich habe es … gehört.", p: 7 },
        { t: "Soll ich etwas vorbereiten?", a: "Ordnung. Und möglichst keine Überraschungen.", p: 5 },
        { t: "Können wir das nicht ausfallen lassen?", a: "1996 fiel die Begehung aus. Wir sprechen nicht über 1996.", p: -3 } ] },
    { says: "Um 18 Uhr also. Ich habe das gute Klemmbrett dabei. Das mit der Feder. Bilden Sie sich nichts darauf ein.",
      answers: [
        { t: "Ich fühle mich geehrt.", a: "Das sollen Sie auch. Heimlich.", p: 7 },
        { t: "Was macht die Feder?", a: "Klick. Es ist ein sehr befriedigendes Klick.", p: 6 },
        { t: "Ist das alte kaputt?", a: "Das alte ist „in Reserve“. Wie ich mittwochs.", p: 4 } ] },
    { says: "Heute wird begangen. Ich habe die Strecke gestern geübt. Vierhundert Schritte. Sie werden zwölf davon nicht mögen.",
      answers: [
        { t: "Welche zwölf?", a: "Das wüssten Sie wohl gern. Die an der Hecke.", p: 6 },
        { t: "Ich gehe die zwölf mit Ihnen gemeinsam.", a: "Das ist nicht vorgesehen. … Links von mir. Im Gleichschritt.", p: 8 },
        { t: "Können Sie nicht abkürzen?", a: "Abkürzungen sind der Anfang. Danach kommt Kies.", p: -2 } ] },
    { says: "Falls es heute Abend streng klingt: Das ist die Stimme fürs Amt. Die andere habe ich auch noch. Irgendwo.",
      answers: [
        { t: "Ich würde die andere gern einmal hören.", a: "Das war sie eben. Sie haben nicht aufgepasst.", p: 8 },
        { t: "Ich mag die strenge.", a: "Dann haben Sie heute Abend Glück.", p: 6 },
        { t: "Bringen wir es hinter uns.", a: "Vor uns. Hinter uns steht nur die Laube.", p: 0 } ] },
    { says: "Ich habe mir für heute Abend drei strenge Sätze zurechtgelegt. Zwei davon möchte ich nicht brauchen.",
      answers: [
        { t: "Und den dritten?", a: "„Guten Abend.“ Den kann ich sehr streng.", p: 8 },
        { t: "Ich gebe mein Bestes.", a: "Das habe ich gesehen. Ich sehe es ja die ganze Woche.", p: 7 },
        { t: "Drohen Sie mir?", a: "Ich übe. Das klingt von außen ähnlich.", p: -1 } ] },
    { says: "Achtzehn Uhr. Falls es regnet, findet die Begehung unter einem Schirm statt. Ich habe einen. Er reicht für anderthalb Personen.",
      answers: [
        { t: "Ich nehme die halbe.", a: "Dann wird Ihnen links die Schulter nass. Ich könnte das Klemmbrett darüberhalten.", p: 9 },
        { t: "Es ist kein Regen gemeldet.", a: "Es war auch keiner gemeldet, als ich den Schirm gekauft habe.", p: 5 },
        { t: "Dann bleibe ich drinnen.", a: "Die Hecke bleibt draußen. Nehmen Sie sich ein Beispiel.", p: -1 } ] },
    { says: "Heute Abend schaue ich zuerst auf die Hecke. Ich sage Ihnen das, obwohl ich es nicht sagen dürfte. Es ist mir so herausgerutscht.",
      answers: [
        { t: "Ich habe nichts gehört.", a: "Vorbildlich. Ich habe auch nichts gesagt. Zuerst die Hecke.", p: 8 },
        { t: "Danke für den Hinweis.", a: "Das war kein Hinweis. Das war ein Husten mit Wörtern.", p: 7 },
        { t: "Das machen Sie doch jedes Mal.", a: "Ja. Aber heute habe ich es Ihnen erzählt.", p: 3 } ] },
    { says: "Wissen Sie, was mir an Begehungen gefällt? Man geht nebeneinander und hat einen Grund dafür.",
      answers: [
        { t: "Man bräuchte gar keinen Grund.", a: "Das sagen Sie so. Ich trage ihn trotzdem ein. Zur Sicherheit.", p: 9 },
        { t: "Und das Klemmbrett.", a: "Und das Klemmbrett. Man wüsste sonst nicht, wohin mit den Händen.", p: 7 },
        { t: "Mir gefällt, wenn sie vorbei sind.", a: "Dann gehen wir heute langsam.", p: -1 } ] },
    ],
  },
  notices: {
    middle: [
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
    `<p>Betr.: <b>Heckenvögel.</b> Das Nisten in der Hecke ist gestattet, sofern die Hecke dadurch nicht über 1,25 m gerät. Hohe Vögel werden gebeten, sich zu setzen.</p>`,
    `<p>Betr.: <b>Schlüssel.</b> Der Schlüssel zum Vereinsheim hängt am Haken. Der Schlüssel zum Haken wird noch gesucht.</p>`,
    `<p>Betr.: <b>Gießwasser.</b> Gießwasser ist nach Gebrauch nicht zurückzugeben. Dies hat sich so eingespielt.</p>`,
    `<p>Betr.: <b>Tor.</b> Das Tor quietscht beim Öffnen in einem höheren Ton als beim Schließen. Es wurde beschlossen, dies als Begrüßung zu werten.</p>`,
    `<p>Betr.: <b>Schmetterlinge.</b> Der Überflug ist genehmigt. Um eine nachvollziehbare Flugrichtung wird gebeten.</p>`,
    `<p>Betr.: <b>Namensschilder.</b> Pflanzen sind auf Verlangen zu beschildern. Die Pflanze muss den Namen nicht tragen, wenn sie nicht möchte.</p>`,
    `<p>Betr.: <b>Kaffeeduft.</b> Der Kaffeeduft am Donnerstagmorgen konnte keiner Parzelle zugeordnet werden. Er wird bei Gelegenheit gern noch einmal untersucht.</p>`,
    `<p>Betr.: <b>Nacktschnecken.</b> Die Bekleidungsvorschrift wurde fallen gelassen. Es fand sich niemand, der sie zustellen wollte.</p>`,
    `<p>Betr.: <b>Protokoll.</b> Im Protokoll der letzten Sitzung wurde „einstimmig“ gestrichen und durch „ich“ ersetzt.</p>`,
    `<p>Betr.: <b>Zucchini.</b> Das Abstellen von Zucchini vor fremden Lauben gilt ab dem dritten Stück als Umzug.</p>`,
    `<p>Betr.: <b>Hängematten.</b> Hängematten sind zulässig, wenn die darin liegende Person jederzeit den Eindruck erweckt, gleich aufzustehen.</p>`,
    `<p>Betr.: <b>Mond.</b> Bei Vollmond ist die Außenbeleuchtung zu löschen. Doppelte Beleuchtung ist unwirtschaftlich.</p>`,
    `<p>Betr.: <b>Pfeifen im Garten.</b> Das Pfeifen ist bis einschließlich G-Dur gestattet. Moll bedarf eines Anlasses.</p>`,
    `<p>Betr.: <b>Efeu.</b> Der Efeu am Vereinsheim hat Fenster 2 erreicht und wurde gebeten, dort anzuklopfen.</p>`,
    `<p>Betr.: <b>Vereinsfahne.</b> Die Fahne hängt auf halber Höhe. Es besteht kein Anlass zur Trauer. Das Seil klemmt.</p>`,
    `<p>Betr.: <b>Laubfall.</b> Ein einzelnes Blatt ist gestern unangekündigt gefallen. Es wird um Zeugen gebeten.</p>`,
    `<p>Betr.: <b>Vorgärten.</b> Die Bezeichnung „Vorgarten“ ist irreführend, da kein Hauptgarten nachgewiesen werden konnte. Der Vorgang ruht.</p>`,
    `<p>Betr.: <b>Libellen.</b> Das Stehen in der Luft ist kein Parken. Die Vorsitzende hat sich geirrt und bittet die Libelle um Entschuldigung.</p>`,
    `<p>Betr.: <b>Marmorkuchen.</b> Auf einem Zaunpfahl nahe der Parzelle 17 wurde ein Stück Marmorkuchen gefunden. Der Finder darf es behalten. Er weiß, wer er ist.</p>`,
    `<p>Betr.: <b>Aushänge.</b> Dieser Aushang dient der Übung. Bitte gehen Sie weiter. Danke, das war sehr ordentlich.</p>`,
    `<p>Betr.: <b>Fernweh.</b> Fernweh ist an der Pforte abzugeben und kann beim Verlassen der Anlage wieder mitgenommen werden.</p>`,
    `<p>Betr.: <b>Stille.</b> Am Mittwoch war es zwischen 14:10 und 14:12 Uhr vollkommen still. Der Vorstand bedankt sich bei allen Beteiligten.</p>`,
    ],
    last: [
    `<p>Betr.: <b>Begehung der Parzelle 17.</b> Heute, 18 Uhr. Um festes Schuhwerk und innere Haltung wird gebeten.</p>`,
    `<p>Betr.: <b>Begehung, heute 18 Uhr.</b> Der Weg wurde gefegt, das Klemmbrett geölt. Es besteht kein Grund zur Sorge. Es besteht aber Gelegenheit.</p>`,
    `<p>Betr.: <b>Heutige Begehung der Parzelle 17.</b> Zuschauer sind nicht zugelassen. Ausgenommen ist der Igel. Er hat eine Dauerkarte.</p>`,
    `<p>Betr.: <b>Begehung, 18 Uhr.</b> Mitzubringen sind: eine Parzelle. Der Rest wird gestellt.</p>`,
    `<p>Betr.: <b>Begehung, heute 18 Uhr.</b> Das Wetter wurde schriftlich informiert. Eine Antwort steht aus, es wird aber mit Entgegenkommen gerechnet.</p>`,
    `<p>Betr.: <b>Begehung der Parzelle 17, heute.</b> Die Vorsitzende bittet, von Blumen abzusehen. Außer sie wachsen dort.</p>`,
    `<p>Betr.: <b>Begehung, 18 Uhr.</b> Der Bleistift ist gespitzt, der Radiergummi liegt bereit. Beides ist als Zeichen guten Willens zu verstehen.</p>`,
    `<p>Betr.: <b>Heute, 18 Uhr.</b> Die Begehung findet statt. Das ist keine Drohung, das ist eine Verabredung mit Paragrafen.</p>`,
    ],
  },
  /* Aushänge mit Wirkung, Kennungen wie in balance.ts. Was genau gilt, ergänzt UI.noticeEffects */
  noticeEffects: {
    rain: [
    `<p>Betr.: <b>Regen, genehmigt.</b> Dem Antrag des Himmels vom Vorabend wurde stattgegeben. Die Hecke hat davon erfahren und macht es sich zunutze.</p>`,
    `<p>Betr.: <b>Niederschlag.</b> Es hat geregnet, und zwar auf alle Parzellen gleich. Der Vorstand hat selten eine so gerechte Verteilung gesehen. Die Hecke nahm doppelt.</p>`,
    ],
    openDay: [
    `<p>Betr.: <b>Tag der offenen Pforte.</b> Die Pforte steht heute offen. Auswärtige sind an ihrer Begeisterung zu erkennen und zahlen entsprechend.</p>`,
    `<p>Betr.: <b>Besucher.</b> Heute besichtigt ein Kegelverein die Anlage. Er hält jedes Radieschen für eine Rarität. Es wird gebeten, ihn nicht zu berichtigen.</p>`,
    ],
    choir: [
    `<p>Betr.: <b>Probe des Vereinschors.</b> Der Chor probt heute im Vereinsheim, ausnahmsweise mittags. Es wird mit allen vier Strophen gerechnet. Daneben fällt nichts mehr ins Gewicht.</p>`,
    `<p>Betr.: <b>Singen in der Mittagsruhe.</b> Der Chor hat eine Ausnahme beantragt und sie dem Vorstand vorgesungen. Der Vorstand hat nach der ersten Strophe zugestimmt, um die zweite zu vermeiden. Vergeblich.</p>`,
    ],
    compost: [
    `<p>Betr.: <b>Kompost, Sonderzuteilung.</b> Bei der Inventur wurde ein Überschuss festgestellt. Er dampft. Um zügige Abnahme wird gebeten.</p>`,
    `<p>Betr.: <b>Überstunden des Komposts.</b> Der Kompost hat über Nacht durchgearbeitet. Ein Freizeitausgleich wurde ihm angeboten. Er hat gegoren.</p>`,
    ],
    heat: [
    `<p>Betr.: <b>Hitzefrei.</b> Wegen Wärme haben heute frei: die Hecke. Alle Übrigen ruhen etwas früher. Der Schatten ist gerecht zu teilen.</p>`,
    `<p>Betr.: <b>Temperatur.</b> Das Thermometer am Vereinsheim hat die zulässige Höchstzahl überschritten und wurde verwarnt. Die Hecke hat das Wachstum vorsorglich eingestellt, der Vorstand legt sich eher hin.</p>`,
    ],
  },
};
