/* Alle längeren Texte des zweiten Pachtjahrs: Eröffnung, Entwürfe, Hauptweg mit Nachbarn, Szenen, Finale, Ausgänge.
   season überschreibt die gleichnamigen Teile aus season-texts.ts, alles andere gilt aus dem ersten Jahr weiter.
   when wie in season-texts.ts, dazu diese Stichworte:
   past:friendship … past:probation, past:soup, past:building, past:moving, past:table   wie das erste Jahr ausging
   rule:symmetry …                         dieser Nachtrag gilt gerade
   nine:0 bis nine:2, ebenso four, twelve  so vertraut sind Sie mit dem Nachbarn (bekannt, geduldet, eingeladen)
   week4                                   ab Woche 4
   gnomeFound                              die untere Zwergenhälfte wurde beim Hacken gefunden
   benchSaved                              der Fonds für die Bank am Hauptweg ist voll
   talks und findings der Nachbarn nur am Ende ergänzen: Der Spielstand merkt sich Positionen. */
import type { DutyChoice, EndingText, MondayKind, Neighbor, NeighborId, Page, Scene, SecondEnding, Talk } from "../types.ts";

export const SECOND_YEAR = {
  /* Begründung, warum gerade Sie. Schlüssel = Ausgang des ersten Jahres */
  openings: {
    friendship: `<p class="speech">„Ich bin bei Ihnen befangen. Jemand muss auf mich aufpassen. Sie.“</p><p>Das Du gilt weiterhin, und zwar dienstags von 16 bis 18 Uhr. „Im Dienst bleibt es beim Sie. Ich komme sonst durcheinander und genehmige etwas.“</p>`,
    deputy: `<p class="speech">„Sie sind bereits ernannt. Jetzt kommt der Teil mit der Arbeit.“</p>`,
    neighborly: `<p class="speech">„Es ist nur eine Vertretung. Für wen, ist noch offen.“</p>`,
    standoff: `<p class="speech">„Wer mitregiert, kann schlechter petzen.“</p>`,
    probation: `<p class="speech">„Der Bezirksverband empfiehlt, schwierige Mitglieder einzubinden. Bitte sehr.“</p>`,
  },
  handover: `<p>Der Winter wurde vertagt. Die Parzelle 17 ist dennoch verwildert, der Vorstand spricht von Eigeninitiative. Geld, Beet und Eindruck beginnen von vorn.</p>
<p>Neu ist Ihr Amt: Sie sind für <b>acht Wochen Zweiter Vorsitz</b>.</p>
<ul><li>Ab Woche 2 <b>erlassen Sie die Nachträge selbst</b>. Jeder bringt eine Regel und eine Gegenleistung.</li><li><b>Das Gartentor geht auf.</b> Einmal am Tag dürfen Sie auf den Hauptweg und einen Nachbarn besuchen.</li><li>Hecke, 16 bestellte Felder und Mittagsruhe werden geprüft wie immer. Nach der <b>dritten Abmahnung</b> ist das Amt weg. Die Parzelle bleibt.</li></ul>`,
  missing: { // wenn der Aktenordner den Ausgang kennt, aber keine Einzelheiten
    title: "Ihre Akte ist unvollständig",
    pumpkin: `<p class="speech">„Zwischen Seite 40 und 42 fehlt etwas. Es muss rund gewesen sein. Wie war das mit dem Kürbis?“</p>`,
    building: "Er ist jetzt ein Nebengebäude", moving: "Er wohnt auf der Vereinswiese", soup: "Es gab Suppe",
    table: `<p class="speech">„Danke. Und der Tisch im Vereinsheim? Ich weiß es natürlich. Ich möchte es nur aus Ihrem Mund hören.“</p>`,
    saved: "Das Herz ist noch darin", sanded: "Er wurde abgeschliffen",
  },
  memento: { title: "Ein Erinnerungsstück", text: `<p>Ihre Dekoration vom letzten Jahr überwintert im Vereinsheim. Frau Kowalke hat sie der Größe nach aufgestellt und mit Decken versehen.</p><p class="speech">„<b>Ein</b> Stück dürfen Sie gleich mitnehmen. Der Rest hat sich gerade erst eingelebt.“</p>`, none: "Ohne Andenken beginnen" },

  /* Entwürfe am Montag. benefit = Gegenleistung, Platzhalter {n} aus balance.ts */
  drafts: {
    symmetry: "Gestaltungspunkte zählen {n}-fach.",
    greeting: "{n} Portion Kompost mehr am Tag.",
    afterHours: "{n} Energie mehr am Tag.",
    privacy: "Die Hecke darf {n} cm höher sein als sonst.",
    gifts: "Gemüse bringt beim Verkauf rund {n} % mehr.",
    cash: "Saatgut kostet {n} € weniger, mindestens aber 1 €.",
  },
  draftIntro: `<p>Drei Entwürfe liegen auf dem Tisch, exakt übereinander. Daneben ein Stempel und Frau Kowalke, die sehr deutlich nichts sagt.</p>`,

  /* Gartentor und Hauptweg */
  gate: {
    lastDay: "Heute ist Begehung. Am Tag der Begehung bleibt man zu Hause und sieht unschuldig aus.",
    quiet: "In der Mittagsruhe ist am Hauptweg niemand zu sprechen. Es stehen dort Schilder, die leise sind.",
    late: "Nach 18 Uhr macht man keine Besuche mehr. Nach 18 Uhr wird man höchstens vermisst.",
    visited: "Ein Besuch am Tag genügt. Der Hauptweg muss sich erst wieder erholen.",
    entered: "Der Hauptweg. Die Uhr am Vereinsheim steht, solange Sie gehen. Aus Höflichkeit.",
  },
  unnoticed: "Sie waren gestern am Hauptweg und nicht am Zaun. Frau Kowalke hat das nicht kommentiert, und zwar schriftlich.",
  dutyMissed: "Der Dienstgang der vergangenen Woche ist ausgefallen. Frau Kowalke hat an seiner Stelle eine Gedenkminute eingetragen.",
  dutyNew: "<b>Neu: Dienstgänge.</b> Ab sofort gehört einer je Woche zum Amt. Wer am Hauptweg klingelt, sagt künftig dazu, ob er privat oder dienstlich kommt. Beides zugleich geht nicht.",
  arrivals: {
    2: "<b>Am Hauptweg</b> ist jetzt auch die Vier zu sprechen. Sie war vorher auch da, aber man hat sie nur gehört.",
    3: "<b>Am Hauptweg</b> steht seit heute die Zwölf. Sie hat sich angezeigt, weil sie bisher nicht dort stand.",
  },

  neighbors: {
    nine: {
      name: "Die Neun", title: "Parzelle 9, im Dickicht",
      greetings: ["Ach, Sie. Kommen Sie ruhig näher. Der Farn beißt nicht, er ist nur neugierig.", "Einen Moment, ich war gerade dabei. Wobei, habe ich vergessen. Schön, dass Sie da sind.", "Setzen Sie sich. Der Stuhl steht irgendwo links. Folgen Sie dem Knarren."],
      busy: "Ich habe diese Woche keine Zeit. Ich muss das Sofa trösten. Es wurde noch nie notiert.",
      talks: [
        { says: "Sie sind die 17! Ich habe Sie mir größer vorgestellt. Und grüner. Willkommen in meinem Garten. Irgendwo darin steht ein Stuhl.",
          answers: [{ t: "Was wächst hier eigentlich?", a: "Alles, was sich traut. Ich habe im Frühjahr einen Plan gemacht. Er ist auch angewachsen.", p: 1 }, { t: "Hier müsste man einmal aufräumen.", a: "Das sagen viele. Man findet sie dann im Herbst wieder.", p: 0 }] },
        { says: "Sehen Sie die Leiter? Damit wollte ich den Schuppen streichen. Dann hat eine Wicke angefangen, an ihr hochzuklettern. Man will ja niemanden herunterholen.",
          answers: [{ t: "Wie weit ist sie denn?", a: "Vierte Sprosse. Ich lese ihr abends vor, wie viele es noch sind.", p: 1 }, { t: "Und der Schuppen?", a: "Welcher Schuppen? … Ach. Ja. Da hinten müsste er sein.", p: 0 }] },
        { says: "Ich habe übrigens einen Zollstock. Man kann ihn zu einem Stern falten. Oder zu einem Storch. Frau Kowalke hat einmal zugesehen und musste sich setzen.",
          answers: [{ t: "Zeigen Sie mir den Storch?", a: "Da. Ein Bein. Das andere hat er angezogen, das macht er so. Frau Kowalke hat gefragt, ob er geeicht ist.", p: 1 }, { t: "Damit misst man doch.", a: "Kann man. Aber dann weiß man es ja.", p: 0 }] },
        { says: "Darf ich Ihnen etwas zeigen? Nicht anfassen. Dieser Rechen gehört nicht mir. Er gehört Horst. Ich habe ihn mir 2009 geliehen. Für einen Nachmittag.",
          answers: [{ t: "Warum bringen Sie ihn nicht zurück?", a: "Erst war es zu früh. Dann war es zu spät. Dazwischen lag ungefähr ein Donnerstag.", p: 1 }, { t: "Das ist jetzt aber lange her.", a: "Ja. Ich öle ihn jeden Monat. Er war noch nie so gepflegt. Horst hätte ihn nicht erkannt.", p: 1 }] },
        { says: "Ich habe letzte Woche elf Sachen angefangen. Heute fange ich mit der zwölften an, nämlich damit, die erste fertig zu machen.",
          answers: [{ t: "Was war die erste?", a: "Eine Liste.", p: 1 }, { t: "Eins nach dem anderen.", a: "Das habe ich probiert. Das andere war beleidigt.", p: 0 }] },
        { when: "week4", says: "Stimmt das mit § 22? Die Zwölf sagt, man prüfe, ob Sie geeignet sind. Ich frage nur, weil … Wer schimpft dann mit mir?",
          answers: [{ t: "Frau Kowalke. Das lässt sie sich nicht nehmen.", a: "Gut. Wissen Sie, ich räume nie auf. Aber ich räume jedes Jahr fast auf. Das macht man nicht für irgendwen.", p: 1 }, { t: "Ich würde es auch können.", a: "Versuchen Sie es. … Nein. Sie lächeln an der falschen Stelle.", p: 0 }] },
        { when: "gnomeFound", says: "Sie haben meinen Zwerg gefunden! Also, einen Unterleib. Ich habe schon einen. Jetzt stehen sie nebeneinander und kommen sofort ins Gehen.",
          answers: [{ t: "Fehlt nur noch der Überblick.", a: "Den hat die obere Hälfte. Ich habe sie 1998 verliehen. An wen, wissen nur die Schuhe.", p: 1 }, { t: "Zusammen ist das ein halber Verstoß.", a: "Sagen Sie das bitte leise. Sie haben gerade erst laufen gelernt.", p: 0 }] },
        { says: "Horst hat hier manchmal gesessen. Im Stuhl. Er sagte, bei mir könne er sich ausruhen, hier sei nichts gerade. Dann hat er heimlich eine Bohnenstange ausgerichtet.",
          answers: [{ t: "Welche war es?", a: "Die da. Sie steht noch. Alles andere ist umgefallen oder Absicht.", p: 1 }, { t: "Weiß Frau Kowalke das?", a: "Sie bleibt draußen am Weg manchmal kurz stehen. Immer auf Höhe der Bohnenstange.", p: 1 }] },
        { says: "Gestern habe ich fünf Minuten lang nichts angefangen. Es war sehr schön. Ich will das jetzt öfter machen und habe dafür schon Holz gekauft.",
          answers: [{ t: "Wofür das Holz?", a: "Für eine Bank zum Nichtstun. Sie wird nie fertig. Darauf freue ich mich am meisten.", p: 1 }, { t: "Das ist nicht Nichtstun.", a: "Sehen Sie, deshalb brauche ich jemanden im Vorstand.", p: 0 }] },
        { says: "Wenn Sie einmal gar nicht mehr weiterwissen, kommen Sie her und stellen Sie sich zwischen die Dahlien. Nach zehn Minuten hält man Sie für eine. Es hilft.",
          answers: [{ t: "Haben Sie das ausprobiert?", a: "Einen halben September lang. Eine Hummel hat sich bei mir bedankt.", p: 1 }, { t: "Ich gehe dann doch lieber in die Laube.", a: "Auch gut. Aber da kommen weniger Hummeln.", p: 0 }] },
        { says: "Ich stricke Ihnen einen Schal. Den Anfang habe ich schon. Man könnte ihn tragen, wenn man sehr wenig Hals hat.",
          answers: [{ t: "Vielleicht passt er Günther.", a: "Dem fehlt der Hals ganz! Das ist die Lösung. Für Sie fange ich dann einen neuen an.", p: 1 }, { t: "Wann wird er denn fertig?", a: "Fertig. Das ist so ein Wort. Es klingt, als dürfte man danach nicht mehr daran denken.", p: 0 }] },
        { says: "Hören Sie das Knistern? Das ist der Bambus. Er war ein Geschenk, in einem ganz kleinen Topf. Der Topf ist auch noch irgendwo.",
          answers: [{ t: "Wie hoch wird er?", a: "Ich frage ihn lieber nicht. Er wächst immer so, als hätte man gefragt.", p: 1 }, { t: "Bambus ist genehmigungspflichtig.", a: "Das habe ich ihm gesagt. Er hat sich verneigt. Es war Wind, aber höflicher.", p: 0 }] },
      ],
      benefit: { offer: "Ich gebe Ihnen Saatgut. Drei Tütchen, ohne Aufschrift, das hält jung. Dafür hätte ich gern zwei Stück Gemüse. Fertiges. Ich komme bei mir nie bis dahin.", yes: "Zwei Stück Gemüse gegen drei Aussaaten tauschen", done: "So sieht das also aus, wenn man bis zum Ende wartet. Hübsch. Ich stelle es ins Regal.", none: "Zum Tauschen brauche ich zwei Stück Gemüse. Sie haben ja auch nichts dabei. Willkommen im Club." },
      hit: { symmetry: "Symmetrie? Ich habe zwei Hälften. Sie kennen sich nicht. Ich muss sie erst einander vorstellen, für anderes habe ich diese Woche keine Hand frei.", cash: "Höchstens zwanzig Euro! Und mein Gurkenglas voller Münzen? Ich muss es jetzt in viele kleine Gurkengläser umfüllen. Getauscht wird nächste Woche." },
      pleased: { afterHours: "Ab 18 Uhr ruht das Werkzeug? Meins ruht seit März. Endlich bin ich einmal voraus.", privacy: "Eine Mindesthöhe! Ich habe nachgesehen, ich erfülle sie dreifach. Das ist mein erstes Lob vom Vorstand." },
      findings: [
        { found: "Mitten im Salat steht ein Sofa. Es ist bepflanzt. Zwischen den Polstern wächst Schnittlauch.", note: "„Sitzmöbel, bepflanzt.“ Die Neun nickt langsam. „Stimmt ja auch“, sagt sie. Es klingt nach einem Abschied, und das Sofa hört zu.", cough: "„Ich sehe eine Bank“, sagen Sie. „Eine weiche.“ Die Neun überlegt. „Mit Kräuterrand“, ergänzt sie. Sie blättern um.", help: "Sie tragen das Sofa zu zweit hinter die Laube. Unterwegs verliert es Schnittlauch. „Jetzt habe ich einen Schnittlauchweg“, sagt die Neun. „Den wollte ich seit Jahren anfangen.“" },
        { found: "Der Komposthaufen ist höher als die Laube. Oben hat jemand eine kleine Fahne hineingesteckt.", note: "„Erhebung, ungenehmigt.“ Die Neun holt die Fahne ein. Sie faltet sie, so gut es geht.", cough: "Sie husten. Es ist auch wirklich hoch, da oben wird die Luft dünn. Unter „Kompost“ schreiben Sie „ja“.", help: "Sie tragen ihn mit zwei Schaufeln ab. In der Mitte liegt eine Teekanne. Sie ist noch lauwarm. Keiner von Ihnen möchte wissen, warum." },
        { found: "Der Weg zur Laube fehlt. Es gibt ein Hinweisschild. Darauf steht: „Hier bald Weg.“ Es ist von 2003.", note: "„Zuwegung: angekündigt.“ Die Neun sieht das Schild an, als hätte es sie verraten.", cough: "Sie loben das Schild. Es steht fest, ist gut lesbar und in seiner Aussage nicht widerlegt.", help: "Sie treten den Weg gemeinsam fest, dreimal hin und zurück. Er wird krumm. „Genau so war er geplant“, sagt die Neun. Sie hat Tränen in den Augen. Es sind auch Mücken da." },
        { found: "Eine Kletterrose hat den Wasserhahn der Neun übernommen. Er lässt sich nur noch mit ihrem Einverständnis öffnen.", note: "„Wasserstelle: besetzt.“ Die Neun entschuldigt sich. Bei der Rose.", cough: "Sie husten so lange, bis die Neun Ihnen ein Glas Wasser holt. Damit ist die Wasserstelle nachweislich in Betrieb.", help: "Sie biegen die Triebe beiseite und binden sie hoch, Stachel für Stachel. Danach haben Sie beide Pflaster und die Rose eine bessere Aussicht." },
      ],
      statements: [
        { when: "nine:0", text: `<p>Die Stellungnahme der Neun ist ein Blatt mit der Überschrift „Stellungnahme“. Darunter kommt nichts mehr.</p><p class="speech">„Sie hat angefangen“, sagt Frau Kowalke. „Das ist mehr als sonst.“</p>` },
        { when: "!nine:0", text: `<p class="speech">„Die 17 war oft da. Ich habe deswegen aufgeräumt. Man sieht es nicht, aber ich weiß es. Ich bin daf“</p><p>Der letzte Buchstabe fehlt. Dafür liegt eine gepresste Dahlie bei. Frau Kowalke wertet sie als „ür“.</p>` },
      ],
    },
    four: {
      name: "Die Vier", title: "Parzelle 4, mit Wimpeln",
      greetings: ["Da sind Sie ja! Wir haben gerade über Sie gelacht. Nett. Nehmen Sie sich einen Stuhl, es ist keiner da.", "Kommen Sie, kommen Sie! Es gibt Kuchen, solange niemand fragt, warum.", "Die 17! Machen Sie Platz, Leute. … Sie sind schon weg? Dann haben wir ja Platz."],
      busy: "Diese Woche lachen wir nur schriftlich. Sie haben uns ja notiert. Kommen Sie nächste Woche wieder, dann haben wir Ihnen verziehen, aber laut.",
      talks: [
        { says: "Ah, der Zweite Vorsitz! Und ich lache noch. Keine Sorge, vor neun Uhr abends ist das erlaubt. § 11, dritter Halbsatz. Den liest nie jemand.",
          answers: [{ t: "Worüber lachen Sie denn?", a: "Gerade über den dritten Halbsatz. Er endet mit „et cetera“. Da ist praktisch alles drin.", p: 1 }, { t: "Bitte etwas leiser.", a: "Ich kann es versuchen. Dann schüttelt es mich aber, und das Geschirr klappert.", p: 0 }] },
        { says: "Wissen Sie, was im Verein nicht verboten ist? Ein Klavier. Es steht nirgends. Ich habe keins. Aber allein die Möglichkeit hält mich jung.",
          answers: [{ t: "Spielen Sie denn?", a: "Nein! Das wäre auch nicht verboten, nur schade.", p: 1 }, { t: "Das ließe sich nachtragen.", a: "Sehen Sie, jetzt haben Sie geklungen wie sie. Es steht Ihnen fast.", p: 0 }] },
        { says: "Jedes Jahr lade ich sie ein. Zum Sommerfest. Schriftlich, mit Frist. Jedes Jahr kommt die Einladung zurück, gestempelt: „Zur Kenntnis genommen.“ Ich habe vierzehn Stück. Sie hängen im Bad.",
          answers: [{ t: "Warum laden Sie sie weiter ein?", a: "Weil sie jedes Mal gestempelt hat. Wer nicht kommen will, wirft weg. Wer stempelt, denkt darüber nach.", p: 1 }, { t: "Dann will sie wohl nicht.", a: "Der Stempel war letztes Jahr ein bisschen schief. Bei ihr ist das ein Vielleicht.", p: 1 }] },
        { says: "Kennen Sie den Unterschied zwischen einem Gartenfest und einer Gemüseschau mit Begleitprogramm? Das Formular. Ich veranstalte zwölf Gemüseschauen im Jahr.",
          answers: [{ t: "Und wo ist das Gemüse?", a: "Im Dip.", p: 1 }, { t: "Das ist ein Schlupfloch.", a: "Danke! Selbst gegraben.", p: 1 }] },
        { when: "week4", says: "Ganz im Vertrauen: Wären Sie denn gern geeignet? Ich frage für drei Tische. Wir haben gewettet. Nicht um Geld, um Kartoffelsalat.",
          answers: [{ t: "Worauf haben Sie gesetzt?", a: "Auf Sie beide. Das stand nicht zur Wahl. Aber § 22 hat keine Mehrzahl verboten.", p: 1 }, { t: "Das ist geheim.", a: "Dann schreibe ich „ja“. Wer „nein“ meint, sagt „nein“.", p: 0 }] },
        { says: "Der Wimpel dort mit dem Fleck ist von Horst. Er hat ihn 1987 aufgehängt, mit der Wasserwaage. Seitdem hänge ich die anderen danach auf. Deshalb sieht das hier so ordentlich aus. Sagen Sie es nicht weiter.",
          answers: [{ t: "Er war auf Ihren Festen?", a: "Auf jedem. Sie hat ihn um neun abgeholt. Um zwanzig vor neun stand sie schon draußen und hat zugehört. Mit dem Fuß im Takt.", p: 1 }, { t: "Mir wäre er nicht aufgefallen.", a: "Eben. Das ist ja das Zeichen, dass er gerade hängt.", p: 0 }] },
        { says: "Meine Schwester hat gefragt, wie man hier Mitglied wird. Ich habe gesagt: Man muss es ernst meinen und darf es niemandem zeigen. Da sagte sie, dann sei sie es schon.",
          answers: [{ t: "Bringen Sie sie einmal mit.", a: "Mache ich. Sie lacht noch lauter. Ich gelte bei uns zu Hause als die Stille.", p: 1 }, { t: "Es gibt eine Warteliste.", a: "Ich weiß. Ich stehe selbst noch darauf. Seit 1995. Es ist nie jemandem aufgefallen.", p: 1 }] },
        { says: "Ich sage Ihnen etwas, und ich lache dabei ausnahmsweise nicht. Es ist schön, dass jetzt zwei Leute über diesen Weg gehen und hinsehen. … So. Das war es. Jetzt wieder.",
          answers: [{ t: "Danke.", a: "Bitte nicht so ernst. Ich halte das keine Minute durch. Kuchen?", p: 1 }, { t: "War das ein Kompliment?", a: "Es war eine Gemüseschau mit Begleitprogramm.", p: 1 }] },
        { says: "Unser Grill heißt jetzt Herbert. Seitdem ist er kein Gerät mehr, sondern ein Gast. Und Gäste dürfen bleiben, bis sie kalt sind.",
          answers: [{ t: "Und wenn Herbert raucht?", a: "Dann bitten wir ihn vor die Tür. Er hat ja Räder.", p: 1 }, { t: "Ein Grill ist kein Gast.", a: "Das sagt er auch immer. Er ist sehr bescheiden.", p: 0 }] },
        { says: "Gestern Abend war es hier ganz still. Elf Leute, kein Wort. Wir haben der Amsel zugehört. Die Zwölf hat es trotzdem gemeldet: „Auffällige Ruhe.“",
          answers: [{ t: "Wie lange haben Sie das ausgehalten?", a: "Neun Minuten. Dann hat jemand „Bravo“ gerufen. Das war ich.", p: 1 }, { t: "Das könnten Sie öfter machen.", a: "Machen wir. Es heißt dann Amselschau. Das Formular habe ich schon.", p: 1 }] },
      ],
      benefit: { offer: "", yes: "", done: "Und falls Sie diese Woche einen Antrag stellen: Schreiben Sie „hilfsweise“ hinein. Irgendwo. Dann <b>kann sie ihn nicht ablehnen</b>. Etwas anderes genehmigen kann sie trotzdem, darin ist sie Künstlerin.", none: "Ihr Antrag für diese Woche ist ja schon durch. Schade. Ich hätte ein wunderschönes Wort für Sie gehabt." },
      hit: { privacy: "Mindestsichtschutz! Jetzt muss ich über die Hecke rufen. Ich bin ganz heiser und habe diese Woche kein einziges Schlupfloch gefunden. Man sieht ja auch nichts.", gifts: "Keine Geschenke an sie? Und mein Kuchen? Er steht jetzt hier und ist enttäuscht. So kann ich nicht über Paragrafen reden." },
      pleased: { greeting: "Jeden Tag ein Gespräch, und zwar vorgeschrieben! Das ist der schönste Nachtrag, den wir je hatten. Ich grüße seit heute früh.", cash: "Gemeinnützig? Das sind wir schon lange. Hier hat noch nie jemand etwas übrig behalten. Vor allem keinen Kuchen." },
      findings: [
        { found: "Elf Gäste, sieben Stühle. Laut Satzung ist je Gast eine Sitzgelegenheit nachzuweisen. Vier Personen sitzen aufeinander und winken.", note: "„Vier Stehplätze, sitzend.“ Es wird stiller. Die Vier bietet Ihnen Kuchen an. Er ist jetzt dienstlich und schmeckt auch so.", cough: "„Ich zähle Knie“, sagen Sie. „Es sind genug.“ Der Jubel ist unverhältnismäßig.", help: "Sie holen Ihre Kaffeekiste, einen Eimer und die halbe Bank aus dem Vereinsheim. Es reicht genau. Dann stellt jemand auch Ihnen etwas hin." },
        { found: "Die Wimpelkette ist vierzehn Meter lang. Genehmigt sind zwölf. Die letzten zwei Meter hängen über dem Hauptweg und grüßen.", note: "„Zwei Meter Frohsinn, ungenehmigt.“ Die Vier rollt sie ein. Der Weg sieht danach aus wie ein Weg.", cough: "Sie messen nach und beginnen dabei versehentlich beim dritten Meter. Es sind genau zwölf.", help: "Sie hängen die Kette um, im Zickzack. Vierzehn Meter Wimpel auf zwölf Metern Luftlinie. „Das ist Geometrie“, sagt die Vier ehrfürchtig. „Dagegen kann keiner was.“" },
        { found: "Auf dem Tisch steht ein Schild: „Gemüseschau“. Daneben eine Gurke. Drumherum etwa dreißig Leute.", note: "„Eine Gurke, dreißig Schaulustige.“ Die Vier nimmt das Schild herunter. Die Gurke bleibt liegen. Sie kann ja nichts dafür.", cough: "Sie betrachten die Gurke lange und von allen Seiten. „Beeindruckend“, sagen Sie. Dreißig Leute nicken fachkundig.", help: "Sie leihen der Schau zwei Möhren und einen Salat aus Ihrem Beet. Jetzt ist es eine Ausstellung. Die Gurke wirkt erleichtert." },
        { found: "Es ist 14 Uhr gewesen, sagt die Zwölf. Um 14 Uhr sei gekichert worden. Die Vier gibt es sofort zu.", note: "„Kichern in der Ruhezeit.“ Die Vier unterschreibt. „Es war ein guter Witz“, sagt sie. Sie erzählt ihn nicht.", cough: "„Gekichert?“ Sie husten. „So etwa?“ Die Vier hustet auch. Man einigt sich auf eine Pollenlage.", help: "Sie nähen gemeinsam ein Kissen. Es wird künftig vor den Mund gehalten. Bei der ersten Probe ist es so komisch, dass es durchfällt. Sie nähen ein größeres." },
      ],
      statements: [
        { when: "four:0", text: `<p class="speech">„Zur Kenntnis genommen“,</p><p>hat die Vier auf ihre Stellungnahme gestempelt. Frau Kowalke sieht den Stempel lange an.</p><p class="speech">„So fühlt sich das also an.“</p>` },
        { when: "!four:0", text: `<p>Die Vier hat eine Karte geschickt, auf der alle Gäste unterschrieben haben. Einunddreißig Namen, ein Kuchenfleck, ein Satz:</p><p class="speech">„Dafür, et cetera.“</p>` },
      ],
    },
    twelve: {
      name: "Die Zwölf", title: "Parzelle 12, auf Millimeterpapier",
      greetings: ["Guten Tag. Es ist sechs Sekunden später als bei Ihrem letzten Besuch. Ich werfe es Ihnen nicht vor.", "Sie sind da. Ich habe es bereits eingetragen. Ich trage gern im Voraus ein.", "Guten Tag. Bitte auf die Markierung treten. … Danke. Jetzt stehen Sie schön."],
      busy: "Ich bin diese Woche mit meiner eigenen Akte befasst. Sie haben mich notiert. Zu Recht. Ich habe es nachgerechnet und bin sehr beeindruckt und nicht zu sprechen.",
      talks: [
        { says: "Guten Tag. Parzelle 12. Ich habe mich heute früh selbst angezeigt. Mein Schatten lag um 7:40 Uhr auf dem Hauptweg. Ich wollte, dass Sie es von mir erfahren.",
          answers: [{ t: "Das ist sehr ehrlich von Ihnen.", a: "Es war ein langer Schatten. Er wäre ohnehin aufgefallen.", p: 1 }, { t: "Dafür gibt es keine Vorschrift.", a: "Noch nicht. Der Entwurf liegt Ihnen bei. In dreifacher Ausfertigung.", p: 0 }] },
        { says: "Mein Rasen hat 11.400 Halme je Quadratmeter. Gestern waren es 11.399. Ich habe eine schöne Nacht gehabt.",
          answers: [{ t: "Welcher ist der neue?", a: "Zwölfte Reihe, sechster von links. Er weiß noch nicht, wie er stehen soll. Ich lasse ihm Zeit bis Freitag.", p: 1 }, { t: "Das kann man doch nicht zählen.", a: "Man kann. Man hat danach nur weniger Fragen offen, als einem lieb ist.", p: 1 }] },
        { says: "Unter meine Meldungen schreibe ich immer: „Um persönliches Erscheinen wird gebeten.“ Das ist so üblich. Es kommt dann Frau Kowalke. Mittwochs, etwa sieben Minuten. Sonst kommt niemand.",
          answers: [{ t: "Melden Sie deshalb so viel?", a: "Ich melde, was vorliegt. … Es liegt allerdings mittwochs auffallend viel vor.", p: 1 }, { t: "Jetzt bin ich ja auch da.", a: "Ja. Unaufgefordert. Dafür habe ich gar keine Spalte.", p: 1 }] },
        { when: "week4", says: "Ich habe Ihre Eignung nach § 22 geprüft. Unverbindlich. Zwölf Seiten. Das Ergebnis steht auf Seite dreizehn, und die habe ich nicht geschrieben.",
          answers: [{ t: "Warum nicht?", a: "Weil dann mittwochs jemand anderes käme. Oder niemand. Ich habe beides durchgerechnet und keins davon gemocht.", p: 1 }, { t: "Und wie lautet es?", a: "„Geeignet“ mit einem Fragezeichen. Das Fragezeichen steht hinter mir, nicht hinter Ihnen.", p: 0 }] },
        { says: "Um 19 Uhr kämme ich den Rasen. Erst nach Norden, dann nach Süden. Danach sieht er aus wie vorher. Aber ich nicht.",
          answers: [{ t: "Das klingt beruhigend.", a: "Einmal hat Horst mitgekämmt. Er hat nichts gesagt. Er hat auch gerade gekämmt. Es war der gelungenste Abend, den ich hier hatte.", p: 1 }, { t: "Wozu dann das Ganze?", a: "Diese Frage habe ich 1996 gemeldet. Sie ist noch in Bearbeitung.", p: 0 }] },
        { says: "Die Vier hat mich eingeladen. Zu einer Gemüseschau. Ich habe eine Gurke vorbereitet. Sie ist sehr gerade. Meinen Sie, man lacht dort über so etwas?",
          answers: [{ t: "Man lacht dort mit so etwas.", a: "Mit. … Der Unterschied ist drei Buchstaben groß. Ich habe eben nachgezählt. Ich gehe hin.", p: 1 }, { t: "Wahrscheinlich.", a: "Dann nehme ich zwei. Falls eine sich schämt.", p: 0 }] },
        { says: "Ich habe gestern einen Fehler gemacht und ihn nicht gemeldet. Erst heute Nacht um drei. Mir. Ich habe mich angehört und es bei einer Ermahnung belassen.",
          answers: [{ t: "Sie sind milder geworden.", a: "Bitte notieren Sie das nicht. … Oder doch. Mit Bleistift.", p: 1 }, { t: "Was war es denn?", a: "Ich habe eine Blume stehen lassen. Im Rasen. Sie steht genau auf einer Linie. Es sah fast geplant aus.", p: 1 }] },
        { says: "Wenn Sie gehen, sehe ich Ihnen nach, bis Sie am Tor sind. Es sind 212 Schritte. Das ist keine Überwachung. Es ist nur schade, sie nicht zu zählen.",
          answers: [{ t: "Dann gehe ich langsam.", a: "Neulich waren es 214. Ich habe mich über die zwei sehr gefreut.", p: 1 }, { t: "Zählen Sie ruhig weiter.", a: "Ich hätte es getan. Aber mit Genehmigung ist es natürlich etwas ganz anderes.", p: 1 }] },
        { says: "Ich habe gestern gelacht. Um 16:20 Uhr, vier Sekunden lang. Es war niemand da. Ich teile es Ihnen mit, weil es sonst nicht belegt wäre.",
          answers: [{ t: "Worüber denn?", a: "Über eine Fußnote. Sie verwies auf sich selbst. Ich habe sie danach noch zweimal aufgesucht.", p: 1 }, { t: "Vier Sekunden sind zulässig.", a: "Ich weiß. Ich hätte noch drei gehabt. Ich spare sie auf.", p: 1 }] },
        { says: "Bei Ihnen brannte gestern bis 20:40 Uhr Licht. Ich melde das nicht. Ich wollte nur sagen: Es sah von hier sehr bewohnt aus.",
          answers: [{ t: "Das ist ein schöner Satz.", a: "Er ist sachlich. … Ich habe ihn allerdings dreimal umgeschrieben.", p: 1 }, { t: "Bitte zählen Sie nicht meine Lampen.", a: "Es ist nur eine. Das war schnell geschehen. Ich bitte um Entschuldigung, in einfacher Ausfertigung.", p: 0 }] },
      ],
      benefit: { offer: "Ihre Hecke ist nicht 1,20 m hoch. Ich sage das ungern. Ich könnte sie schneiden, auf den Millimeter. Ich müsste Frau Kowalke allerdings melden, dass Ihnen geholfen wurde. Das kostet Sie dort etwas Ansehen.", yes: "Die Hecke auf genau 1,20 m schneiden lassen", done: "Erledigt. 1,20 m, an jeder Stelle. An einer Stelle habe ich zweimal geschnitten. Es war nicht nötig. Es war nur schön.", none: "Ihre Hecke ist nicht höher als 1,20 m. Hinaufschneiden kann ich nicht. Ich habe es bei mir versucht." },
      hit: { greeting: "Täglich? Mündlich? Ich habe mir Sätze zurechtgelegt, sieben Stück, für jeden Tag einen. Für Ihre Hecke fehlen mir diese Woche die Nerven.", afterHours: "Ab 18 Uhr kein Werkzeug. Mein Rasenkamm liegt seit gestern in der Schublade. Man hört ihn. Ich kann diese Woche nichts schneiden, meine Hände wissen nicht, wie spät es ist." },
      pleased: { symmetry: "Spiegelbildlich. Endlich. Ich habe mir erlaubt, vor Freude eine Minute früher ins Bett zu gehen. Je eine halbe Minute links und rechts.", gifts: "Unbestechlichkeit. Ein sehr klarer Nachtrag. Ich habe zur Sicherheit zurückgegeben, was ich nie bekommen habe." },
      findings: [
        { found: "Es gibt nichts zu beanstanden. Die Zwölf wird unruhig. Dann zeigt sie auf eine Fuge zwischen zwei Platten. Darin wächst ein Gänseblümchen.", note: "„Ein Gänseblümchen.“ Die Zwölf atmet auf und ist zugleich am Boden zerstört. Sie bittet um eine Abschrift.", cough: "„Das ist eine Markierung“, sagen Sie. Die Zwölf beugt sich darüber. „In Weiß und Gelb“, sagt sie. „Gut sichtbar. Vorbildlich.“", help: "Sie setzen es gemeinsam in einen Eierbecher. Die Zwölf stellt ihn auf die Fensterbank, exakt in die Mitte. Dann einen Zentimeter nach links. Dann atmet sie aus." },
        { found: "Die Zwölf legt Ihnen einen Ordner vor: „Verstöße der Parzelle 12, von Parzelle 12.“ Er hat 340 Seiten.", note: "Sie übernehmen alle 340 Seiten. „Danke“, sagt die Zwölf. Der leere Ordner sieht danach sehr leer aus.", cough: "Sie husten auf Seite eins und blättern um. Auf Seite zwei auch. Bei Seite 200 bringt die Zwölf Ihnen ein Bonbon. „Auf Seite 201 müsste ich mitgehustet haben“, sagt sie.", help: "Sie gehen den Ordner zusammen durch. 338 Verstöße sind keine. Einer ist verjährt. Der letzte ist ein Gedicht. Er wird anders abgeheftet." },
        { found: "Die Regentonne der Zwölf ist beschriftet: „Regen, unsortiert.“ Laut Aushang hätte er nach Datum getrennt werden müssen.", note: "„Regen, gemischt.“ Die Zwölf nickt. Sie hatte gehofft, dass es jemand merkt, und gehofft, dass nicht.", cough: "Sie sehen in die Tonne. „Dienstag“, sagen Sie bestimmt. „Alles Dienstag.“ Die Zwölf schreibt es auf. Ihre Schrift wird runder.", help: "Sie gießen damit gemeinsam den Rasen. Danach ist die Tonne leer und damit sortiert. „So einfach“, sagt die Zwölf. Sie klingt fast enttäuscht. Dann nicht mehr." },
        { found: "Auf dem Rasen liegt ein Blatt. Es ist von der Neun herübergeweht. Die Zwölf hat es eingezäunt.", note: "„Fremdlaub, verwahrt.“ Die Zwölf salutiert beinahe. Das Blatt auch, aber das ist der Wind.", cough: "„Das ist ein Gast“, sagen Sie. Die Zwölf erschrickt. Dann öffnet sie das kleine Tor im kleinen Zaun.", help: "Sie bringen das Blatt zusammen zur Neun zurück. Die Neun bedankt sich und gibt der Zwölf ein anderes mit. „Zum Tausch.“ Die Zwölf trägt es mit beiden Händen nach Hause." },
      ],
      statements: [
        { when: "twelve:0", text: `<p>Die Zwölf hat in dreifacher Ausfertigung Stellung genommen:</p><p class="speech">„Zur Eignung kann mangels persönlichen Erscheinens keine Aussage getroffen werden.“</p>` },
        { when: "!twelve:0", text: `<p>Die Zwölf hat in dreifacher Ausfertigung Stellung genommen. Seite dreizehn liegt diesmal bei:</p><p class="speech">„Geeignet. Es wird darum gebeten, dass mittwochs weiterhin jemand kommt. Gern beide.“</p>` },
      ],
    },
  } satisfies Record<NeighborId, Neighbor>,
  /* Frau Kowalke nach der Rückkehr, der Reihe nach */
  gossip: {
    nine: ["Sie waren bei der Neun. An Ihrem Ärmel hängt eine Ranke. Sie winkt.", "Die Neun, ja? Hat sie einen Rechen erwähnt? … Nein? Ich frage nur. Ich frage nie.", "Sie riechen nach Dschungel. Bitte einmal ausklopfen. Nach Osten.", "Stand die Bohnenstange noch? Die gerade? … Es hat mich nur interessiert, ob Bohnen halten."],
    four: ["Sie waren sieben Minuten länger bei der Vier als nötig. Man hat Sie lachen hören. Ich frage nicht. Worüber?", "Hat die Vier etwas von einem Fest gesagt? Ich nehme so etwas nur zur Kenntnis. Mit Datum.", "Sie haben Kuchen am Kragen. Bei der Vier ist das eine Visitenkarte.", "Die Vier hängt ihre Wimpel gerade auf. Ich weiß nicht, von wem sie das hat. … Doch."],
    twelve: ["Die Zwölf hat Ihren Besuch bereits gemeldet. Mit Skizze. Sie lächeln darauf.", "Mittwochs bin ich dort. Dienstlich. Es gibt da immer etwas. Neulich war es ein Schatten.", "Sie haben auf der Markierung gestanden? Gut. Das bedeutet ihr viel. Mir auch, aber weniger.", "Die Zwölf sagt, Sie seien langsam zum Tor gegangen. Sie sagte es zweimal."],
    note: ["Notiert. Sauber. Die Handschrift ist etwas hart. Das gibt sich. Oder auch nicht.", "Ein Eintrag. Ich habe ihn abgeheftet. Er war sehr kalt, für Papier.", "Sie schreiben schneller als ich. Ich habe früher auch schnell geschrieben. Dann hat Horst einmal gefragt, wozu."],
    cough: ["Ich habe Husten gehört. Vom Hauptweg. Nehmen Sie Honig. Und genauere Notizen.", "Schon wieder Husten? Es muss an der Luft liegen. An der Luft über gewissen Parzellen.", "Sie husten inzwischen wie ein erfahrenes Vorstandsmitglied. Ich sage das mit Sorge."],
    help: ["Kein Befund. Und Sie haben Erde an beiden Knien. Das ist eine Form der Aktenführung, die ich vergessen hatte.", "Sie haben geholfen, bevor es jemand sah. Ich habe es gesehen. Ich sah gerade nicht hin.", "Wieder kein Befund. Man kann Verstöße also auch wegtragen. Zu zweit. Das steht in keinem Handbuch. Leider."],
  },

  /* Bestimmungen aus Gesprächen am Hauptweg, für den Einspruch. Schlüssel: Nachbar und Position des Gesprächs */
  citations: {
    "neighbors.nine.2": ["Ein Zollstock lässt sich zu einem Storch falten.", "Ein Zollstock lässt sich zu einem Schwan falten."],
    "neighbors.nine.3": ["Der Rechen auf Parzelle 9 wurde 2009 geliehen.", "Der Rechen auf Parzelle 9 wurde 1999 geliehen."],
    "neighbors.four.0": ["Lachen ist vor neun Uhr abends erlaubt.", "Lachen ist vor sieben Uhr abends erlaubt."],
    "neighbors.four.1": ["Ein Klavier ist im Verein nicht verboten.", "Ein Klavier ist im Verein ausdrücklich verboten."],
    "neighbors.four.3": ["Eine Gemüseschau darf ein Begleitprogramm haben.", "Eine Gemüseschau darf kein Begleitprogramm haben."],
    "neighbors.twelve.0": ["Der Schatten der Zwölf lag um 7:40 Uhr auf dem Hauptweg.", "Der Schatten der Zwölf lag um 8:40 Uhr auf dem Hauptweg."],
    "neighbors.twelve.4": ["Die Zwölf kämmt den Rasen erst nach Norden, dann nach Süden.", "Die Zwölf kämmt den Rasen erst nach Osten, dann nach Westen."],
  },

  gapAway: "Hier liegt nur ein Kissen aus Stroh. Günther wohnt auf der Vereinswiese und kommt dienstags auf dem Rollwagen zu Besuch.",
  book: { name: "Die Rückkehr nach Morgenruh", chapters: [
    `<p>Der zweite Fall für Kommissarin Distel. In der Kolonie Morgenruh verschwinden Dinge, die niemand vermisst: ein Nagel, ein Knoten, ein halber Satz. Angezeigt wird es von einem Herrn, der nichts verloren hat und das verdächtig findet.</p><p>Günther ist nach dem ersten Absatz ganz Ohr. Soweit man das sagen kann.</p><p class="speech">„Ein zweiter Band“, sagt Frau Kowalke hinter der Harke. „Meistens sind die schwächer. Lesen Sie weiter.“</p>`,
    `<p>Die Spur führt zur neuen Stellvertreterin der Vorsitzenden. Sie besitzt einen Schlüssel, ein Klemmbrett und kein Alibi. Sie sagt, sie sei spazieren gewesen. In Morgenruh geht niemand spazieren. Man geht dort nach dem Rechten sehen.</p><p>Das Harken setzt kurz aus.</p><p class="speech">„Die war es nicht. Stellvertreter sind es nie. Sie haben gar nicht die Befugnis.“</p>`,
    `<p>Kommissarin Distel findet alles wieder: Nagel, Knoten, Satz. Es liegt in einer Schachtel, beschriftet und nach Datum geordnet. Darauf steht: „Für den Fall, dass ich gehe.“ Es ist die Schrift der Vorsitzenden.</p><p>Diesmal harkt niemand.</p><p class="speech">„Man legt sich eben etwas zurecht“, sagt Frau Kowalke schließlich. „Das heißt ja nicht, dass man geht. Es heißt nur, dass man die Schachtel hat.“</p>`,
    `<p>„Wohin wollen Sie denn?“, fragt Kommissarin Distel. Die Vorsitzende denkt vier Seiten lang nach. Dann sagt sie: „Bis zum Tor. Vielleicht einmal hindurch.“ Der Kürbis Adalbert, vierzig Kilo, sieht aus seiner Morgensonne herüber und schweigt sehr freundlich.</p><p class="speech">„Vier Seiten“, sagt Frau Kowalke. „Das ist schnell. Ich habe dafür länger gebraucht.“</p>`,
    `<p>Am Ende stehen zwei am Tor von Morgenruh. Die eine hat den Schlüssel, die andere kennt den Weg. Kommissarin Distel schreibt „kein Verbrechen“ in ihr Buch und darunter „im Gegenteil“.</p><p>Die letzte Seite ist auch diesmal eingeklebt. Mit Bleistift steht dort: „Sie kamen zum Abendbrot zurück.“</p><p>Günther sagt nichts dazu. Hinter dem Zaun putzt jemand eine Brille.</p><p class="speech">„Der zweite Band ist doch besser“, sagt Frau Kowalke. „Er hat mehr Türen.“</p>` ] },
  bookMemory: "Sie haben die Rückkehr nach Morgenruh zu Ende gelesen. Wieder war die letzte Seite eingeklebt. Wieder haben Sie nichts gesagt. Ich danke Ihnen in zweifacher Ausfertigung.",

  season: {
    donation: {
      before: "", table: "<p>Die Dose ist neu beschriftet: <b>„Bank am Hauptweg. Ziel: {target} €.“</b> Darunter, kleiner: „Zum Ausruhen. Oder falls jemand reden möchte. Nicht ich. Jemand.“</p>",
      reached: "<p>Auf der Dose klebt ein Zettel: „Ziel erreicht. Die Bank steht.“ Weitere Spenden gehen an das Vereinsheim. Es braucht dringend ein Kissen für die Bank.</p>",
      goalThanks: "Am Hauptweg steht jetzt eine Bank. Drüben am Zaun tut jemand so, als habe sie davon noch nichts gehört.",
      thanks: "{n} € gespendet. Die Dose klappert wie eine alte Bekannte.",
    },
    weekChange: {
      2: "Ihr erster Montag im Amt. Frau Kowalke hat Ihnen drei Entwürfe hingelegt und einen Bleistift, der schon gespitzt ist. Sie sagt, sie werde sich an alles halten. Es klang wie eine Drohung an sich selbst.",
      3: "Ihr Nachtrag hing eine Woche im Schaukasten. Er wurde gelesen. Man erkennt es an den Nasenabdrücken, drei verschiedene.",
      4: "Auf dem Hauptweg redet man über § 22. Man hört auf, wenn Frau Kowalke kommt. Sie hört dann auch auf, nämlich mit dem Kommen.",
      5: "In Frau Kowalkes Kalender ist ein Feld in dieser Woche leer. Sie hat es mit dem Lineal eingerahmt, damit niemand es für ein Versehen hält.",
      6: "Frau Kowalke trägt das Klemmbrett jetzt unter dem anderen Arm. Sie sagt, der eine habe Abwechslung gebraucht. Der Arm hat sich dazu nicht geäußert.",
      7: "Der Bezirksverband hat einen Fragebogen geschickt. Vierzig Fragen, und alle handeln von Ihnen. Frau Kowalke spitzt seit Samstag Bleistifte. Es sind jetzt sehr kurze Bleistifte.",
      8: "Die letzte Woche. Am Sonntag um 18 Uhr ist <b>Große Begehung</b>, diesmal zu zweit. Erst prüft sie Sie. Dann prüfen Sie sie. Sie hat dafür schon geharkt. Zweimal quer.",
    },
    verdicts: {
      exemplary: [
        "Keine Beanstandung beim Zweiten Vorsitz. Frau Kowalke spricht von einem guten Beispiel. Sie hat es gemessen, es ist 1 : 1.",
        "Keine Beanstandung, und das unter Ihrem eigenen Nachtrag. Es gibt Vorstände, die an sich selbst gescheitert sind. Sie wohnen jetzt alle in Bielefeld.",
        "Keine Beanstandung. Das zweite Klemmbrett lag bei der Begehung neben dem ersten. Es hat sich gut benommen.",
        "Keine Beanstandung. Frau Kowalke hat Ihnen den Bleistift hingehalten, damit Sie das Kreuz selbst machen. Dann hat sie es doch lieber nachgezogen.",
        "Keine Beanstandung. Die Vorsitzende hat heute etwas übersprungen: ihren Verdacht.",
        "Keine Beanstandung. Frau Kowalke war um Punkt 18 Uhr da. Sie erwähnt es eigens. Neuerdings, sagt sie, müsse man damit nicht mehr rechnen.",
        "Keine Beanstandung. Es ging so schnell, dass Frau Kowalke zum Schluss noch geprüft hat, ob sie geprüft hat.",
        "Keine Beanstandung bei der Großen Begehung. Das Formular hat dafür eine eigene Zeile. Sie war noch nie benutzt und quietscht.",
      ],
      pumpkinGodparent: [
        "Keine Beanstandung. Günther hat sich nach Ihrem neuen Amt erkundigt. Er möchte wissen, ob dienstags trotzdem noch geht.",
        "Keine Beanstandung. Günther hält sich ebenfalls an Ihren Nachtrag. Er hat nichts daran geändert, also muss es gestimmt haben.",
        "Keine Beanstandung. Günther hat Ihre Dienstgänge verfolgt, soweit ein Zaun das zulässt. Er findet Ihren Gang amtlich, aber freundlich.",
        "Keine Beanstandung. Günther sagt zu § 22 nichts. Er sagt es sehr nachdenklich.",
        "Keine Beanstandung. Günther hat Frau Kowalke ohne Klemmbrett gesehen und sie trotzdem erkannt.",
        "Keine Beanstandung. Günther hat die Begehung verschlafen. Bei ihm heißt das Wachstum.",
        "Keine Beanstandung. Günther hat als Referenz für Sie unterschrieben. Es ist nur ein Abdruck, aber ein sehr runder.",
        "Keine Beanstandung bei der Großen Begehung. Günther hat für beide Vorsitze die Mütze gezogen. Es war Wind, aber der richtige.",
      ],
      tolerated: [
        "Es liegt ein Verstoß vor. Frau Kowalke hat ihn an den Zweiten Vorsitz weitergeleitet. Dort liegen Sie nun beide.",
        "Es liegt ein Verstoß vor. Die Vorsitzende war gerade befangen. Es ging schnell vorüber.",
        "Es liegt ein Verstoß vor. Er wurde in die Mappe „Kollegiales“ gelegt. Sie ist neu und riecht noch nach Laden.",
      ],
      standoff: ["Die Beanstandungen wurden nicht weiter verfolgt. Frau Kowalke hat gehustet und umgeblättert."],
      warning: [
        "Ihnen wird hiermit die <b>erste Abmahnung</b> erteilt. Als Zweiter Vorsitz erhalten Sie auch gleich den Durchschlag. Bitte heften Sie sich ab.",
        "Ihnen wird hiermit die <b>zweite Abmahnung</b> erteilt. Der Bezirksverband hat angerufen und gefragt, ob es sich um denselben Vorstand handle. Noch eine, und das Klemmbrett geht zurück.",
        "Ihnen wird hiermit die <b>dritte Abmahnung</b> erteilt. Frau Kowalke hat sie unterschrieben und Ihnen dann das zweite Klemmbrett aus der Hand genommen. Vorsichtig. Es hat ja nichts getan.",
      ],
    },
    outlook: {
      1: "P. S.: Ab Montag erlassen Sie die Nachträge. Ich habe Ihnen drei Entwürfe hingelegt. Ich habe keinen Lieblingsentwurf. Er liegt oben.",
      2: "P. S.: Der Bezirksverband hat einen Paragrafen gefunden. Ich dachte, ich hätte ihn gut versteckt. Er steht in der Satzung.",
      3: "P. S.: Ich habe diese Woche ein Formular ausgefüllt und weiß nicht, bei wem man es abgibt. Bisher war das immer ich.",
      4: "P. S.: Nächste Woche habe ich frei. Einen Tag. Ich übe schon. Bis jetzt schaffe ich elf Minuten.",
      5: "P. S.: Ich schlafe neuerdings gut. Ich sage das nur, falls es einmal auffallen sollte.",
      6: "P. S.: Vom Bezirksverband kommt ein Fragebogen über Sie. Ich weiß fast alle Antworten. Eine weiß ich nicht, und die betrifft mich.",
      7: "P. S.: Nächsten Sonntag ist Große Begehung. Danach ist über § 22 zu entscheiden. Ich habe gut geschlafen. Ich habe nur sehr spät damit angefangen.",
    },
    monday: {
      newYear: [
        { says: "Guten Morgen, Zweiter Vorsitz. … Ich wollte hören, wie das klingt. Es klingt, als wären hier zwei.",
          answers: [
            { t: "Guten Morgen, Erster Vorsitz.", a: "Ja. So herum stimmt es. Man wusste vorher ja nie, wozu man „Erste“ sagt.", p: 8 },
            { t: "Womit fangen wir an?", a: "„Wir.“ … Mit Unkraut. Auch im Vorstand fängt es immer mit Unkraut an.", p: 7 },
            { t: "Bekomme ich ein Gehalt?", a: "Sie bekommen einen Bleistift. Er ist halb voll.", p: 0 } ] },
      ],
      good: [
        { says: "Ihr Nachtrag hängt. Ich habe ihn mit vier Reißzwecken befestigt. Üblich sind drei. Man soll sehen, dass er dem Haus wichtig ist.",
          answers: [
            { t: "Das ehrt mich.", a: "Die vierte war übrig. … Nein. Sie war nicht übrig.", p: 8 },
            { t: "Halten Sie ihn für sinnvoll?", a: "Ich halte ihn für gültig. Das ist mehr. Sinnvoll ist auch ein Regenschirm.", p: 6 },
            { t: "Drei hätten gereicht.", a: "Mir haben früher auch drei gereicht.", p: -1 } ] },
        { says: "Ich wurde heute auf dem Weg gegrüßt. Von der Vier. Sie hat gesagt, Sie hätten es ihr erlaubt. Ich habe zurückgegrüßt. Ich war nicht vorbereitet.",
          answers: [
            { t: "Wie war es?", a: "Kurz. Freundlich. Ich habe danach nachgesehen, ob mir etwas fehlt. Es war alles da.", p: 8 },
            { t: "Das kommt jetzt öfter vor.", a: "Dann lege ich mir einen zweiten Gruß zu. Für Werktage.", p: 7 },
            { t: "Erlaubt habe ich nichts.", a: "Dann war es ein wilder Gruß. Ich lasse ihn stehen. Er blüht vielleicht.", p: 3 } ] },
        { says: "Man fragt mich, ob ich etwas abgeben könne. Ich habe es geübt. Ich habe der Amsel die Aufsicht über das Vogelbad gegeben. Sie nimmt es sehr locker.",
          answers: [
            { t: "Und wie fühlt es sich an?", a: "Ich habe nur viermal nachgesehen. Beim vierten Mal war sie beleidigt. Ich verstehe sie.", p: 8 },
            { t: "Geben Sie mir auch etwas ab.", a: "Den Regenmesser. Aber nur ansehen. … Gut. Auch ablesen.", p: 8 },
            { t: "Eine Amsel ist kein Mitglied.", a: "Sie ist jeden Morgen da. Das schaffen nicht alle Mitglieder.", p: 0 } ] },
        { says: "Ich habe gestern Abend das Klemmbrett in die Schublade gelegt und sie zugemacht. Dann stand ich da. Mit zwei Händen.",
          answers: [
            { t: "Was haben Sie mit ihnen gemacht?", a: "Tee. Mit beiden. Man hat dann eine Tasse in der einen und eine in der anderen. Ich habe zu viel gekocht.", p: 8 },
            { t: "Man gewöhnt sich daran.", a: "Das befürchte ich ja.", p: 6 },
            { t: "Und was war mit den Notizen?", a: "Ich habe mir etwas gemerkt. Einfach so. Im Kopf. Es war gar nicht so voll dort.", p: 4 } ] },
        { says: "Ich bin heute mitten auf dem Hauptweg stehen geblieben. Es gab keinen Grund. Ich habe einen gesucht. Dann habe ich mir die Wolken angesehen, damit es nach etwas aussieht.",
          answers: [
            { t: "Was waren es für Wolken?", a: "Drei. Nicht ausgerichtet. Ich habe es ihnen durchgehen lassen.", p: 8 },
            { t: "Stehenbleiben ist erlaubt.", a: "Ich weiß. Ich habe es nachgeschlagen. Im Stehen.", p: 7 },
            { t: "Hoffentlich standen Sie nicht im Weg.", a: "Zwei Ameisen mussten ausweichen. Ich habe mich entschuldigt. Bei beiden einzeln.", p: 0 } ] },
        { says: "Ich habe aufgeschrieben, was ich außer Vorsitzende noch bin. Nachbarin. Zweite Stimme im Chor, ruhend. Günthers … Umfeld. Es kam mehr zusammen, als auf das Blatt passte.",
          answers: [
            { t: "„Nachbarin“ steht zu Recht ganz oben.", a: "Das ist alphabetisch. … Nein. Ist es nicht.", p: 9 },
            { t: "Und wohin mit dem Rest?", a: "Ich habe das Blatt umgedreht. Dort war Platz. Ich drehe Blätter sonst nie um.", p: 8 },
            { t: "Reicht der Vorsitz denn nicht?", a: "Dem Verein schon.", p: 0 } ] },
        { says: "Diese Woche ist Große Begehung. Ich habe meine Töpfe nachgemessen. Dann habe ich einen verrückt. Und dann wieder gerade. Fast. Ich sage nicht, welchen.",
          answers: [
            { t: "Ich werde genau hinsehen.", a: "Bitte. Es ist so lange her, dass bei mir jemand etwas gesucht hat.", p: 9 },
            { t: "Sind Sie aufgeregt?", a: "Ich habe heute früh die Harke gegrüßt. Mit Namen.", p: 7 },
            { t: "Ich winke Sie einfach durch.", a: "Unterstehen Sie sich.", p: 0 } ] },
      ],
    } satisfies Partial<Record<MondayKind | "newYear", Talk[]>>,

    scenes: {
      1: {
        title: "Das zweite Klemmbrett",
        pages: [
          { image: "stern", text: `<p>Es klopft. Dreimal, gleiche Abstände. Manches ändert sich nicht mit dem Amt.</p><p class="speech">„Kowalke. Es ist dienstlich. Diesmal für uns beide.“</p>` },
          { image: "mild", when: "past:friendship", text: `<p class="speech">„Heute ist Donnerstag. Ich sage also Sie. Ich denke aber manchmal Du. Das ist nicht protokollpflichtig.“</p>` },
          { image: "caught", when: "leverage", text: `<p class="speech">„Zwischen uns liegt noch ein Abkommen. Eine Seite, Rückseite durchgestrichen. Ich habe es mitgebracht. Es war die ganze Zeit schwerer als das Klemmbrett.“</p>` },
          { image: "stern", text: `<p>Sie hat zwei Klemmbretter unter dem Arm. Das eine kennen Sie. Das andere ist aus hellem Holz, und oben, wo die Klemme sein müsste, ist nur ein Loch.</p><p class="speech">„Ihres. Es hat keine Feder. Die Feder verdient man sich.“</p>` },
        ],
        answers: [
          { when: "leverage", t: "Dann beenden wir das Abkommen. Ohne Bedingungen.", remember: "truceEnded", pumpkin: "friend", p: 14, a: "Einfach so. Sie zerreißen es ja gar nicht. … Sie falten es. Ein Schiffchen. Darf ich es Günther zeigen? Er fragt dienstags manchmal, ob Sie böse sind." },
          { t: "Ich werde gut darauf aufpassen.", remember: "boardKept", p: 10, a: "Das hoffe ich. Es ist aus dem Regalbrett, an dem Horst die Vereinskasse aufgestellt hatte. Es ist an Verantwortung gewöhnt." },
          { t: "Wie hält das Papier ohne Feder?", remember: "boardAsked", p: 9, a: "Mit dem Daumen. Ich habe es elf Jahre so gemacht. Man lernt dabei, was wichtig ist. Den Rest nimmt der Wind." },
          { t: "Eigentlich wollte ich nur gärtnern.", remember: "boardShrugged", p: -6, a: "Ja. Das wollte ich auch einmal." },
        ],
        after: [
          { image: "mild", when: "!boardShrugged", text: `<p>An der Tür dreht sie sich um.</p><p class="speech">„Ab Montag erlassen Sie die Nachträge. Ich werde mich daran halten. Sie werden sich wundern, wie sehr.“</p>` },
          { image: "stern", when: "boardShrugged", text: `<p>Sie legt das Klemmbrett auf den Tisch, richtet es an der Kante aus und geht. Es liegt am Morgen noch genauso da. Es wirkt, als könne es warten.</p>` },
        ],
      },
      2: {
        title: "Ihr erster Nachtrag",
        pages: [
          { image: "stern", text: `<p>Es klopft, aber etwas ist anders. Frau Kowalke steht sehr vorsichtig da.</p><p class="speech">„Ich halte mich an Ihren Nachtrag. Ich möchte das betonen, bevor Sie etwas sehen.“</p>` },
          { image: "caught", when: "rule:symmetry", text: `<p>Sie trägt zwei Brillen, links und rechts eine Schürzentasche und in jeder Hand eine halbe Gießkanne.</p><p class="speech">„Spiegelbildlich. Das Schwierigste war der Dutt. Ich habe jetzt zwei. Bitte sagen Sie nichts.“</p>` },
          { image: "caught", when: "rule:greeting", text: `<p class="speech">„Ein Gespräch am Tag mit der Vorsitzenden. Ich bin auch Mitglied. Ich habe also heute früh mit mir gesprochen. Ich habe mich nicht ausreden lassen.“</p>` },
          { image: "caught", when: "rule:afterHours", text: `<p class="speech">„Ab achtzehn Uhr ruht das Werkzeug. Um siebzehn Uhr neunundfünfzig stand ich mit der Schere in der Rose. Halb. Die Rose hängt seitdem in der Schere und die Schere in der Rose. Wir warten auf morgen.“</p>` },
          { image: "caught", when: "rule:privacy", text: `<p class="speech">„Eine Mindesthöhe. Meine Hecke war immer auf den Zentimeter richtig. Jetzt muss sie wachsen. Ich sitze daneben und feuere sie an. Leise. Ich kann das nicht gut.“</p>` },
          { image: "caught", when: "rule:gifts", text: `<p class="speech">„Keine Zuwendungen. Die Amsel hat mir heute Morgen eine Feder hingelegt. Ich habe sie zurückgegeben. Gegen Quittung. Sie hat nicht unterschrieben, sie hat nur geschaut.“</p>` },
          { image: "caught", when: "rule:cash", text: `<p class="speech">„Höchstens zwanzig Euro in der Kasse. Ich hatte einundzwanzig. Ich habe einen Euro auf den Hauptweg gelegt und gewartet, bis ihn jemand findet. Es hat vier Stunden gedauert. Es war die Zwölf. Sie hat ihn gemeldet. Bei mir.“</p>` },
        ],
        answers: [
          { t: "Ich mache mit. Zu zweit ist es halb so streng.", remember: "joined", p: 13, a: "Sie wollen … dasselbe tun? Absichtlich? Ich habe vierzig Jahre lang Nachträge geschrieben. Dass sich jemand danebenstellt, war nicht vorgesehen." },
          { t: "So streng war es nicht gemeint. Ich schreibe eine Auslegung dazu.", remember: "clarified", p: 10, a: "Eine Auslegung. „Gemeint ist: nach Kräften.“ Das ist ein schöner Satz. Dürfte ich ihn rückwirkend verwenden? Ab 1974?" },
          { t: "Erlassen ist erlassen.", remember: "hard", p: -7, a: "Natürlich. Das ist die richtige Antwort. Ich habe sie auch immer gegeben. Ich wusste nicht, dass man sie so weit hört." },
        ],
        after: [
          { image: "mild", when: "joined", text: `<p>Bis es dunkel ist, halten Sie beide sich so genau an den Nachtrag, dass die Vier vom Hauptweg aus applaudiert.</p>` },
          { image: "mild", when: "clarified", text: `<p>Am Morgen hängt neben Ihrem Nachtrag ein Zettel in ihrer Schrift: „Gemeint ist: nach Kräften.“ Er ist mit vier Reißzwecken befestigt.</p>` },
          { image: "stern", when: "hard", text: `<p>Sie nickt und geht nach Hause, streng nach Vorschrift. Sie braucht dafür doppelt so lange wie sonst.</p>` },
        ],
      },
      3: {
        title: "Paragraf 22",
        pages: [
          { image: "stern", text: `<p>Es klopft. Frau Kowalke hält die Satzung in der Hand. Zwischen den Seiten steckt ein Brief als Lesezeichen.</p><p class="speech">„Vom Bezirksverband. Man hat dort gelesen. Ich weiß nicht, wer damit angefangen hat.“</p>` },
          { image: "caught", text: `<p class="speech">„Paragraf 22. ‚Der Vorsitz endet, sobald jemand Geeignetes gefunden ist.‘ Der ist von mir. Ich war jung und sicher, dass das nie geschieht. Es war ein Paragraf für niemanden.“</p>` },
          { image: "stern", text: `<p>Sie liest den Brief vor, mit dem Finger unter der Zeile.</p><p class="speech">„Man fragt freundlich an, ob <b>Sie</b> geeignet seien. Freundlich! Um Auskunft wird bis zur Großen Begehung gebeten. Von mir.“</p>` },
          { image: "caught", when: "cold", text: `<p class="speech">„Ich habe ‚wird geprüft‘ geantwortet. Das ist nicht gelogen. Ich prüfe Sie ja seit Jahren.“</p>` },
          { image: "mild", when: "warm", text: `<p class="speech">„Das Dumme ist: Ich müsste ‚ja‘ schreiben. Und dann hätte ich dienstags Zeit, mittwochs Zeit, und sonntags um achtzehn Uhr hätte ich auch Zeit.“</p>` },
        ],
        answers: [
          { t: "Was möchten Sie denn?", remember: "askedWish", p: 13, a: "Danach fragt das Formular nicht. … Es fragt sonst auch niemand. Darf ich die Antwort nachreichen?" },
          { t: "Ich habe nicht vor, Sie abzulösen.", remember: "reassured", p: 10, a: "Das sagen Sie. Der Paragraf sagt etwas anderes, und ich habe ihn sehr klar formuliert. Leider. Ich konnte das immer gut." },
          { t: "Dann melde ich mich hiermit als geeignet.", remember: "applied", p: -5, a: "Eingegangen. Mit Uhrzeit. Man muss Ihnen lassen, dass Sie es ordentlich vorgetragen haben." },
        ],
        after: [
          { image: "stern", text: `<p>Sie klappt die Satzung zu und klemmt sie unter den Arm. Bei § 22 ragt der Brief ein Stück heraus. Sie schiebt ihn hinein. Er ragt wieder heraus.</p>` },
        ],
      },
      4: {
        title: "Antrag der Vorsitzenden",
        pages: [
          { image: "stern", text: `<p>Es klopft. Frau Kowalke steht zwei Schritte vor der Tür, dort, wo sonst Sie stehen, wenn Sie etwas von ihr wollen.</p><p class="speech">„Ist hier die Antragsstelle?“</p>` },
          { image: "caught", text: `<p>Sie reicht Ihnen ein Formular. Es ist mit der Schreibmaschine ausgefüllt. An einer Stelle wurde etwas getippt, gelöscht und noch einmal getippt.</p><p class="speech">„Antragstellerin: Kowalke, I. Beantragt wird: <b>ein Tag ohne Klemmbrett</b>. Begründung: … Ich habe das Feld frei gelassen. Es ist mir keine eingefallen, die nach etwas klingt.“</p>` },
          { image: "mild", when: "askedWish", text: `<p class="speech">„Sie hatten gefragt, was ich möchte. Ich hatte gesagt, ich reiche es nach. Das ist es. Es ist nicht groß.“</p>` },
          { image: "stern", when: "applied", text: `<p class="speech">„Sie sind ja ohnehin geeignet. Dann können Sie einen Tag lang üben.“</p>` },
          { image: "caught", text: `<p>Zum ersten Mal liegt der Stempel auf Ihrer Seite des Tisches. Sie sieht nicht hin. Sie sieht sehr deutlich nicht hin.</p>` },
        ],
        answers: [
          { t: "Genehmigt. Eine Begründung ist nicht erforderlich.", remember: "granted", p: 13, a: "Nicht erforderlich? … Das hätte ich gern früher gewusst. Ich habe zwei Abende daran gesessen." },
          { t: "Anders genehmigt: zwei Tage.", remember: "twoDays", p: 11, a: "Zwei! Das ist … das ist genau das, was ich immer mache. Ich wusste nicht, dass es sich so anfühlt. Ich nehme erst einmal einen. Den anderen hebe ich auf." },
          { t: "Die dritte Ausfertigung fehlt.", remember: "postponed", p: -8, a: "Tatsächlich. Sie haben recht. Ich habe so lange mit mir gerungen, dass ich darüber das Kohlepapier vergessen habe." },
        ],
        after: [
          { image: "mild", when: "!postponed", text: `<p>Sie nehmen den Stempel. Er ist schwerer, als er aussieht. Frau Kowalke pustet die Tinte trocken und faltet das Blatt so klein, dass es in die Brusttasche passt.</p>` },
          { image: "stern", when: "postponed", text: `<p>Um Mitternacht schiebt jemand etwas unter der Tür hindurch. Es ist die dritte Ausfertigung. Unten steht: „In Vertretung genehmigt. K.“ Der Stempel ist sehr blass.</p>` },
        ],
      },
      5: {
        title: "Der freie Tag",
        pages: [
          { image: "private", text: `<p>Es klopft. Nur einmal. Frau Kowalke steht da und weiß nicht, wohin mit den Händen. Sie probiert die Schürze, den Rücken, dann hält sie die eine mit der anderen fest.</p><p class="speech">„Ich habe heute frei. Ich bin seit sieben Uhr damit beschäftigt. Dürfte ich … mitgehen? Auf den Weg?“</p>` },
          { image: "private", text: `<p>Es ist Abend, die Lauben haben Licht. Privat war sie seit 2009 nicht mehr hier. Sie geht in der Mitte des Weges, als sei links und rechts frisch gestrichen.</p>` },
          { image: "nine", when: "!nine:0", text: `<p>Die Neun kommt aus dem Farn. Sie hält einen Rechen, mit beiden Händen. Er glänzt.</p><p class="speech">„Den hatte ich mir geliehen“, sagt sie. „Für einen Nachmittag.“</p><p>Frau Kowalke fährt mit dem Daumen über den Stiel. „Guten Abend, Renate“, sagt sie. „Es war ein langer Nachmittag. Danke, dass du ihn geölt hast.“</p>` },
          { image: "nine", when: "nine:0", text: `<p>Die Neun grüßt aus dem Farn. Neben ihr lehnt ein Rechen. Alle drei sehen ihn an.</p><p class="speech">„Guten Abend, Renate“, sagt Frau Kowalke. Mehr sagt niemand. Der Rechen bleibt noch.</p>` },
          { image: "four", when: "!four:0", text: `<p>Bei der Vier wird es still. Dann schiebt jemand einen Stuhl heran. Er hat ein Kissen und ein Schild, es ist älter als dieser Abend: „Reserviert, 1. Vorsitz“.</p><p class="speech">„Der steht seit vierzehn Jahren hier“, sagt die Vier und lacht ausnahmsweise nicht.</p><p>„Guten Abend, Jutta. Fünf Minuten“, sagt Frau Kowalke. Es werden vierzig.</p>` },
          { image: "four", when: "four:0", text: `<p>Bei der Vier wird gelacht. Als Sie vorbeikommen, winken alle. Es ist kein Stuhl frei.</p><p class="speech">„Guten Abend, Jutta“, sagt Frau Kowalke. Sie bleibt etwas länger stehen, als das Grüßen dauert. Mit dem Fuß im Takt.</p>` },
          { image: "twelve", when: "!twelve:0", text: `<p>Die Zwölf wartet auf der Markierung. Sie blättert in ihrem Block, vor und zurück.</p><p class="speech">„Ich habe nichts zu melden“, sagt sie schließlich. „Ich habe den ganzen Tag gesucht.“</p><p>„Das macht nichts, Edelgard“, sagt Frau Kowalke. „Ich wäre auch so gekommen.“ Die Zwölf muss das zweimal aufschreiben.</p>` },
          { image: "twelve", when: "twelve:0", text: `<p>Die Zwölf steht hinter ihrem Zaun und notiert: „20:12 Uhr. Vorsitzende, ohne Klemmbrett.“ Sie streicht es durch. Dann schreibt sie: „20:12 Uhr. Besuch.“</p><p class="speech">„Guten Abend, Edelgard“, sagt Frau Kowalke.</p>` },
          { image: "private", when: "benchSaved", text: `<p>Auf dem Rückweg setzen Sie sich auf die neue Bank. Sie prüft nicht, ob sie gerade steht. Man merkt, wie sie nicht prüft.</p>` },
          { image: "private", text: `<p>Am Tor bleibt sie stehen.</p><p class="speech">„Ich kenne sie alle mit Vornamen. Ich habe das nur nie verwendet. … Es war schön. Ich habe es zweimal überprüft. Das ist sehr beunruhigend.“</p>` },
        ],
        answers: [
          { t: "Sollen wir das wiederholen?", remember: "again", p: 14, a: "Wiederholen. Donnerstags vielleicht. Dienstags habe ich Günther, mittwochs die Zwölf. Sehen Sie? Mein Kalender ist auf einmal voll, und nichts davon ist dienstlich." },
          { t: "Es ist ja auch Ihr Weg.", remember: "yourPath", p: 11, a: "Meiner. Ich habe ihn vierzig Jahre lang gefegt. Es ist mir nie eingefallen, darauf spazieren zu gehen." },
          { t: "Morgen dann wieder mit Klemmbrett.", remember: "backToWork", p: -6, a: "Ja. … Ja. Sie haben recht. Es war ja nur ein Tag beantragt." },
        ],
        after: [
          { image: "private", when: "!backToWork", text: `<p>Sie geht die zwölf Schritte zu ihrer Laube. Auf halber Strecke hört man sie summen. Es ist nicht § 3. Es ist einfach ein Lied.</p>` },
          { image: "stern", when: "backToWork", text: `<p>Sie sieht auf ihre Hände. Dann geht sie hinein. Drinnen hört man, wie eine Schublade aufgezogen wird.</p>` },
        ],
      },
      6: {
        title: "Überzogen",
        pages: [
          { image: "private", text: `<p>Es klopft nicht. Es ist kurz vor acht, und es klopft nicht. Nach zehn Minuten gehen Sie hinüber und klopfen selbst. Dreimal, gleiche Abstände.</p>` },
          { image: "private", when: "!backToWork", text: `<p>Frau Kowalke liegt im Liegestuhl und schläft. Das Klemmbrett dient als Sonnenschutz, obwohl keine Sonne mehr da ist.</p>` },
          { image: "stern", when: "backToWork", text: `<p>Frau Kowalke liegt im Liegestuhl und schläft. Das Klemmbrett hält sie mit beiden Armen fest, wie andere Leute ein Kissen.</p>` },
          { image: "caught", text: `<p>Sie fährt hoch.</p><p class="speech">„Wie spät … Acht? Ich habe die Mittagsruhe überzogen. Um fünf Stunden! Das ist ein Verstoß. Und zwar meiner.“</p>` },
          { image: "caught", text: `<p class="speech">„Und? Was ist passiert, während ich nicht hingesehen habe?“</p><p>Sie überlegen. Die Vier hat gelacht. Die Zwölf hat gekämmt. Es ist nichts passiert.</p><p class="speech">„Nichts“, wiederholt sie. „Es ging also auch so.“ Sie bemerkt eine Wolldecke über ihren Knien. „Die ist nicht von mir.“</p>` },
        ],
        answers: [
          { t: "Das war kein Verstoß. Das war Feierabend.", remember: "restKept", p: 13, a: "Feierabend. Ich kenne das Wort aus Nachträgen. Ich wusste nicht, dass man davon Abdrücke im Gesicht bekommt." },
          { t: "Ich hatte solange die Aufsicht.", remember: "keptWatch", p: 11, a: "Sie haben aufgepasst? Die ganze Zeit? … Dann war ich gar nicht unbeaufsichtigt. Dann war ich vertreten." },
          { t: "Das müsste ich eigentlich notieren.", remember: "napNoted", p: -7, a: "Ja. Fünf Stunden, liegend. Schreiben Sie ruhig. Ich diktiere es Ihnen, dann stimmt es wenigstens." },
        ],
        after: [
          { image: "mild", when: "!napNoted", text: `<p>Sie faltet die Decke zusammen, Kante auf Kante, und sieht über die Zäune. In drei Lauben ist noch Licht.</p><p class="speech">„Morgen bringe ich sie zurück. Ich weiß nur nicht, wem. Da muss ich wohl überall fragen.“</p>` },
          { image: "stern", when: "napNoted", text: `<p>Sie liest Ihren Eintrag durch und setzt ein fehlendes Komma. Dann faltet sie die Decke zusammen. Sie legt sie nicht weg. Sie weiß nicht, unter welchem Buchstaben.</p>` },
        ],
      },
      7: {
        title: "Frage vierzig",
        pages: [
          { image: "stern", text: `<p>Es klopft. Frau Kowalke bringt einen Fragebogen mit, elf Seiten, und einen sehr kurzen Bleistift.</p><p class="speech">„Eignungsgutachten. Über Sie. Vierzig Fragen. Ich habe neununddreißig beantwortet. Es war nicht schwer. Ich hatte die Unterlagen.“</p>` },
          { image: "stern", when: "applied", text: `<p class="speech">„Ihre eigene Erklärung liegt als Anlage 1 bei. Sie haben sich ja bereits für geeignet befunden. Das hat mir eine Seite erspart.“</p>` },
          { image: "mild", when: "!napNoted", text: `<p class="speech">„Frage 31. ‚Kann die Person ein Auge zudrücken?‘ Ich habe ‚ja‘ geschrieben. Und in Klammern: ‚Ich hatte dabei beide zu.‘“</p>` },
          { image: "stern", when: "napNoted", text: `<p class="speech">„Frage 31. ‚Erkennt die Person Verstöße?‘ Ich habe ‚ja‘ geschrieben. Und in Klammern: ‚Auch schlafende.‘“</p>` },
          { image: "caught", text: `<p>Sie blättert auf die letzte Seite. Dort ist oft radiert worden. Das Papier ist an der Stelle ganz dünn.</p><p class="speech">„Frage 40. ‚Wird die bisherige Vorsitzende danach noch benötigt?‘ Zwei Kästchen. Ich bin befangen. Das müssten Sie ausfüllen.“</p>` },
        ],
        answers: [
          { t: "Ja. Das Kreuz mache ich selbst.", remember: "stillNeeded", p: 14, a: "Sie haben gar nicht überlegt. Ich habe mitgezählt. Es war nicht einmal eine Sekunde. … Drücken Sie bitte nicht so fest auf. Oder doch." },
          { t: "Dafür ist ein Kästchen zu klein. Da gehört ein Satz hin.", remember: "neededWords", p: 11, a: "Ein Satz? Am Rand? Dort steht ausdrücklich ‚Rand freihalten‘. … Schreiben Sie. Ich halte Ihnen das Blatt fest." },
          { t: "Das klärt sich am Sonntag. Mit § 22.", remember: "leftOpen", p: -7, a: "Gewiss. Es eilt ja nicht. Ich habe die Frage auch nur sechs Tage lang angesehen." },
        ],
        after: [
          { image: "private", when: "stillNeeded", text: `<p>Sie betrachtet das Kreuz. Es ist schief und geht über den Rand hinaus. Sie radiert es nicht weg. Sie legt den Radiergummi sogar ein Stück zur Seite.</p>` },
          { image: "private", when: "neededWords", text: `<p>Es werden drei Sätze, einmal um das ganze Blatt herum. Zum Lesen muss sie es drehen. Sie dreht es noch, als sie schon auf dem Weg nach Hause ist.</p>` },
          { image: "stern", when: "leftOpen", text: `<p>Sie steckt den Bogen in den Umschlag, ohne ihn zuzukleben. Nachts brennt drüben lange Licht. Man hört radieren.</p>` },
        ],
      },
      8: {
        title: "Zwei Unterschriften",
        pages: [
          { image: "stern", text: `<p>Es klopft. Frau Kowalke bringt das Protokoll der Großen Begehung mit. Es ist noch leer. Sie möchte, wie sie sagt, vorher über das Ende sprechen.</p>` },
          { image: "caught", text: `<p class="speech">„Unten sind zwei Zeilen. ‚Erster Vorsitz‘ und ‚Zweiter Vorsitz‘. In die zweite habe ich seit 1974 einen Strich gemacht. Es ist jedes Jahr derselbe Strich. Ich kann ihn sehr gut.“</p>` },
          { image: "mild", when: "again", text: `<p class="speech">„Ich hatte übrigens wieder einen freien Abend. Unbeantragt. Es ist niemandem etwas passiert.“</p>` },
          { image: "stern", when: "backToWork", text: `<p class="speech">„Ich habe das Klemmbrett heute den ganzen Tag getragen. Es ist mir zum ersten Mal schwer vorgekommen. Das liegt sicher am Holz.“</p>` },
          { image: "caught", text: `<p class="speech">„Am Sonntag ist auch über § 22 zu befinden. Ganz gleich, wie es ausgeht: Auf diesem Blatt brauche ich vorher Ihre Unterschrift.“</p><p>Sie hält Ihnen den Füller hin. Er ist von Horst.</p>` },
        ],
        answers: [
          { t: "Nebeneinander ist auch Platz.", remember: "signedBeside", p: 14, a: "Nebeneinander. Das Formular sieht untereinander vor. … Das Formular habe ich gemacht. Rücken Sie ein Stück." },
          { t: "Ich unterschreibe gern. Unter Ihnen.", remember: "signedBelow", p: 10, a: "Leserlich. Mit Punkt. Ich habe den Strich diesmal nicht gebraucht. Meine Hand hat trotzdem kurz gezuckt." },
          { t: "Unterschreiben Sie allein. Wie immer.", remember: "unsigned", p: -8, a: "Wie immer. Gewiss. Ich kann den Strich ja." },
        ],
        after: [
          { image: "mild", when: "!unsigned", text: `<p>Sie hält das Blatt ans Licht. Zwei Namen, noch feucht. Sie legt kein Löschpapier darauf. Sie wartet einfach.</p>` },
          { image: "stern", when: "unsigned", text: `<p>Der Strich gerät ihr diesmal nicht ganz gerade. Sie sieht ihn an, als sei er ihr fremd.</p>` },
        ],
      },
    } satisfies Record<number, Scene>,

    /* Große Begehung in Woche 8: Rückblick, Stellungnahmen der Nachbarn, Gegenbegehung, dann der Ausgang */
    finale: {
      title: "Die Große Begehung, zu zweit",
      opening: "Sonntag, achtzehn Uhr. Ich eröffne die Große Begehung. Zuerst prüfe ich Sie. Danach prüfen Sie mich. Ich weise darauf hin, dass ich bei beidem sehr aufgeregt sein werde. Bei einem davon zeige ich es nicht.",
      recordTitle: "Ihre Akte, zweiter Band",
      record: `<p>Frau Kowalke setzt sich auf die Stufe Ihrer Laube. Der Ordner ist neu. Er hat einen Rücken, auf dem zwei Namen Platz hätten.</p>`,
      memoriesTitle: "Unter „Sonstiges“",
      memories: `<p>Das Register ist diesmal schon beschriftet. Sie muss nicht suchen.</p>`,
      statementsTitle: "Stellungnahme der Mitglieder",
      counterTitle: "Die Gegenbegehung",
      counter: [
        { image: "stern", text: `<p>Dann geht Frau Kowalke durch die Reihe der Trittplatten auf ihre Parzelle, dreht sich um und ist jetzt die andere Seite.</p><p class="speech">„Parzelle Kowalke. Bitte sehr. Sie haben das Klemmbrett, ich habe nichts zu verbergen. Fangen Sie bei den Töpfen an.“</p>` },
      ] satisfies Page[],
      trap: { text: `<p>Drei Töpfe, exakt ausgerichtet. Sie gehen in die Hocke. Der dritte steht einen Fingerbreit zu weit links.</p><p>Frau Kowalke sieht in den Himmel und pfeift. Sie kann nicht pfeifen.</p>`,
        seen: "Der dritte Topf steht schief.", missed: "Hier ist alles in Ordnung.",
        seenReply: `<p class="speech">„Ich weiß. Ich habe ihn heute früh verrückt. Ich wollte nur wissen, ob Sie hinsehen. … Sie sehen hin.“</p><p>Sie schiebt ihn zurück. Es dauert keine Sekunde. Der Topf kennt den Weg.</p>`,
        missedReply: `<p class="speech">„Der dritte Topf steht schief. Ich wollte nur wissen, ob Sie hinsehen.“</p><p>Sie schiebt ihn zurück. „Sie waren höflich. Das ist etwas anderes. Es ist auch nicht nichts.“</p>` },
      breach: { image: "caught", text: `<p>Der zweite Fehler ist echt. Auf dem Rasen, der ruht, stehen <b>zwei Liegestühle</b>. Genehmigt ist einer. Der zweite ist neu und steht so, dass man von ihm aus Ihre Laube sieht.</p><p class="speech">„Der ist nicht … Ich hatte ihn nur … Er ist nicht beantragt“, sagt Frau Kowalke. „Ich wusste nicht, was ich als Begründung schreiben soll.“</p>` } satisfies Page,
      choices: { note: "Notieren: „Sitzmöbel, überzählig.“", cough: "Husten und umblättern", help: "Sich hineinsetzen, bevor es jemand sieht" },
      replies: {
        note: { image: "stern", text: `<p>Sie schreiben es auf. Der Bleistift ist sehr laut.</p><p class="speech">„Richtig“, sagt Frau Kowalke. „Vollkommen richtig.“ Sie klappt den zweiten Stuhl zusammen und trägt ihn hinein.</p>` },
        cough: { image: "mild", text: `<p>Sie husten. Frau Kowalke wird rot bis unter den Dutt.</p><p class="speech">„So klingt das also von der anderen Seite. Ich habe mich immer gefragt, ob man es merkt.“</p>` },
        help: { image: "private", text: `<p>Sie setzen sich. Ein besetzter Stuhl ist nicht überzählig. Frau Kowalke braucht einen Augenblick, dann setzt sie sich in den anderen.</p><p class="speech">„Das wäre eine Begründung gewesen“, sagt sie. „Darauf hätte ich auch kommen können.“</p>` },
      } satisfies Record<DutyChoice, Page>,
    },
    endings: {
      doubleChair: {
        title: "Doppelspitze", stamp: "… oder zwei", style: "", mood: "private", quotes: ["Ich habe einen Paragrafen ergänzt. Um zwei Wörter. Ich habe selten so lange an etwas so Kurzem geschrieben."],
        pages: [
          { image: "mild", text: `<p>Es bleibt § 22. Frau Kowalke schlägt die Satzung auf und liest ihn noch einmal vor.</p><p class="speech">„‚Der Vorsitz endet, sobald jemand Geeignetes gefunden ist.‘ Sie sind geeignet. Daran führt nichts vorbei. Ich bin dreimal darum herumgegangen.“</p>` },
          { image: "private", text: `<p>Sie nimmt Horsts Füller, denkt kurz nach und schreibt etwas dahinter. Zwei Wörter. Sie dreht Ihnen das Buch hin.</p><p class="speech">„‚… oder zwei.‘ Das ist kein Schlupfloch. Das ist eine Tür.“</p><p>Aus der Schürze holt sie etwas Kleines, das glänzt. Es ist eine Feder. Sie passt.</p>` },
        ],
        text: `<p>Der Verein hat ab sofort <b>zwei Vorsitze</b>. Beide sind die ersten. Das zweite Klemmbrett hat eine Feder, und sie klemmt anfangs ein wenig, wie alles, was lange gewartet hat.</p><p>Donnerstags ist der Vorstand auf dem Hauptweg anzutreffen. Privat.</p>`,
        farewell: [
          { when: "help", text: "Die beiden Liegestühle wurden genehmigt. Als Begründung steht im Antrag: „Zum Sitzen.“" },
          { text: "Der Bezirksverband hat angefragt, wer von beiden zuständig sei. Geantwortet wurde mit „ja“." },
        ],
      },
      handover: {
        title: "Übergabe des Vorsitzes", stamp: "Übergeben", style: "", mood: "mild", quotes: ["Ich habe den Vorsitz abgegeben und noch am selben Tag Einspruch eingelegt. Man muss ja im Training bleiben."],
        pages: [
          { image: "stern", text: `<p>Es bleibt § 22. Frau Kowalke zählt die Wochen ohne Beanstandung, dann die Stellungnahmen, dann ihre Knöpfe. Alles ist vollständig.</p><p class="speech">„Sie sind geeignet. Ich habe das geprüft wie nichts zuvor. Ich habe keinen Fehler gefunden, und ich habe mir Mühe gegeben, das können Sie mir glauben.“</p><p>Sie gibt Ihnen das gute Klemmbrett. Das mit der Feder.</p>` },
        ],
        text: `<p>Sie führen ab sofort <b>den Verein</b>. Frau Kowalke ist einfaches Mitglied. An ihrem ersten Tag als einfaches Mitglied legt sie um 8:00 Uhr Einspruch ein, um 8:05 Uhr einen zweiten und um 8:10 Uhr einen Marmorkuchen vor Ihre Tür.</p><p>Um persönliches Erscheinen wird gebeten.</p>`,
      },
      unchanged: {
        title: "Alles bleibt", stamp: "Noch nicht", style: "", mood: "stern", quotes: ["Noch nicht geeignet. Ich habe das „noch“ unterstrichen. Zweimal."],
        pages: [
          { image: "stern", text: `<p>Es bleibt § 22. Frau Kowalke setzt den Stift an, setzt ihn ab und setzt ihn wieder an.</p><p class="speech">„Ich habe dem Bezirksverband geantwortet. ‚Noch nicht geeignet.‘ Bitte verstehen Sie das nicht falsch.“</p>` },
        ],
        text: `<p>Sie wurden für <b>noch nicht geeignet</b> befunden. Es klingt wie ein Kompliment. Der Vorsitz bleibt, wo er ist, und der Zweite Vorsitz bleibt es auch. Der Vorgang wird nächstes Jahr wieder geprüft und dann vermutlich im Jahr darauf.</p><p>Das Klemmbrett ohne Feder dürfen Sie behalten. Man gewöhnt sich an den Daumen.</p>`,
      },
      ironOrder: {
        title: "Eiserne Ordnung", stamp: "Vollstreckt", style: "standoff", mood: "stern", quotes: ["Es ist alles in Ordnung. Man hört es daran, dass man nichts hört."],
        pages: [
          { image: "stern", text: `<p>Es bleibt § 22. Frau Kowalke liest Ihre Notizen vom Hauptweg. Sie liest lange. Es sind saubere, kurze Sätze.</p><p class="speech">„Sie haben strenger geprüft als ich“, sagt sie. „Ich habe Sie gut eingearbeitet.“ Es freut sie nicht.</p>` },
        ],
        text: `<p>Die Dienstgänge sind <b>vollständig dokumentiert</b>. Das Sofa ist weg, die Wimpel sind eingerollt, die Zwölf hat sich zur Vorsicht dreimal selbst angezeigt. Auf dem Hauptweg ist es sehr ordentlich und sehr leise.</p><p>Frau Kowalke hat vorgeschlagen, nächstes Jahr das Husten zu üben. Sie würde es Ihnen zeigen.</p>`,
      },
      impeached: {
        title: "Amtsenthebung", stamp: "Enthoben", style: "warning", mood: "stern", quotes: ["Das Amt ist weg, die Parzelle bleibt. Umgekehrt wäre es schlimmer. Ich habe lange darüber nachgedacht."],
        pages: [
          { image: "stern", text: `<p>Zu § 22 kommt es nicht mehr. Frau Kowalke streckt die Hand aus, und Sie geben ihr das zweite Klemmbrett.</p><p class="speech">„Man kann ein guter Nachbar sein und ein schlechter Vorstand. Andersherum geht es auch. Ich habe es lange genug andersherum gemacht.“</p>` },
        ],
        text: `<p>Sie werden hiermit des Zweiten Vorsitzes <b>enthoben</b>. Die Parzelle 17 bleibt Ihnen. Das zweite Klemmbrett liegt wieder in der Schublade, nicht ganz hinten.</p><p>Der Bezirksverband hat sein Bedauern ausgesprochen. Er hat dafür ein Formular.</p>`,
      },
    } satisfies Record<SecondEnding, EndingText>,
    memories: {
      truceEnded: "Sie haben aus unserem Abkommen ein Schiffchen gefaltet. Es steht bei Günther. Er lässt niemanden heran.",
      boardKept: "Sie wollten auf das Klemmbrett aufpassen. Es hat jetzt einen Kaffeerand. Es sieht benutzt aus. Ich meine das freundlich.",
      boardAsked: "Sie haben gefragt, wie das Papier ohne Feder hält. Ich habe Ihnen meinen Daumen gezeigt. Den hatte sich noch niemand angesehen.",
      boardShrugged: "Sie wollten nur gärtnern. Ich habe das Klemmbrett trotzdem dagelassen. Es war eine Einladung. Ich hätte es dazusagen sollen.",
      joined: "Sie haben sich an Ihren eigenen Nachtrag gehalten, neben mir. Die Vier hat geklatscht.",
      clarified: "„Gemeint ist: nach Kräften.“ Ich habe den Satz auf den Badezimmerspiegel geklebt.",
      hard: "„Erlassen ist erlassen.“ Ich habe den Heimweg an dem Abend gemessen. Er war länger.",
      askedWish: "Sie haben gefragt, was ich möchte. Ich hatte dafür kein Formular. Ich habe jetzt eines.",
      reassured: "Sie wollten mich nicht ablösen. Ich habe es Ihnen geglaubt und trotzdem zweimal nachgesehen.",
      applied: "Sie haben sich für geeignet erklärt. Eingegangen um 19:41 Uhr. Ich habe um 19:42 Uhr das Licht gelöscht.",
      granted: "Ein Tag ohne Klemmbrett. Genehmigt, ohne Begründung. Ich trage das Blatt noch in der Brusttasche.",
      twoDays: "Sie haben mir zwei Tage genehmigt. Den zweiten habe ich noch. Er liegt bei den schönen Servietten.",
      postponed: "Die dritte Ausfertigung fehlte. Das stimmt. Ich habe selten so ungern Kohlepapier gekauft.",
      again: "Donnerstag. Hauptweg. Steht im Kalender. Dahinter steht kein Grund.",
      yourPath: "Sie haben gesagt, es sei mein Weg. Ich bin ihn seitdem dreimal gegangen. Ohne Besen.",
      backToWork: "Sie wollten, dass ich das Klemmbrett wieder nehme. Es lag sehr brav in der Schublade.",
      restKept: "Sie haben es Feierabend genannt. Ich habe das nachgeschlagen. Man darf das jeden Tag.",
      keptWatch: "Sie haben aufgepasst, während ich schlief. Vierzig Jahre lang habe ich geglaubt, dann falle etwas um.",
      napNoted: "Fünf Stunden, liegend. Ordentlich notiert. Das Komma ist von mir.",
      stillNeeded: "Frage 40. Ihr Kreuz ging über das Kästchen hinaus. Der Bezirksverband hat es als „ja, sehr“ gewertet.",
      neededWords: "Frage 40. Drei Sätze am Rand. Ich habe mir eine Abschrift gemacht. Sie liegt nicht bei den Akten.",
      leftOpen: "Frage 40 blieb offen. Ich habe das Papier dort durchradiert. Man kann jetzt hindurchsehen.",
      signedBeside: "Zwei Unterschriften, nebeneinander. Ich habe das Formular ändern müssen. Es hat sich nicht gewehrt.",
      signedBelow: "Ihr Name, in der zweiten Zeile. Die Zeile war sehr überrascht.",
      unsigned: "In der zweiten Zeile steht ein Strich. Er ist etwas schief. Es war mein letzter.",
    },
  },
};
