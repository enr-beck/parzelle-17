# Offene Ideen

## Worum es gerade geht

Der Prototyp soll zeigen, ob es Spaß macht, einen Garten zu gestalten und dabei absurde Vereinsregeln einzuhalten oder zu umgehen. Zurzeit testen wir, ob wechselnde Zusatzregeln und der Aktenordner dazu motivieren, mehrere Wochen zu spielen.

Woran man es merkt: Der Aktenordner (Taste F) zeigt begonnene und abgeschlossene Wochen. Wer freiwillig eine dritte oder vierte Woche beginnt, spricht für die Idee.

## Als Nächstes

- **Übrige Texte abwechseln.** Geschenke, Zwischenrufe, das Kürbisgespräch, die Kommentare zu den Nachträgen und der Bescheid am Ende haben noch feste Sätze.
- **Hecke schwieriger machen.** Zwei Schnitte pro Woche genügen. Vorschlag: `HEDGE_GROWTH` in `src/js/balance.js` von 4 auf 6 erhöhen. Dann braucht es drei Schnitte statt zwei (1,51 m ohne Schnitt, 1,21 m mit drei). Der Mindestsichtschutz bleibt damit erreichbar.
- **Mit Menschen testen.** Drei bis fünf Leute ohne Erklärung spielen lassen. Kommt der Humor an? Wird die Bedienung verstanden? Wie lange dauert eine Woche wirklich?

## Zu klären

- **Gestalten oder nur erfüllen?** Frau Kowalke kommentiert Reihen, Symmetrie und Vielfalt, belohnt sie aber nicht. Legen Spieler trotzdem Muster an, lohnt sich mehr Tiefe, zum Beispiel Dekoration.

## Saison

Alle acht Wochen und das Finale sind spielbar. Zu klären: Wollen Spieler über mehrere Wochen wissen, wie es weitergeht? Der Aktenordner zeigt begonnene Saisons, abgeschlossene Saisonwochen und erreichte Ausgänge.

Lösungen beim Balancing, alle Werte unter `SEASON` in `src/js/balance.js`:

- **Ein Drittel bepflanzt:** Bestellt ist nur, was in der laufenden Woche gesät wurde. Pflanzen aus der Vorwoche bringen Ernte, zählen aber nicht. Leere Felder verwildern beim Wochenwechsel zur Hälfte.
- **Geld:** Dekoration, dazu ein Tischfonds mit Bezug zur Geschichte. Die Spendendose nimmt jeden Betrag, damit ist auch der Nachtrag „Gemeinnützigkeit“ immer erfüllbar.
- **Beziehung:** langsamerer Zuwachs, Obergrenze je Woche, Abkühlung beim Wochenwechsel. Ein übersehener Verstoß kostet Wohlwollen.
- **Kürbis als Druckmittel:** wirkt genau einmal je Saison.
- **Schwierigkeit ab Woche 4:** Der dritte Nachtrag kommt dazu, dafür gibt es täglich 2 Energie und eine Portion Kompost mehr (`PRACTICE`). Die Wochen 1 bis 3 galten im ersten Test als „relativ schwer, aber ok“.
- **Zweites Sammelziel:** Ab Woche 5 braucht Günther 100 € (`PUMPKIN_FUND`).
- **Ausgänge:** Bedingungen unter `ENDINGS`, die Reihenfolge in `ending()` in `game.js`.

Beim Spielen beobachten: Bleibt nach Woche 5 zu viel Geld übrig, und erreicht man das Freundschaftsende zu leicht? Ein Bot, der täglich freundlich antwortet, liegt jede Woche an der Obergrenze der Beziehung.

## Bewusst nicht im Prototyp

Weitere Figuren, Jahreszeiten, Vereinsversammlungen, Handwerk, Mehrspieler.
