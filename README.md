# Parzelle 17

Ein gemütliches, humorvolles Gartenspiel für den Browser. Du übernimmst eine verwilderte Parzelle in der Kolonie „Abendfrieden e. V.“ und hast sieben Tage bis zur Begehung durch die Vorsitzende, Frau Kowalke.

![Der Garten in Woche 3: Laube, Beet mit sechs Reihen Gemüse, Hecke mit Messlatte und Frau Kowalke am Zaun](https://enr-beck.github.io/parzelle-17/screenshots/garden.png)

Auf dem Startbildschirm wählst du zwischen zwei Modi. Beide haben einen eigenen Spielstand, „Zum Startbildschirm“ unter „Ordnung“ führt jederzeit zurück:

- **Einzelwoche:** sieben Tage, ein Bescheid. Vor Beginn wählst du, ob kein, zwei oder vier zufällige Nachträge gelten.
- **Saison:** acht Wochen zu je etwa 10 Minuten, jederzeit unterbrechbar. Garten, Geld, Hecke und Beziehung bleiben, jede Woche kommt ein Nachtrag dazu, höchstens drei gelten gleichzeitig, und Frau Kowalke taut langsam auf. Nach jeder Begehung ohne Abmahnung gibt es eine neue Sorte oder Dekoration. Am Ende steht die Große Begehung mit sechs möglichen Ausgängen.
- **Zweites Pachtjahr:** acht weitere Wochen als Saison, sobald die erste zu Ende gespielt ist und die Parzelle nicht verloren ging. Du bist jetzt Zweiter Vorsitz: Du erlässt die Nachträge selbst, jeder bringt auch einen Vorteil. Und das Gartentor geht auf. Dahinter liegt der Hauptweg mit drei Nachbarn, die du privat oder dienstlich besuchst. Fünf eigene Ausgänge.

In beiden Modi liegt in der Laube ein Formularblock: Einmal je Woche lässt sich gegen Gebühr eine Ausnahme beantragen. Frau Kowalke genehmigt, lehnt ab oder genehmigt etwas anderes.

Gegen eine Abmahnung ist ein Einspruch möglich: Wer noch weiß, was in der Woche am Brett stand oder am Zaun gesagt wurde, kommt mit einer Duldung davon.

| Startbildschirm | Gespräch am Zaun | Auf dem Handy |
|:---:|:---:|:---:|
| <img src="https://enr-beck.github.io/parzelle-17/screenshots/start.png" width="340" alt="Startbildschirm mit der Wahl zwischen einer Woche und einer Saison"> | <img src="https://enr-beck.github.io/parzelle-17/screenshots/talk.png" width="340" alt="Gespräch mit Frau Kowalke und mehreren Antworten"> | <img src="https://enr-beck.github.io/parzelle-17/screenshots/mobile.png" width="150" alt="Handyansicht hochkant mit Laube und Beet"> |

![Der Hauptweg im zweiten Pachtjahr: drei sehr verschiedene Gärten hinter einem Zaun, davor die Spielfigur](https://enr-beck.github.io/parzelle-17/screenshots/path.png)

An ein bis zwei Tagen je Woche gilt Frau Kowalkes Aushang wirklich: Genehmigter Regen gießt zum Beispiel alle Beete, lässt aber auch die Hecke schneller wachsen.

Kleine Mini-Games lockern die Arbeit auf: Beim Heckenschneiden hältst du die Kante nach Augenmaß gerade, bis Frau Kowalke die Wasserwaage anlegt. Beim Antrag kreuzt du das Formular richtig an und setzt den Stempel ins Kästchen. Beim Hacken sitzt ab und zu ein Löwenzahn fest, dessen Wurzel nur mit Gefühl ganz herauskommt. Wer Frau Kowalkes Vertrauen hat, darf an die Vereinswaage. Und bei der Begehung räumst du schnell noch auf, solange sie die Hecke betrachtet. Gutes Spielen gibt einen kleinen Bonus, Überspringen kostet nichts.

Beim Hacken taucht ab und zu etwas auf, zum Beispiel ein Knopf von Frau Kowalke oder die untere Hälfte eines Zwergs. Behalten, zurückgeben oder ordnungsgemäß melden? Das Register im Aktenordner sammelt alle zwölf Fundsachen.

Jeder Bescheid lässt sich als Bild teilen oder speichern, mit Stempel, Heckenhöhe und einem Zitat von Frau Kowalke.

Die Uhr läuft wahlweise üblich, gemächlich (halb so schnell) oder verschärft (doppelt so schnell). Das lässt sich auf dem Startbildschirm und unter „Ordnung“ jederzeit umstellen.

## Spielen

Das Spiel gibt es auf Deutsch und Englisch. Beim ersten Aufruf richtet es sich nach der bevorzugten Sprache des Browsers, danach gilt die Wahl auf dem Startbildschirm. Der Spielstand bleibt beim Umschalten erhalten.

Online: **https://parzelle-17.softcapgames.com/** (wird bei jedem Push auf `main` aktualisiert)

**Als App:** In Chrome und Edge auf „Installieren“ oben im Spiel klicken. Auf iPhone und iPad in Safari „Teilen“ und dann „Zum Home-Bildschirm“ wählen. Nach dem ersten Laden läuft das Spiel auch ohne Netz. Gibt es eine neue Version, erscheint der Knopf „Update laden“: Er startet das Spiel neu, der Spielstand bleibt erhalten. Ohne Klick kommt das Update, sobald das Spiel ganz geschlossen war.

**Auf ein anderes Gerät:** „Gerät wechseln“ auf dem Startbildschirm macht aus Woche, Saison und Aktenordner eine Datei. Auf dem anderen Gerät liest derselbe Knopf sie wieder ein und zeigt vorher, was ersetzt wird. Das hilft auch auf dem iPhone, wo die installierte App ohne den Stand aus Safari beginnt: in Safari „Spielstand mitnehmen“ und „In Dateien sichern“, dann in der App einlesen. Von selbst gleichen sich Geräte nicht ab.

Lokal, mit [Node.js](https://nodejs.org/) ab Version 22.18:

```bash
npm install     # nur beim ersten Mal
npm start       # Spiel auf http://localhost:8017/
```

Nach einer Änderung genügt es, die Seite neu zu laden.

Vor dem Startbildschirm läuft gut drei Sekunden das Logo von Soft Cap Games, einmal je Sitzung. Klick, Tippen oder Taste überspringt es. In den Tests und bei den README-Bildern bleibt es weg.

Die „Spielanleitung“ auf dem Startbildschirm und unter „Ordnung“ erklärt Ziel, Regeln und Bedienung. „Was ist neu?“ auf dem Startbildschirm zeigt, was sich mit jeder Version geändert hat, nachzulesen auch im [Changelog](CHANGELOG.de.md) ([englisch](CHANGELOG.md)).

| Taste | Wirkung |
|---|---|
| WASD oder Pfeiltasten | Laufen |
| E oder Klick | Benutzen, ernten, reden |
| 1 bis 4 | Hacke, Gießkanne, Saatgut, Heckenschere |
| 5 | Dekoration (Saison, ab Woche 2) |
| R | Vereinsordnung und Pause |
| F | Aktenordner |

Im Garten singen Vögel, abends zirpen Grillen, und in der Mittagsruhe wird es hörbar still. Der Knopf „Ton an“ schaltet erst die Geräuschkulisse ab („Nur Effekte“), dann alles. Zu hören ist sie auch auf dem Startbildschirm und in allen Menüs, sobald der Browser Ton erlaubt, spätestens ab der ersten Eingabe.

Unter „Einstellungen“ (auf dem Startbildschirm und in der Vereinsordnung) stehen Uhr, Ton und „Musik im Hintergrund“. Ist das aus, verstummt das Spiel bei anderem Tab oder Fenster, minimiert und bei gesperrtem Handy, und macht bei der Rückkehr an derselben Stelle weiter.

Auf dem Handy genügt Tippen. Die Karte zeigt dort einen Ausschnitt (Laube, Beet oder Zaun), der mitläuft. Wischen oder die Knöpfe am Kartenrand verschieben den Blick. Die Punkte am Knopf „Ordnung“ zeigen, welche Regeln gerade erfüllt sind.

Spielstand und Aktenordner liegen im localStorage des Browsers. Einzelwoche (`parzelle17.week.v2`) und Saison (`parzelle17.season.v2`) haben getrennte Spielstände, der Aktenordner (`parzelle17.records.v2`) sammelt beide. Passt ein Stand nicht mehr zur aktuellen Fassung, weist der Startbildschirm darauf hin und es geht mit einem neuen Garten weiter. Das gilt auch für die früheren Stände mit deutschen Schlüsseln (`…v1`).

## Dateien

| Ordner oder Datei | Inhalt |
|---|---|
| `src/index.html` | Grundgerüst der Seite |
| `src/css/style.css` | Gestaltung der Oberfläche |
| `src/js/main.ts` | Einstieg, bindet alle übrigen Skripte ein |
| `src/js/splash.js` | Intro von Soft Cap Games, Kopie aus [soft-cap-brand](https://github.com/enr-beck/soft-cap-brand) mit übersetzten Kommentaren |
| `public/logo/logo-sticker.svg` | Logo von Soft Cap Games auf dem Startbildschirm, unveränderte Kopie aus [soft-cap-brand](https://github.com/enr-beck/soft-cap-brand) |
| `src/js/balance.ts` | Alle Werte zum Ausbalancieren, auch die Zusatzregeln. Alles zur Saison steht unter `SEASON`, was in späteren Pachtjahren anders ist, unter `SEASON.YEARS` |
| `src/js/game.ts` | Spiellogik, Bedienung, Dialoge |
| `src/js/types.ts` | Zentrale Typen: Spielstand, Aktenordner, Regeln, Daten und Übersetzung |
| `src/js/address.ts` | Adresse des Spiels und die Ankunft von der alten |
| `src/move.html`, `src/css/move.css`, `src/js/move.ts`, `src/js/move-sw.ts` | Umzugsseite an der alten Adresse samt Ersatz für den Service Worker |
| `src/js/language.ts` | Wählt die Sprache und stellt die Texte bereit |
| `src/js/graphics.ts` | Vektorgrafik auf Canvas |
| `src/js/path.ts` | Hauptweg: Karte, Gärten und Bilder der Nachbarn. Weitere Gärten lassen sich anhängen |
| `src/js/minigames.ts` | Mini-Games: gemeinsame Bühne, Heckenschnitt, Stempel, Löwenzahnwurzel, Vereinswaage und „Haltung bewahren“. Auslöser und Auswertung stehen in `game.ts` |
| `src/js/sound.ts` | Geräuschkulisse, Gießkanne und Heckenschere, im Browser erzeugt, ohne Tondateien |
| `src/js/certificate.ts` | Bescheid als Bild: zeichnen, teilen, speichern |
| `src/js/transfer.ts` | Spielstand als Datei verpacken, teilen und wieder auspacken |
| `src/js/changelog.ts` | Liest die beiden Changelogs und merkt sich, was schon gelesen ist |
| `src/js/news.ts` | Ansicht „Was ist neu?“ |
| `src/js/pwa.ts` | Knöpfe „Installieren“ und „Update laden“ |
| `src/js/sw.ts` | Service Worker für das Spielen ohne Netz |
| `src/js/texts/conversations.ts` | Gespräche und Aushänge (Neues immer ans Ende einer Liste) |
| `src/js/texts/season-texts.ts` | Texte der Saison: Szenen, Bescheide, Wochenwechsel, Dekoration, Rückblick und Ausgänge |
| `src/js/texts/second-year.ts` | Texte des zweiten Pachtjahrs: Nachbarn, Entwürfe, Szenen, Fortsetzungsroman und Ausgänge |
| `src/js/texts/texts.ts` | Übrige längere Texte, auch die Kommentare der Begehung |
| `src/js/texts/ui.ts` | Knöpfe, Hinweise, kurze Meldungen, Namen von Gemüse und Dekoration |
| `src/js/texts/en/` | Englische Fassung derselben Dateien, nur die Texte |
| `public/` | Wird unverändert übernommen: Schriften, Symbole und Manifest der installierten App |
| `scripts/` | Build (`build.js`), lokaler Server (`serve.js`), Bilder für dieses README (`screenshots.js`) sowie Texte und Bilder für softcapgames.com (`website.js`, `website-texts.js`). `play.js` spielt das Spiel für beide an. `check-website-texts.js` erinnert bei neuen Funktionen an die Texte für die Website |
| `deploy/` | Einrichtung des Servers und Veröffentlichung dort |
| `tests/` | Bots, die das Spiel im Browser durchspielen |
| `tsconfig.json`, `tsconfig.worker.json` | Einstellungen für `npm run typecheck`, die zweite nur für den Service Worker |
| `CHANGELOG.md`, `CHANGELOG.de.md` | Was sich mit jeder Version für Spieler geändert hat. Der Build bindet beide ins Spiel ein |
| `CLAUDE.md` | Regeln und Stolperfallen für die Arbeit mit Claude Code, auch ein Wörterbuch der Namen |
| `planning/backlog.md` | Backlog: geplante Aufgaben, offene Fragen und Vorschläge |
| `planning/lease-years.md` | Konzepte für die Pachtjahre 2 bis 4. Jahr 2 ist gebaut, 3 und 4 sind noch nicht beschlossen |
| `planning/colony-walk.md` | Konzept für den Rundgang durch die Gartenanlage, in Jahr 2 gebaut, mit Vorschlägen für weitere Gärten |

Ordner, Dateien und alle Namen im Code sind englisch. Deutsch sind die Kommentare und diese Dokumentation. Die Texte im Spiel gibt es in beiden Sprachen.

## Build

`npm run build` erzeugt in `dist/` das fertige Spiel. Der Ordner gehört nicht ins Repo. Beim Push auf `main` baut GitHub ihn selbst und veröffentlicht ihn. `npm run build:move` erzeugt in `dist-move/` die Umzugsseite.

- [esbuild](https://esbuild.github.io/) fasst die Skripte zu einer Datei zusammen und verkleinert sie, ebenso das CSS.
- Neue Skripte brauchen nur ein `import`, neue Dateien in `public/` gar nichts. Die Liste für das Spielen ohne Netz entsteht von selbst.
- „Update laden“ erscheint nur, wenn sich am Spiel etwas geändert hat, nicht bei Änderungen an Tests oder Notizen.
- `dist/index.html` läuft auch per Doppelklick, ohne Server.

### Bilder in diesem README

Die Bilder liegen nicht im Repo. Bei jeder Veröffentlichung spielt `scripts/screenshots.js` das frisch gebaute Spiel an, nimmt sie neu auf und stellt sie mit dem Spiel online. Sie zeigen deshalb immer die Fassung, die gerade live ist. GitHub kann ein altes Bild noch kurze Zeit zwischenspeichern.

`npm run screenshots` nimmt sie lokal auf, nach `dist/screenshots/`. Das braucht wie die Tests einmalig `npx playwright install chromium`. Klappt die Aufnahme beim Veröffentlichen nicht, bleibt die bisherige Fassung samt Bildern online.

Genauso entsteht mit `npm run website` nach dem Build der Ordner `dist/website/`: Texte, Bilder und Höhepunkte aus dem Changelog für die Seite auf [softcapgames.com](https://www.softcapgames.com/), die sie sich jede Nacht holt. Mit dem Secret `WEBSITE_TOKEN` stößt der Workflow das auch gleich nach dem Veröffentlichen an, siehe [dort](https://github.com/enr-beck/softcapgames-website#pages-of-the-games).

Damit die Texte dort nicht veralten, prüft `.github/workflows/website-texts.yml` jeden Pull Request: Steht im Changelog etwas Neues unter „Added“, muss auch `scripts/website-texts.js` geändert sein oder in der Beschreibung des Pull Requests stehen, warum nicht. Für einen früheren Merge geht das lokal mit `node scripts/check-website-texts.js <Commit>`.

## Veröffentlichen

Das Spiel läuft unter <https://parzelle-17.softcapgames.com/>, hinter dem Caddy von [quadrant-reign](https://github.com/enr-beck/quadrant-reign) auf demselben Server. Die alte Adresse <https://enr-beck.github.io/parzelle-17/> zeigt die Umzugsseite und behält die Bilder für dieses README. Den Spielstand gibt sie im Link mit, in dem Teil hinter dem `#`, den Browser an keinen Server senden.

Einmalig einrichten:

1. **DNS:** `parzelle-17.softcapgames.com` hat einen A-Eintrag mit der Adresse des Servers.
2. **Server:** Der Schlüssel gehört nur GitHub Actions und darf nur dieses Spiel veröffentlichen.

   ```bash
   ssh-keygen -t ed25519 -N "" -C parzelle-17-deploy -f deploy_key
   scp deploy/setup.sh root@<server>:/root/parzelle-setup.sh
   scp deploy_key.pub root@<server>:/root/parzelle_deploy_key.pub
   ssh root@<server> bash /root/parzelle-setup.sh /root/parzelle_deploy_key.pub
   ```

3. **GitHub**, unter Settings → Secrets and variables → Actions:

   | Name | Art | Inhalt |
   |---|---|---|
   | `GAME_HOST` | Variable | Adresse des Servers |
   | `GAME_SSH_KEY` | Secret | Inhalt von `deploy_key`, die Datei danach löschen |
   | `GAME_KNOWN_HOSTS` | Secret | Ausgabe von `ssh-keyscan -t ed25519 <server>`, vorher den Fingerabdruck mit dem bekannten vergleichen |
   | `MOVED` | Variable | `true`, sobald das Spiel an der neuen Adresse läuft. Bis dahin bleibt es auch an der alten |

4. Actions → Veröffentlichen → Run workflow, nach jeder Änderung an diesen Einstellungen.

## Tests

```bash
npm install
npx playwright install chromium
npm run typecheck   # TypeScript prüfen, wenige Sekunden
npm test
```

| Skript | Prüft | Dauer |
|---|---|---|
| `node tests/splash.js` | Intro: erscheint vor dem Spiel, endet von selbst, kommt nach dem Neuladen nicht wieder, und was es überspringt, erreicht das Spiel nicht | etwa 15 Sekunden |
| `node tests/rules.js` | Zusatzregeln, Zahl der Nachträge, Anträge, Einspruch, Aushänge mit Wirkung, Fundsachen, Gang der Uhr, Aktenordner, Spielanleitung, Vorlesestunde, unvollständige Spielstände | etwa 25 Sekunden |
| `node tests/minigames.js` | Mini-Games: Auslöser, Überspringen, Bonus, Bedienung mit Tastatur, Maus und Finger | etwa 30 Sekunden |
| `node tests/texts.js` | Vier Wochen ohne wiederholte Texte | gut 1 Minute |
| `node tests/weeks.js` | Ganze Wochen bis zu allen fünf Ausgängen, eine davon mit allen dreizehn Nachträgen zugleich | 4 bis 5 Minuten |
| `node tests/season.js` | Alle acht Saisonwochen, Übergang, Freischaltungen, Nachträge, Abmahnungen, Einspruch, Fortsetzungsgeschichte, Finale mit allen Ausgängen | etwa 4 bis 5 Minuten |
| `node tests/second-year.js` | Zweites Pachtjahr: Freischaltung, Entwürfe, Hauptweg, Nachbarn, alle Ausgänge, eine Fassung auf Englisch. Zwei Bots gärtnern alle acht Wochen, einer ohne und einer mit Besuchen | 1 bis 2 Minuten |
| `node tests/incompatible-saves.js` | Hinweis bei Spielständen, die nicht mehr passen | wenige Sekunden |
| `node tests/transfer.js` | Spielstand mitnehmen: Datei erzeugen, einlesen, falsche Dateien ablehnen | wenige Sekunden |
| `node tests/language.js` | Übersetzung vollständig, Sprachwahl, eine Woche in beiden Modi und das Finale auf Englisch | gut 1 Minute |
| `node tests/certificate.js` | Bescheid als Bild: alle Ausgänge in beiden Sprachen, Teilen und Speichern | etwa 25 Sekunden |
| `node tests/changelog.js` | Format und Übereinstimmung der beiden Changelogs, „Was ist neu?“ im Spiel | etwa 30 Sekunden |
| `node tests/website-texts.js` | Erinnerung an die Texte für softcapgames.com: wann die Prüfung grün und wann sie rot ist | wenige Sekunden |
| `node tests/mobile.js` | Handyansicht hochkant und quer, nur mit Tippen und Wischen, dazu schmale Handys ab 320 Pixel Breite | etwa 40 Sekunden |
| `node tests/sound.js` | Geräuschkulisse je Tageszeit, Mittagsruhe, Chorprobe, Tonknopf, erste Eingabe, Hintergrund und Rückkehr | etwa 35 Sekunden |
| `node tests/move.js` | Umzug von der alten Adresse: Spielstand und Einstellungen kommen mit, installierte Apps finden den Weg | wenige Sekunden |
| `npm run test:deploy` | Veröffentlichung auf dem Server, mit `CADDY=<Pfad>` auch die Seite in Caddy. Braucht bash und gehört nicht zu `npm test` | wenige Sekunden |
| `node tests/pwa.js` | Veröffentlichte Dateien vollständig, Start ohne Netz, Wechsel auf eine neue Fassung | wenige Sekunden |

Fast jedes Skript baut das Spiel vorher frisch. Einzelne Wochen gehen schneller, zum Beispiel `node tests/weeks.js lazy loud`. Screenshots landen in `tests/screenshots/`.

Schlägt ein Lauf fehl, steht am Ende sein Startwert: `SEED=17 node tests/weeks.js` spielt mit demselben Zufall noch einmal. `SLOW=4 node tests/rules.js` bremst den Browser auf ein Viertel. So zeigen sich Fehler, die sonst nur auf einem ausgelasteten Rechner auftreten.

Die Tests laufen in Chromium. `BROWSER=webkit node tests/mobile.js` spielt dasselbe in der Engine von Safari, `BROWSER=firefox` in der von Firefox. Das braucht einmalig `npx playwright install --with-deps webkit firefox`. Beide zeichnen ohne Grafikkarte langsamer: Meldet ein Skript mit mehreren gleichzeitigen Läufen dort ein Zeitlimit, den Lauf einzeln wiederholen.

## Lizenz

- **Code:** [MIT-Lizenz](LICENSE), frei nutzbar, solange der Lizenzhinweis dabeibleibt.
- **Texte und Figuren:** alle Rechte vorbehalten. Frau Kowalke und die Dialoge dürfen nicht in andere Projekte übernommen werden.
- **Schriften:** Grenze Gotisch und Alegreya Sans, beide unter der SIL Open Font License (`public/fonts/LICENSE.txt`).
