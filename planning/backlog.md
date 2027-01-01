# Backlog

Alles, was am Spiel noch offen ist. **Geplant** und **Zu klären** stammen aus der bisherigen Ideensammlung. **Vorschläge** sind neue Ideen, über die noch nicht entschieden ist. Wird ein Vorschlag angenommen, wandert er nach „Geplant“. Erledigtes wird gelöscht, getroffene Entscheidungen bleiben unten stehen.

Aufwand: **klein** heißt wenige Stellen im Code oder nur Texte, **mittel** eine neue Funktion samt Tests, **groß** ein größerer Umbau. Neue Texte braucht es immer auf Deutsch und Englisch.

## Worum es gerade geht

Der Prototyp soll zeigen, ob es Spaß macht, einen Garten zu gestalten und dabei absurde Vereinsregeln einzuhalten oder zu umgehen. Zurzeit testen wir, ob wechselnde Zusatzregeln, der Aktenordner und die Saison dazu motivieren, mehrere Wochen zu spielen.

Woran man es merkt: Der Aktenordner (Taste F) zeigt begonnene und abgeschlossene Wochen. Wer freiwillig eine dritte oder vierte Woche beginnt, spricht für die Idee.

## Geplant

- **Mit Menschen testen** (kein Code). Drei bis fünf Leute ohne Erklärung spielen lassen. Kommt der Humor an? Wird die Bedienung verstanden? Wie lange dauert eine Woche wirklich?

## Zu klären

- **Wollen Spieler in der Saison wissen, wie es weitergeht?** Der Aktenordner zeigt begonnene Saisons, abgeschlossene Saisonwochen und erreichte Ausgänge.
- **Gestalten oder nur erfüllen?** In der Saison bringen Dekoration, Reihen und Symmetrie Wohlwollen, in der Einzelwoche nur einen Kommentar. Legen Spieler dort trotzdem Muster an, lohnt sich mehr Tiefe.
- **Bleibt nach Woche 5 zu viel Geld übrig?** Beim Bot war es so. Seitdem kosten Anträge in der Laube Geld, je Woche etwas mehr. Stellt jemand welche, und lohnen sie sich?
- **Ist das Freundschaftsende zu leicht?** Ein Bot, der täglich freundlich antwortet, liegt jede Woche an der Obergrenze der Beziehung.

- **Ist das zweite Pachtjahr zu leicht?** Ein sorgfältiger Bot schafft alle acht Wochen ohne Verstoß und liegt jede Woche an der Obergrenze der Beziehung, mit und ohne Besuche. Mit Menschen ist es nicht geprüft.

## Vorschläge

Noch nicht entschieden.

### Mini-Games

Kurze Einlagen von etwa 10 bis 30 Sekunden. Damit sie nicht nerven, gilt für alle:

- **Selten:** Jedes kommt höchstens ein- bis zweimal pro Woche.
- **Freiwillig:** Jedes lässt sich überspringen, dann gilt das normale Ergebnis.
- **Nur ein Bonus:** Wer gut spielt, bekommt eine Kleinigkeit dazu. Schwerer wird das Spiel dadurch nicht.

Die Ideen:

15. **Leise sein** (mittel). In der Mittagsruhe schleicht man zu Günthers Versteck und meidet knarrende Bretter und Kies.

### Später, falls die Saison ankommt

12. **Pachtjahr 3 und 4** (groß je Jahr): Das nachgeholte Jubiläum und Das Sparjahr. Ausgearbeitet in [lease-years.md](lease-years.md). Erst sinnvoll, wenn Testspieler Jahr 2 freiwillig zu Ende spielen.
13. **Mehr Gärten am Hauptweg** (mittel je Garten). In Jahr 3 und 4 kommen je zwei Nachbarn dazu. Ausgearbeitet in [colony-walk.md](colony-walk.md#weitere-gärten-in-jahr-3-und-4).

## Entschieden

### Balancing der Saison

Alle Werte stehen unter `SEASON` in `src/js/balance.ts`:

- **Ein Drittel bepflanzt:** Bestellt ist nur, was in der laufenden Woche gesät wurde. Pflanzen aus der Vorwoche bringen Ernte, zählen aber nicht. Leere Felder verwildern beim Wochenwechsel zur Hälfte.
- **Geld:** Dekoration, dazu ein Tischfonds mit Bezug zur Geschichte. Die Spendendose nimmt jeden Betrag, damit ist auch der Nachtrag „Gemeinnützigkeit“ immer erfüllbar.
- **Beziehung:** langsamerer Zuwachs, Obergrenze je Woche, Abkühlung beim Wochenwechsel. Ein übersehener Verstoß kostet Wohlwollen.
- **Günther vorlesen:** bringt Marmorkuchen (2 Energie) und eine Fortsetzung, aber keine Beziehungspunkte. Der Kriminalroman hat fünf Kapitel: Wer sich erst in Woche 3 anfreundet, schafft ihn genau bis Woche 8. Die Werte stehen unter `READING`, weil es das Vorlesen auch in der Einzelwoche gibt.
- **Kürbis als Druckmittel:** wirkt genau einmal je Saison.
- **Schwierigkeit ab Woche 4:** Der dritte Nachtrag kommt dazu, dafür gibt es täglich 2 Energie und eine Portion Kompost mehr (`PRACTICE`). Die Wochen 1 bis 3 galten im ersten Test als „relativ schwer, aber ok“.
- **Zweites Sammelziel:** Ab Woche 5 braucht Günther 100 € (`PUMPKIN_FUND`).
- **Ausgänge:** Bedingungen unter `ENDINGS`, die Reihenfolge in `ending()` in `game.ts`.

### Anträge

Alle Werte stehen unter `APPLICATIONS` in `src/js/balance.ts`:

- **Nur lockern:** Eine Ausnahme verschärft nie eine Regel, sonst gehen Kombinationen von Nachträgen nicht mehr auf.
- **Ein Antrag je Woche,** in beiden Modi. Die Entscheidung fällt sofort, die Gebühr ist in jedem Fall weg.
- **Beziehung zählt:** Je besser sie ist, desto eher genehmigt Frau Kowalke genau das Beantragte. „Etwas anderes“ ist immer eine Ausnahme von einer Regel, die diese Woche gilt.

### Aushänge mit Wirkung

An ein bis zwei Tagen je Woche gilt der Aushang wirklich, in beiden Modi. Werte unter `NOTICE_EFFECTS` in `src/js/balance.ts`:

- **Fünf Wirkungen:** Regen, offene Pforte, Chorprobe, mehr Kompost, Hitze. Regen und Hitze haben auch einen Nachteil.
- **Klartext dazu:** Unter dem Aushang und unter „Ordnung“ steht, was gilt. Der Witz allein genügt nicht.
- **Alles bleibt schaffbar:** Auch mit Regen reichen drei Heckenschnitte in der Einzelwoche und zwei in der Saison, und Regen zählt nicht als Gießen außerhalb der Wasserzeiten.

### Nachträge

Dreizehn gibt es, Werte unter `EXTRA_RULES` in `src/js/balance.ts`. Alle dreizehn lassen sich zugleich erfüllen, `node tests/season.js amendments` prüft das. Auch Startgeld und Energie einer Einzelwoche reichen dafür, das spielt `node tests/weeks.js allAmendments` durch.

- **Zahl in der Einzelwoche:** vor Beginn wählbar zwischen „Schonfrist“ (keiner), „üblich“ (zwei) und „Satzung von 1962“ (vier), Werte unter `EXTRA_RULES_PER_WEEK`. Die Wahl gilt für das Gerät und wird beim nächsten Mal vorgeschlagen. Umwählen würfelt nicht neu. Die Saison bleibt bei ihrem eigenen Ablauf.
- **Hecke:** wächst in der Einzelwoche 6 cm je Nacht und braucht drei Schnitte, bei Hitze genügen zwei. In der Saison bleibt es bei 4 cm (`SEASON.HEDGE_GROWTH`), weil die Wochen 1 bis 3 dort schon als „relativ schwer“ galten.
- **Symmetriegebot:** Links und rechts zählt die Sorte, nicht die Größe. Damit eine falsche Aussaat keine Sackgasse ist, lässt sich dann auch in der Einzelwoche umgraben.
- **Grußpflicht:** ein beantwortetes Gespräch an allen sieben Tagen. Die Laube erinnert vor dem Schlafen daran.
- **Feierabendgebot:** Ab 18 Uhr zählt jeder Handgriff mit Werkzeug, einer wird hingenommen. Ernten und Dekorieren bleiben erlaubt.

### Mini-Games

Alle Werte stehen unter `MINIGAMES` in `src/js/balance.ts`:

- **Wurzel ziehen:** höchstens zweimal je Woche und einmal am Tag, frühestens beim zweiten und zehnten gehackten Feld. Die ganze Wurzel bringt eine Portion Kompost und 1 Energie, der größte Teil 1 Energie.
- **Die Verstärkung ist nur Zierde:** Abgerissener Löwenzahn steht ab dem nächsten Tag zu dritt am Feldrand. Das Feld bleibt gehackt, Aussaat und Regeln betrifft es nicht. Sonst wäre Spielen riskanter als Überspringen.
- **Günther wiegen:** ab Tag 4 einmal je Woche an der losen Latte, nur wenn er Freund ist und noch hinter dem Zaun wohnt. Neun Handgriffe, Günther wiegt immer genau so viel wie drei oder vier der sechs Gewichte. Bringt 3 oder 1 Beziehungspunkte.
- **Haltung bewahren:** einmal je Woche zu Beginn der Begehung, höchstens etwa 25 Sekunden. Vier Dinge liegen herum, wer alle aufräumt, bekommt 3 Beziehungspunkte, sonst gibt es keine. Wer ertappt wird, lässt das Ding liegen und hört eine Bemerkung, mehr nicht.
- **Aufräumen versteckt keinen Verstoß:** Was herumliegt, ist nur Zierde und kommt in keiner Regel vor. Die 3 Punkte zählen aber vor dem Bescheid und können, wie jedes Wohlwollen, knapp für eine Duldung reichen.

### Zweites Pachtjahr

Werte unter `SEASON.YEARS` in `src/js/balance.ts`:

- **Acht Wochen (Enricos Entscheidung), zwei Nachträge zugleich.** Der älteste läuft aus und ruht dann eine Woche. Jedes Paar lässt sich erfüllen, `node tests/second-year.js drafts` prüft das.
- **Ein Besuch am Tag,** auf dem Hauptweg steht die Uhr. Kein Nutzen eines Nachbarn ist nötig, um eine Regel zu erfüllen.
- **Ein versäumter Dienstgang** ist kein Verstoß. Wer Nachbarn besucht, aber nicht mit Frau Kowalke spricht, verliert etwas Wohlwollen.
- **Die dritte Abmahnung** kostet nur das Amt, nicht die Parzelle.

### Fundsachen

Alle Werte stehen unter `FINDS` in `src/js/balance.ts`:

- **Zwei Funde je Woche,** in beiden Modi, der erste nach vier bis acht gehackten Feldern. Noch nicht Gefundenes kommt zuerst. Das Register im Aktenordner überdauert Wochen und Saisons.
- **Zu jedem Fund passt eine Entscheidung,** der Text gibt einen Hinweis. Die passende bringt etwas Beziehung, zu Unrecht Behaltenes kostet welche.
- **Jede Entscheidung hat einen eigenen Preis:** Behalten gibt Energie zurück, Melden dauert eine halbe Stunde. Regeln und Nachträge sind nie betroffen, auch „Unbestechlichkeit“ nicht: Zurückgeben ist kein Geschenk.

### Gang der Uhr

Gemächlich, üblich oder verschärft, Faktoren unter `PACES` in `src/js/balance.ts`. Die Wahl gilt für das Gerät, in beiden Modi, und ist jederzeit unter „Einstellungen“ änderbar. Eine Werkzeugaktion kostet immer gleich viele Spielminuten.

### Einspruch gegen Abmahnungen

In beiden Modi, direkt auf dem Bescheid. Werte unter `APPEAL` in `src/js/balance.ts`:

- **Aufpassen zahlt sich aus:** Zur Wahl stehen vier Bestimmungen aus den Aushängen und Gesprächen dieser Woche, nur eine ist richtig wiedergegeben. Gezählt wird, was man wirklich gelesen oder gehört hat.
- **Ein Versuch je Abmahnung.** Die Auswahl bleibt gleich, auch nach dem Neuladen.
- **In der Saison höchstens einmal mit Erfolg,** wie beim Kürbis. Sonst wäre die dritte Abmahnung für aufmerksame Spieler keine Gefahr mehr.
- **Kein Preis:** Ein abgelehnter Einspruch kostet nichts, ein erfolgreicher auch kein Wohlwollen. Danach gibt es wie bei jeder Duldung eine Vergünstigung.

### Spielstand mitnehmen

Der Stand wandert als Datei, weil es keinen Server gibt. Beim Einlesen ersetzt er den Stand auf dem Gerät, zusammengeführt wird nichts. Was die Datei nicht enthält, bleibt stehen.

### Bewusst nicht im Prototyp

Jahreszeiten, Vereinsversammlungen, Handwerk, Mehrspieler. Weitere Figuren gibt es erst ab dem zweiten Pachtjahr, im ersten bleibt Frau Kowalke allein.
