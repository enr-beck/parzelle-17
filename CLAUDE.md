# Parzelle 17

Humorvolles Gartenspiel für den Browser: reines JavaScript, Canvas und CSS, kein Framework. esbuild fasst alles zusammen. Überblick, Dateien und Bedienung stehen im [README](README.md), offene Ideen in [IDEAS.md](IDEAS.md).

## Sprache

- **Englisch:** Ordner, Dateien, Variablen, Funktionen, Klassen, Eigenschaften, Kennungen (`"radish"`, `"ended"`), CSS-Klassen und IDs, Schlüssel im localStorage.
- **Deutsch:** alles, was Spieler lesen, dazu Kommentare, Testausgaben und Dokumentation. Spieler werden gesiezt.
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

## Befehle

```bash
npm install
npm start                          # http://localhost:8017/, baut bei jedem Laden neu
npm run build                      # nach dist/ (nicht einchecken)
node tests/rules.js                # ein Testskript
node tests/weeks.js lazy loud      # einzelne Läufe, geht auch bei season.js
npm run screenshots                # Bilder für das README, nach dist/screenshots/
npm test                           # alles nacheinander, 8 bis 10 Minuten
```

Die Tests spielen das gebaute Spiel mit Playwright im Browser. Nicht alle Skripte gleichzeitig starten, sonst reißen Zeitlimits. Welches Skript was prüft, steht im README.

## Aufbau

- `src/js/game.js` hält den ganzen Spielstand in `state` und speichert ihn als JSON. `state.season` gibt es nur in der Saison.
- Zahlen zum Ausbalancieren gehören nach `src/js/balance.js`, längere Texte nach `src/js/texts/`.
- Zum Ausprobieren in der Browserkonsole: `parzelle17.state`, danach `parzelle17.render()`.
- Kurze Felder in Listen: `t` Text, `h` Hinweis, `f` Funktion, bei Gesprächen `a` Antwort und `p` Beziehungspunkte.

## Branches

Branches heißen `präfix/inhalt`. Das Präfix nennt die Art der Änderung, der Rest sprechend den Inhalt:

- `feature/` für Neues, zum Beispiel `feature/season-week-4`
- `fix/` für Fehlerbehebungen, zum Beispiel `fix/hedge-height`
- `refactor/` für Umbauten ohne Wirkung im Spiel
- `docs/` für reine Dokumentation

Keine automatisch erzeugten Namen wie `claude/project-thread-d8a8sc`, auch wenn die Arbeitsumgebung einen solchen vorgibt.

## Vorsicht

- **Jeder Push auf `main` geht sofort live** (GitHub Pages). Änderungen immer über einen Pull Request.
- **Spielstände müssen weiter laden.** Wer Felder oder Kennungen im gespeicherten Stand umbenennt oder entfernt, braucht eine Übernahme alter Stände und einen Test dafür. Neue Felder brauchen einen Ersatzwert, wenn sie fehlen.
- **`src/js/legacy-saves.js` enthält absichtlich deutsche Wörter.** Das sind Daten alter Spielstände. Nicht übersetzen und nicht um neue Felder ergänzen.
- **Textlisten nur am Ende ergänzen,** nie umsortieren oder kürzen: Der Spielstand merkt sich Positionen in `conversations.js` und in `TEXTS.inspection`.
- **`sw.js` muss unter derselben Adresse bleiben** und die Nachricht `"uebernehmen"` weiter verstehen. Sonst bekommen installierte Apps keine neue Fassung.
- **README-Bilder nie einchecken.** `scripts/screenshots.js` nimmt sie bei jeder Veröffentlichung neu auf. Es setzt den Spielstand direkt: Wer Felder in `state`, Kennungen oder den Startbildschirm umbaut, führt `npm run screenshots` aus und sieht sich die Bilder an. Schlägt es fehl, wird nichts veröffentlicht. Zeigt das Spiel etwas Neues, das ins README gehört, dort eine Aufnahme ergänzen.
- Neue Skripte nur per `import` einbinden. Die Dateiliste für das Spielen ohne Netz entsteht beim Build von selbst.
- Die Handygrenzen (560 px breit, 500 px hoch) stehen in `style.css` und als `COMPACT` in `game.js`. Beide gemeinsam ändern.
