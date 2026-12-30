"use strict";
/* Erinnert bei neuen Funktionen an die Texte für softcapgames.com. Ob sie inhaltlich stimmen, kann das Skript nicht beurteilen.
   Vergleicht einen Merge-Commit mit seinem ersten Vorgänger, dem Ziel-Branch. .github/workflows/website-texts.yml ruft es für jeden Pull Request auf,
   die Beschreibung kommt in PR_BODY. Frühere Merges: node scripts/check-website-texts.js <Commit> */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { load } = require("./build");
const { parseChangelog } = load("changelog.ts");

const CHANGELOG = "CHANGELOG.md", TEXTS = "scripts/website-texts.js";
const LINE = "Website texts: not affected, because <Grund>";

/* Einträge unter „Added“ je Version */
function added(markdown) {
  const versions = parseChangelog(markdown), headings = markdown.match(/^## .*$/gm) || [];
  if (versions.length !== headings.length) throw Error(`${CHANGELOG}: Nicht jede Überschrift ist lesbar, das Format prüft „node tests/changelog.js“`);
  return new Map(versions.map(v => [v.version, v.groups.filter(g => g.kind === "added").flatMap(g => g.entries)]));
}

/* Es zählt die Anzahl je Version, damit eine bessere Formulierung nicht als neu gilt. Genannt wird, was es wörtlich noch nicht gab */
function newEntries(before, after) {
  const old = added(before);
  return [...added(after)].flatMap(([version, entries]) => {
    const known = old.get(version) || []; if (entries.length <= known.length) return [];
    const unknown = entries.filter(e => !known.includes(e)); return (unknown.length ? unknown : entries).map(text => ({ version, text }));
  });
}

/* Die Zeile muss für sich stehen und sichtbar sein. Ein Grund hat mindestens zwei Wörter, der Platzhalter ist keiner */
function hasReason(description) {
  return description.replace(/<!--[\s\S]*?(?:-->|$)/g, "").split(/\r?\n/).some(line => {
    const reason = line.trim().match(/^Website texts: not affected, because (.+)$/i)?.[1];
    return (reason?.replace(/<[^>]*>/g, "").match(/\p{L}{2,}/gu) || []).length >= 2;
  });
}

/* Liefert die Meldung, oder null, wenn alles in Ordnung ist */
function check({ before, after, textsChanged, description }) {
  const entries = newEntries(before, after);
  if (!entries.length || textsChanged || hasReason(description)) return null;
  return [
    `Neu unter „Added“ in ${CHANGELOG}, aber ${TEXTS} ist unverändert:`, ...entries.map(e => `- [${e.version}] ${e.text}`), "",
    `Bitte ${TEXTS} lesen. Stimmt dort etwas nicht mehr oder fehlt etwas, das man vor dem Spielen wissen sollte, die Texte in beiden Sprachen anpassen.`,
    "Sonst diese Zeile mit einem echten Grund in die Beschreibung des Pull Requests setzen. Danach läuft die Prüfung von selbst erneut:", "", LINE,
  ].join("\n");
}

/* Vergleicht commit mit commit^1 im Repository cwd */
function checkCommit(commit, description, cwd = process.cwd()) {
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 1 << 26 });
  for (const file of [CHANGELOG, TEXTS]) if (!fs.existsSync(path.join(cwd, file))) throw Error(`${file} fehlt. Ist die Datei umgezogen, den Pfad in scripts/check-website-texts.js anpassen`);
  const [base, head] = [`${commit}^1`, commit].map(c => git("rev-parse", "--verify", "--end-of-options", `${c}^{commit}`).trim());
  const read = c => git("ls-tree", "--name-only", c, "--", CHANGELOG) ? git("show", `${c}:${CHANGELOG}`) : "";
  return check({ before: read(base), after: read(head), textsChanged: !!git("diff", "--name-only", base, head, "--", TEXTS), description });
}

/* Auf GitHub erscheint die Meldung auch in der Übersicht des Pull Requests. Zeilenumbrüche sind maskiert, damit Text aus dem Changelog kein eigener Befehl wird */
const annotation = message => `::error title=Texte für die Website::${message.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A")}`;

module.exports = { check, checkCommit, annotation, LINE, TEXTS, CHANGELOG };
if (require.main === module) {
  let message; try { message = checkCommit(process.argv[2] || "HEAD", process.env.PR_BODY || "", path.join(__dirname, "..")); } catch (e) { message = e.message; }
  console.log(!message ? "Texte für die Website: in Ordnung" : process.env.GITHUB_ACTIONS ? annotation(message) : message);
  process.exitCode = message ? 1 : 0;
}
