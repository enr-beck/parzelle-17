# Parzelle 17

Ein gemütliches, humorvolles Gartenspiel für den Browser. Du übernimmst eine verwilderte Parzelle in der Kolonie „Abendfrieden e. V.“ und hast sieben Tage bis zur Begehung durch die Vorsitzende, Frau Kowalke.

## Spielen

`index.html` im Browser öffnen. Es gibt keinen Build-Schritt und keine Abhängigkeiten.

| Taste | Wirkung |
|---|---|
| WASD oder Pfeiltasten | Laufen |
| E oder Klick | Benutzen, ernten, reden |
| 1 bis 4 | Hacke, Gießkanne, Saatgut, Heckenschere |
| R | Vereinsordnung und Pause |
| F | Aktenordner |

Spielstand und Aktenordner liegen im localStorage des Browsers.

## Dateien

| Datei | Inhalt |
|---|---|
| `spielwerte.js` | Alle Werte zum Ausbalancieren, auch die Zusatzregeln |
| `gespraeche.js` | Gespräche und Aushänge (Neues immer ans Ende einer Liste) |
| `texte.js` | Übrige längere Texte, auch die Kommentare der Begehung |
| `grafik.js` | Vektorgrafik auf Canvas |
| `spiel.js` | Spiellogik, Bedienung, Dialoge |
| `stil.css` | Gestaltung der Oberfläche |
| `tests/` | Bots, die das Spiel im Browser durchspielen |
| `IDEEN.md` | Offene Ideen und nächste Schritte |

## Tests

Nur zum Entwickeln nötig, mit Node.js und Playwright:

```bash
cd tests
npm install
npx playwright install chromium
npm test
```

| Skript | Prüft | Dauer |
|---|---|---|
| `node regeln.js` | Zusatzregeln, Aktenordner, alte Spielstände | etwa 25 Sekunden |
| `node texte.js` | Vier Wochen ohne wiederholte Texte | gut 1 Minute |
| `node wochen.js` | Ganze Wochen bis zu allen fünf Ausgängen | 4 bis 5 Minuten |

Einzelne Wochen gehen schneller, zum Beispiel `node wochen.js faul laut`. Screenshots landen in `tests/bilder/`.

## Schriften

Grenze Gotisch und Alegreya Sans, beide unter der SIL Open Font License (`fonts/LICENSE.txt`).
