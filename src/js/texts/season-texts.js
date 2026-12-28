/* Alle längeren Texte der Saison: Bescheide, Wochenwechsel, Szenen, Dekoration.
   when = Bedingung aus Stichworten, mit Leerzeichen getrennt; ! verneint. Alle müssen zutreffen. Mögliche Stichworte:
   warm, cold                              Beziehung am Abend der Szene
   unknown, discovered, friend, leverage   Stand der Kürbisgeschichte
   donated, tableSaved                     Tischfonds
   warned                                  mindestens eine Abmahnung
   pot, gnome, hedgehogHouse, bench        diese Dekoration steht im Garten
   und jedes remember einer früheren Antwort */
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
  },
  weekChange: {
    2: "Die Schonfrist ist abgelaufen. Der Vorstand hat gestern Abend noch getagt. Er war vollzählig, saß im Liegestuhl und hat einen Nachtrag beschlossen.",
    3: "Der Vorstand hat erneut getagt und Gefallen daran gefunden. Es liegen nun zwei Nachträge vor. Sie wurden einander vorgestellt.",
  },

  /* Bescheide der Saison: der Reihe nach, wenn dasselbe Ergebnis mehrmals vorkommt */
  verdicts: {
    exemplary: [
      "Der Vorstand stellt fest, dass es nichts festzustellen gibt. Das Protokoll dieser Begehung ist das kürzeste seit Bestehen des Vereins. Es wird gerahmt.",
      "Erneut keine Beanstandung. Frau Kowalke hat das Klemmbrett zweimal umgedreht, um sicherzugehen. Auf der Rückseite stand auch nichts.",
      "Wieder nichts. Die Vorsitzende hat den Vorgang unter „Gewohnheit“ abgelegt. Diese Mappe gab es bisher nur für den Igel.",
    ],
    pumpkinGodparent: [
      "Keine Beanstandungen. Außerhalb des Protokolls wird Ihnen ausgerichtet, ein gewisser Günther habe die Begehung aufmerksam verfolgt und sei zufrieden.",
      "Keine Beanstandungen. Günther lässt grüßen. Er lässt außerdem fragen, wie das Buch vom Dienstag ausgeht.",
      "Keine Beanstandungen. Die Vorsitzende stellt fest, dass zwei von drei Anwesenden heute gelächelt haben. Der dritte ist ein Kürbis.",
    ],
    tolerated: [
      "Es liegt ein Verstoß vor. Die Vorsitzende hatte an der betreffenden Stelle etwas im Auge. Links. Ihr Wohlwollen ist damit fürs Erste verbraucht.",
      "Es liegt ein Verstoß vor. Diesmal war es das rechte Auge. Mehr Augen hat die Vorsitzende nicht, darauf wird hingewiesen.",
      "Es liegt ein Verstoß vor. Die Vorsitzende hat ihn gesehen, tief eingeatmet und über das Wetter gesprochen. Es war kein Wetter.",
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
  },

  /* Zuruf beim ersten Aufstellen, Betrachten später */
  decor: {
    pot: { shout: "Ein Blumentopf. Einer. Ich habe drei. Ich sage das ohne Hintergedanken.", look: "Eine Geranie. Sie steht stramm. Man möchte ihr „Rühren“ zurufen." },
    gnome: { shout: "Ein halber Zwerg. Genau die zulässige Menge. Mir wird ganz warm um die Satzung.", look: "Der halbe Zwerg blickt entschlossen. Ab dem Gürtel ist er eine Frage des Vertrauens." },
    hedgehogHouse: { shout: "Für Herrn Lehmann? Mit Namensschild? … Ich habe Pollen im Auge.", look: "Innen fehlen zwei Krümel Marmorkuchen. Herr Lehmann ist tagsüber nicht zu sprechen." },
    bench: { shout: "Eine Bank. Mit zwei Plätzen. Das fällt mir nur auf, weil ich zählen kann.", look: "Sie haben heute schon gesessen. Die Bank braucht jetzt auch einmal Ruhe." },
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
    carrot: "Eine Möhre. Kerzengerade. Ich habe Lineale, die krummer sind.",
    zucchini: "Eine Zucchini. Danke. Ich lege sie zu den anderen. Es sind immer schon andere da.",
    pea: "Eine Erbse. Sie haben mir eine einzelne Erbse überreicht. Ich werde sie … aufbewahren müssen.",
  },

  donation: {
    before: "<p>Eine Blechdose mit Schlitz und Vorhängeschloss. Aufschrift: „Vereinsheim, Verschiedenes“. Darunter, kleiner: „Wird gezählt.“</p>",
    table: "<p>Jemand hat die Aufschrift überklebt: <b>„Tischfonds. Ziel: {target} €.“</b> Der Tisch im Vereinsheim soll erhalten bleiben, samt einer gewissen Stelle.</p>",
    reached: "<p>Auf der Dose klebt ein neuer Zettel: „Ziel erreicht. Der Tisch bleibt.“ Weitere Spenden gehen an das Vereinsheim. Es braucht dringend Klemmbretter.</p>",
    goalThanks: "Der Tischfonds ist voll. Drüben am Zaun putzt sich jemand sehr lange die Brille.",
    thanks: "{n} € gespendet. Die Dose klappert anerkennend.",
  },

  /* Gespräch am ersten Tag ab Woche 2, je nach letztem Bescheid. Jede Fassung kommt je Saison höchstens einmal. */
  monday: {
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
  },

  /* Feste Plätze für Gespräche, auf denen die Geschichte aufbaut: Woche -> Positionen in TEXT_POOL.talks.middle, ab Tag 2.
     Sie werden in den übrigen Wochen nicht gezogen. */
  fixedTalks: { 1: [1, 3], 2: [9], 3: [6] },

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
        { when: "leverage", t: "Das mit § 14 b nehme ich zurück. Es tut mir leid.", remember: "reconciled", p: 14, a: "Entschuldigungen sind formlos möglich. Ich habe nur nie eine bekommen und weiß jetzt nicht, wohin damit. … Sie dürfen wieder Gemüse bringen." },
        { when: "!unknown", t: "Und wenn er einfach … Suppe wird?", remember: "soup", p: -8, a: "Suppe. … Sagen Sie das Wort bitte nicht in Richtung Zaun." },
        { t: "Vorschrift ist Vorschrift. Das sagen Sie doch immer.", remember: "rulesAreRules", p: -4, a: "Ja. Das sage ich immer. Es klingt anders, wenn man auf der anderen Seite davon steht." },
      ],
      after: [
        { image: "stern", text: `<p>Sie faltet den Brief zusammen, exakt auf Kante, und steckt ihn ein.</p><p class="speech">„Fünf Wochen. Das ist viel Zeit. Für eine Radieschenernte. … Gute Nacht.“</p>` },
      ],
    },
  },

  pause: {
    title: "Zwischenbescheid",
    text: "<p>Woche {week} ist abgeschlossen. Die Wochen {from} bis {weeks} befinden sich noch in der Genehmigung. <b>Ihr Garten, Ihre Kasse und Ihre Entscheidungen sind verwahrt</b> und liegen bereit, sobald der Vorstand die Fortsetzung beschlossen hat.</p>",
    open: "Offen sind zu diesem Zeitpunkt:",
    questions: ["Was wird aus Günther, wenn der Bezirksverband kommt?", "Bleibt das Herz im Tisch?", "Betritt Frau Kowalke jemals eine Laube, und wird sie es zugeben?"],
    tableStays: "Wer sitzt auf dem rechten Platz am Tisch?",
  },
  lost: {
    title: "Neuvergabe der Parzelle 17",
    text: "<p>Nach der dritten Abmahnung ist das Pachtverhältnis beendet. Den Schlüssel legen Sie bitte unter die Matte. Die Matte legen Sie bitte gerade.</p><p>Frau Kowalke begleitet Sie bis zum Tor. Sie sagt, das sei Vorschrift. Es gibt keine solche Vorschrift.</p><p class=\"rede\">„Bielefeld soll ja auch ganz schön sein. Falls Sie es sich anders überlegen: Ich trage Sie mit Bleistift ein.“</p>",
  },
};
