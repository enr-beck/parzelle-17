/* Liest CHANGELOG.md und CHANGELOG.de.md für „Was ist neu?“ und merkt sich, welche Versionen schon gelesen sind.
   Beide Dateien sind die einzige Quelle. scripts/build.js bindet sie als Text ein, deshalb geht das auch ohne Netz. */
import ENGLISH from "../../CHANGELOG.md";
import GERMAN from "../../CHANGELOG.de.md";
import type { Language } from "./types.ts";

const KEY = "parzelle17.seenVersion";
const HEADING = /^## \[(\d+\.\d+\.\d+)\] - (\d{4}-\d\d-\d\d) (\d\d:\d\d) UTC - (\S.*)$/;
const PULL_REQUESTS = /\s*\(\[#\d+\]\([^)]*\)(?:, \[#\d+\]\([^)]*\))*\)$/;
/* Gruppen in beiden Sprachen. An der Art hängen Farbe und Bild */
export type Kind = "added" | "changed" | "fixed";
export interface Group { kind: Kind; title: string; entries: string[] }
export interface Version { version: string; time: string; title: string; groups: Group[] }
export const KINDS: Record<string, Kind | undefined> = { Added: "added", Changed: "changed", Fixed: "fixed", Neu: "added", Geändert: "changed", Behoben: "fixed" };

/* Liefert [{ version, time, title, groups: [{ kind, title, entries }] }], Reihenfolge wie in der Datei. Verweise auf Pull Requests entfallen */
export function parseChangelog(markdown: string) {
  const versions: Version[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    const [, version, date, time, title] = line.match(HEADING) || [], groups = versions.at(-1)?.groups;
    if (version) versions.push({ version, time: `${date}T${time}Z`, title: title!, groups: [] });
    else if (!groups) continue; // Einleitung
    else if (line.startsWith("### ")) { const name = line.slice(4).trim(); groups.push({ kind: KINDS[name]!, title: name, entries: [] }); }
    else if (line.startsWith("- ")) groups.at(-1)?.entries.push(line.slice(2).trim().replace(PULL_REQUESTS, ""));
  }
  return versions;
}

/* Aus Markdown werden nur Fettes, Code und Verweise übernommen (diese ohne Ziel). Alles andere bleibt Text, HTML wird maskiert */
export const entryHtml = (entry: string) => entry.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

/* Ist Version a neuer als Version b? */
export function isNewer(a: string, b: string) {
  const x = a.split("."), y = b.split("."), i = x.findIndex((n, j) => n !== y[j]);
  return i >= 0 && +x[i]! > +y[i]!;
}

/* Für softcapgames.com: die neuesten Versionen, unter deren Überschrift in CHANGELOG.md diese Zeile steht, mit Titel und erstem Eintrag.
   Das Spiel selbst übergeht sie. */
export const HIGHLIGHT = "<!-- highlight -->";
export const markedVersions = (markdown: string) => markdown.split(/^(?=## )/m).filter(part => part.startsWith("## ") && part.split(/\r?\n/).includes(HIGHLIGHT)).map(part => part.match(/^## \[([\d.]+)\]/)?.[1]);
export function highlights(language: Language, count = 3) {
  const marked = markedVersions(ENGLISH), plain = (entry: string) => entry.replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  return versions(language).filter(v => marked.includes(v.version)).slice(0, count).map(({ time, title, groups }) => ({ time, title, text: plain(groups[0]!.entries[0]!) }));
}

/* Deutsch hat eine eigene Datei, alle anderen Sprachen sehen die englische. Neueste zuerst */
const parsed: Partial<Record<Language, Version[]>> = {};
export const versions = (language: Language) => parsed[language] ??= parseChangelog(language === "de" ? GERMAN : ENGLISH);

const seen = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; /* ohne Speicher spielbar */ } };
/* Beide Dateien enthalten dieselben Versionen, die Sprache ist hier also gleich */
export const unread = () => { const last = seen(); return last ? versions("en").filter(v => isNewer(v.version, last)) : []; };
export function markRead() { try { localStorage.setItem(KEY, versions("en")[0]!.version); } catch (e) { /* ohne Speicher spielbar */ } }
if (!seen()) markRead(); // beim ersten Besuch wäre alles neu, dann ist kein Hinweis nötig
