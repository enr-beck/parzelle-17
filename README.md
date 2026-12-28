# Parzelle 17

Ein gemütliches, humorvolles Gartenspiel für den Browser. Du übernimmst eine verwilderte Parzelle in der Kolonie „Abendfrieden e. V.“ und hast sieben Tage bis zur Begehung durch die Vorsitzende, Frau Kowalke.

Auf dem Startbildschirm wählst du zwischen zwei Modi. Beide haben einen eigenen Spielstand, „Zum Startbildschirm“ unter „Ordnung“ führt jederzeit zurück:

- **Einzelwoche:** sieben Tage, zwei zufällige Nachträge, ein Bescheid.
- **Saison:** acht Wochen zu je etwa 10 Minuten, jederzeit unterbrechbar. Garten, Geld, Hecke und Beziehung bleiben, jede Woche kommt ein Nachtrag dazu, und Frau Kowalke taut langsam auf. Zurzeit sind die **Wochen 1 bis 3** spielbar.

## Spielen

Online: **https://enr-beck.github.io/parzelle-17/** (wird bei jedem Push auf `main` aktualisiert)

**Als App:** In Chrome und Edge auf „Installieren“ oben im Spiel klicken. Auf iPhone und iPad in Safari „Teilen“ und dann „Zum Home-Bildschirm“ wählen. Nach dem ersten Laden läuft das Spiel auch ohne Netz. Gibt es eine neue Fassung, erscheint oben der Knopf „Neue Fassung“. Sonst wird sie übernommen, sobald das Spiel ganz geschlossen war.

Lokal: `index.html` im Browser öffnen. Es gibt keinen Build-Schritt und keine Abhängigkeiten.

| Taste | Wirkung |
|---|---|
| WASD oder Pfeiltasten | Laufen |
| E oder Klick | Benutzen, ernten, reden |
| 1 bis 4 | Hacke, Gießkanne, Saatgut, Heckenschere |
| 5 | Dekoration (Saison, ab Woche 2) |
| R | Vereinsordnung und Pause |
| F | Aktenordner |

Auf dem Handy genügt Tippen. Die Karte zeigt dort einen Ausschnitt (Laube, Beet oder Zaun), der mitläuft. Wischen oder die Knöpfe am Kartenrand verschieben den Blick. Die Punkte am Knopf „Ordnung“ zeigen, welche Regeln gerade erfüllt sind.

Spielstand und Aktenordner liegen im localStorage des Browsers. Einzelwoche (`parzelle17.v1`) und Saison (`parzelle17.saison.v1`) haben getrennte Spielstände, der Aktenordner sammelt beide.

## Dateien

| Datei | Inhalt |
|---|---|
| `spielwerte.js` | Alle Werte zum Ausbalancieren, auch die Zusatzregeln. Alles zur Saison steht unter `SAISON` |
| `gespraeche.js` | Gespräche und Aushänge (Neues immer ans Ende einer Liste) |
| `texte.js` | Übrige längere Texte, auch die Kommentare der Begehung |
| `saisontexte.js` | Texte der Saison: Szenen, Bescheide, Wochenwechsel, Dekoration |
| `grafik.js` | Vektorgrafik auf Canvas |
| `spiel.js` | Spiellogik, Bedienung, Dialoge |
| `stil.css` | Gestaltung der Oberfläche |
| `manifest.webmanifest`, `icons/` | Name, Farben und Symbole der installierten App |
| `sw.js` | Service Worker für das Spielen ohne Netz. **Neue Spieldateien in `DATEIEN` eintragen**, sonst fehlen sie offline |
| `pwa.js` | Knöpfe „Installieren“ und „Neue Fassung“ |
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
| `node saison.js` | Drei Saisonwochen, Übergang, Freischaltungen, Nachträge, Abmahnungen | etwa 2 bis 3 Minuten |
| `node handy.js` | Handyansicht hochkant und quer, nur mit Tippen und Wischen | etwa 20 Sekunden |
| `node pwa.js` | Veröffentlichte Dateien vollständig, Start ohne Netz, Wechsel auf eine neue Fassung | wenige Sekunden |

Einzelne Wochen gehen schneller, zum Beispiel `node wochen.js faul laut`. Screenshots landen in `tests/bilder/`.

## Schriften

Grenze Gotisch und Alegreya Sans, beide unter der SIL Open Font License (`fonts/LICENSE.txt`).
