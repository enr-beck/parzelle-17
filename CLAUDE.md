# Parzelle 17

Humorvolles Gartenspiel für den Browser: TypeScript, Canvas und CSS, kein Framework. esbuild fasst alles zusammen. Überblick, Dateien und Bedienung stehen im [README](README.md), offene Ideen im [Backlog](planning/backlog.md).

## Sprache

- **Englisch:** Ordner, Dateien, Variablen, Funktionen, Klassen, Eigenschaften, Kennungen (`"radish"`, `"ended"`), CSS-Klassen und IDs, Schlüssel im localStorage.
- **Deutsch:** Kommentare, Testausgaben und Dokumentation.
- **Beides:** alles, was Spieler lesen. Deutsch ist die Grundlage, Spieler werden gesiezt. Jeder neue Text braucht seine englische Fassung, `node tests/language.js` prüft das.
- **Ton im Englischen:** nachgedichtet, nicht wörtlich übersetzt. Das Spiel spielt weiter in Deutschland, in trockenem, überkorrektem britischem Amtsenglisch („one“, „I shall“, Frau Kowalke kürzt nie ab). „Frau Kowalke“, „Herr Lehmann“ und „Günther“ bleiben. Feste Begriffe: inspection, ruling, formal warning, amendment, shed, Midday Quiet, breach, the Chair, Table Fund, District Association.
- Eigennamen bleiben: `parzelle17`, `kowalke`, `horst`.

Feste Begriffe, damit nicht zwei Namen für dasselbe entstehen:

| Im Spiel | Im Code | Im Spiel | Im Code |
|---|---|---|---|
| Begehung | `inspection` | Laube | `hut` |
| Bescheid | `verdict` | Hecke | `hedge` |
| Ausgang der Woche | `outcome` | Lücke im Zaun | `gap` |
| Abmahnung | `warning` | Kürbis | `pumpkin` |
| Nachtrag, Zusatzregel | `extraRules` | Druckmittel | `leverage` |
| Aktenordner | `records` | Mittagsruhe | `quiet` |
| Aushang | `notices` | Störung | `disturbances` |
| Gespräch | `talks` | Beziehung | `relationship` |
| Vereinsordnung | `bylaws` | Tischfonds | `fund` |
| Antrag | `application` | Ausnahme | `exemption` |
| Aushang mit Wirkung | `noticeEffects` | Bescheid als Bild | `certificate` |
| Vorlesestunde | `reading` | Lesezeichen | `books` |
| Geräuschkulisse | `ambience` | Fundsache | `find` |
| Einspruch | `appeal` | Gang der Uhr | `pace` |
| Was ist neu? | `news` | Pachtjahr | `year` |
| Hauptweg | `path` | Gartentor | `gate` |
| Nachbar, Nachbarin | `neighbor` | Vertrauen | `trust` |
| Entwurf | `draft` | Gegenleistung, Gefälligkeit | `benefit` |
| Dienstgang | `duty` | Gegenbegehung | `counter` |
| Erinnerungsstück | `memento` | Mini-Game | `game`, `minigames` |
| Löwenzahn, Wurzel | `dandelion`, `root` | Vereinswaage | `scale` |
| Haltung bewahren | `composure` | Musik im Hintergrund | `backgroundMusic` |
| Einstellungen | `settings` | | |

## Befehle

```bash
npm install
npm start                          # http://localhost:8017/, baut bei jedem Laden neu
npm run build                      # nach dist/ (nicht einchecken)
node tests/rules.js                # ein Testskript
node tests/weeks.js lazy loud      # einzelne Läufe, geht auch bei season.js
npm run typecheck                  # Typen prüfen, wenige Sekunden
npm run screenshots                # Bilder für das README, nach dist/screenshots/
npm run website                    # nach dem Build: Texte und Bilder für softcapgames.com, nach dist/website/
npm test                           # alles nacheinander, 8 bis 10 Minuten
```

Die Tests spielen das gebaute Spiel mit Playwright im Browser. Nicht alle Skripte gleichzeitig starten, sonst reißen Zeitlimits. In den Tests nie eine feste Zeit auf eine Wirkung warten, sondern mit `ready()` und `reaches()` aus `tests/helpers.js`: Die Spielzeit hinkt auf einem ausgelasteten Rechner der echten nach. Welches Skript was prüft, steht im README.

## Aufbau

- `src/js/game.ts` hält den ganzen Spielstand in `state` und speichert ihn als JSON. `state.season` gibt es nur in der Saison.
- **Pachtjahre:** `state.season.year` (fehlt im ersten Jahr) entscheidet, welche Werte und Saisontexte gelten. `SEASON.YEARS[2]` in `balance.ts` und `SECOND_YEAR.season` überschreiben nur, was im zweiten Jahr anders ist. Umgeschaltet wird in `updateCrops()`.
- **Weitere Gärten am Hauptweg:** `PATH.NEIGHBORS` in `balance.ts`, dazu Zeichnung in `path.ts` und Texte in `second-year.ts`. Der Weg wird von selbst länger.
- Zahlen zum Ausbalancieren gehören nach `src/js/balance.ts`, alle Texte nach `src/js/texts/`: Knöpfe, kurze Meldungen und Namen in `ui.ts`, längere Texte in die übrigen Dateien. In `game.ts` stehen keine Spieltexte.
- `src/js/texts/en/` hat dieselben Dateien und denselben Aufbau, aber nur Texte. `src/js/language.ts` legt sie über das Deutsche. Bilder, Bedingungen und Punkte stehen nur in der deutschen Datei. Alle anderen Skripte holen Texte aus `language.ts`, nie direkt aus `texts/`.
- **TypeScript nur in `src/js/`:** `scripts/` und `tests/` sind CommonJS und bleiben JavaScript, `splash.js` ist eine Kopie und hat nur Typen in `splash.d.ts`. Importe mit der Endung `.ts`, kein `enum`, `namespace`, `any` oder `@ts-ignore`. esbuild prüft keine Typen, das macht nur `npm run typecheck`, auch vor jeder Veröffentlichung.
- **Typen:** Spielstand, Aktenordner und Daten stehen in `types.ts`. Den Typ der englischen Texte leitet `Translation` aus der deutschen Datei ab: Fehlt ein Schlüssel oder ist einer zu viel, scheitert der Typcheck.
- Zum Ausprobieren in der Browserkonsole: `parzelle17.state`, danach `parzelle17.render()`.
- Kurze Felder in Listen: `t` Text, `h` Hinweis, `f` Funktion, bei Gesprächen `a` Antwort und `p` Beziehungspunkte.

## Branches

Branches heißen `präfix/inhalt`. Das Präfix nennt die Art der Änderung, der Rest sprechend den Inhalt:

- `feature/` für Neues, zum Beispiel `feature/season-week-4`
- `fix/` für Fehlerbehebungen, zum Beispiel `fix/hedge-height`
- `refactor/` für Umbauten ohne Wirkung im Spiel
- `docs/` für reine Dokumentation

Keine automatisch erzeugten Namen wie `claude/project-thread-d8a8sc`, auch wenn die Arbeitsumgebung einen solchen vorgibt.

## Version und Changelog

`CHANGELOG.md` (Englisch) und `CHANGELOG.de.md` (Deutsch) sind die einzige Quelle für „Was ist neu?“ im Spiel. `src/js/changelog.ts` liest sie, `src/js/news.ts` zeigt sie an, `node tests/changelog.js` prüft sie.

- **Jeder Pull Request mit sichtbaren Änderungen an Oberfläche oder Mechanik** trägt oben in beiden Dateien die nächste Patch-Version ein (`0.1.25` → `0.1.26`). Alle anderen (Umbauten, Tests, Build, Dokumentation, Planung) bekommen weder Eintrag noch Version.
- **Eine neue Minor-Version** gibt es nur, wenn Enrico darum bittet.
- **Mehrere offene Pull Requests:** Der zuerst gemergte behält seine Nummer, die anderen nummerieren neu und setzen die Uhrzeit neu, damit die Reihenfolge stimmt.
- **Überschrift:** `## [0.1.26] - 2026-12-28 14:05 UTC - Kurzer Titel`, mit der Zeit, zu der der Eintrag entsteht (`date -u '+%F %H:%M'`).
- **Gruppen** in dieser Reihenfolge und nur bei Bedarf: `### Added`, `### Changed`, `### Fixed`, auf Deutsch `### Neu`, `### Geändert`, `### Behoben`. Entferntes gehört zu „Changed“. Beide Dateien haben dieselben Versionen, Zeiten und Gruppen und je Gruppe gleich viele Einträge.
- **Einträge** sind kurz und für Spieler verständlich, ohne Datei- oder Funktionsnamen, in Ton und Begriffen des Spiels. In der englischen Datei endet jeder mit dem Link zum Pull Request, das Spiel blendet ihn aus.
- **Höhepunkte:** Große Neuerungen bekommen direkt unter der Überschrift `<!-- highlight -->`, nur in `CHANGELOG.md`: neue Inhalte und Spielmodi, aber keine Behebungen, keine Balance, keine kleinen Annehmlichkeiten und nichts zum Intro. softcapgames.com zeigt die neuesten drei mit Titel und erstem Eintrag, der also für sich verständlich sein muss.
- **Nichts verraten,** was Spieler erst im Spiel entdecken sollen, zum Beispiel, was hinter dem Zaun liegt.
- Die Nummer steht nur in den Changelogs. Mit `v` im Spielstand und der Kennung der Fassung aus dem Build hat sie nichts zu tun.

## Seite auf softcapgames.com

Alles, was die Website über das Spiel zeigt, kommt von hier: `scripts/website-texts.js` hat die Texte, `scripts/website.js` nimmt die Bilder auf. Beides geht mit dem Spiel online, und die Website holt es sich jede Nacht. Macht eine Änderung diese Texte falsch oder fügt sie etwas hinzu, das man vor dem Spielen wissen sollte, werden sie im selben Pull Request angepasst, in beiden Sprachen. Zahlen kommen aus `balance.ts`.

**Bei jedem neuen Eintrag unter „Added“** erinnert eine Prüfung im Pull Request daran (`scripts/check-website-texts.js`). Erst `scripts/website-texts.js` in beiden Sprachen lesen. Stimmt dort alles noch und fehlt nichts, kommt in die Beschreibung des Pull Requests als eigene Zeile der Satz unten, mit einem echten Grund statt des Platzhalters. Nie ungelesen schreiben, nur um die Prüfung grün zu bekommen.

```
Website texts: not affected, because <Grund>
```

## Vorsicht

- **Jeder Push auf `main` geht sofort live** (eigener Server und GitHub Pages, siehe README unter „Veröffentlichen“). Änderungen immer über einen Pull Request.
- **Spielstände nicht nebenbei unbrauchbar machen.** Neue Felder brauchen einen Ersatzwert, wenn sie fehlen. Wer Felder oder Kennungen im gespeicherten Stand umbenennt oder entfernt, erhöht `v` in `newState()` und `load()`. Alte Stände werden nicht übernommen: Der Startbildschirm zeigt dann einen Hinweis (`isIncompatible` in `game.ts`).
- **Textlisten nur am Ende ergänzen, in beiden Sprachen an derselben Stelle,** nie umsortieren oder kürzen: Spielstand und Aktenordner merken sich Positionen in `conversations.ts`, in den Büchern unter `TEXTS.reading` und in allen Listen mit mehreren Fassungen in `texts.ts` und `season-texts.ts`. Neue Fassungen wählt in `game.ts` `comment()` (Begehung) oder `say()` (sofort) aus.
- **`sw.js` muss unter derselben Adresse bleiben** und die Nachricht `"uebernehmen"` weiter verstehen. Sonst bekommen installierte Apps keine neue Fassung.
- **Die alte Adresse bleibt:** `src/js/move-sw.ts` ersetzt dort `sw.js` und muss dieselben Nachrichten verstehen. Neue Einstellungen im localStorage gehören in die Liste in `address.ts`, solange Spieler von dort umziehen.
- **README-Bilder nie einchecken.** `scripts/screenshots.js` nimmt sie bei jeder Veröffentlichung neu auf. Es setzt den Spielstand direkt: Wer Felder in `state`, Kennungen oder den Startbildschirm umbaut, führt `npm run screenshots` und `npm run website` aus und sieht sich die Bilder an. Schlägt es fehl, wird nichts veröffentlicht. Zeigt das Spiel etwas Neues, das ins README gehört, dort eine Aufnahme ergänzen.
- **`src/js/splash.js` nicht hier ändern.** Es ist die Kopie des Intros aus [soft-cap-brand](https://github.com/enr-beck/soft-cap-brand), Änderungen kommen zuerst dort hinein. Was sich beim Start von selbst öffnet oder auf Eingaben hört, wartet auf `softCapSplash.done` oder prüft `softCapSplash.active`.
- Neue Skripte nur per `import` einbinden. Die Dateiliste für das Spielen ohne Netz entsteht beim Build von selbst.
- Die Handygrenzen (560 px breit, 500 px hoch) stehen in `style.css` und als `COMPACT` in `game.ts`. Beide gemeinsam ändern.
