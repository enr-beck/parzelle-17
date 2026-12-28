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
| `texte.js` | Übrige längere Texte |
| `grafik.js` | Vektorgrafik auf Canvas |
| `spiel.js` | Spiellogik, Bedienung, Dialoge |
| `stil.css` | Gestaltung der Oberfläche |

## Schriften

Grenze Gotisch und Alegreya Sans, beide unter der SIL Open Font License (`fonts/LICENSE.txt`).
