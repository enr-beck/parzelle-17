"use strict";
/* Erinnerung an die Texte für softcapgames.com: jede Regel einzeln, dann ein echter Merge in einem eigenen Repository. Braucht keinen Browser. */
const fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const { check, checkCommit, annotation, LINE, TEXTS, CHANGELOG } = require("../scripts/check-website-texts");

let errors = 0;
const ok = (name, passed) => { if (!passed) errors++; console.log((passed ? "ok      " : "FEHLER  ") + name); };

const version = (n, groups) => `## [0.1.${n}] - 2026-12-0${n + 1} 10:00 UTC - Titel\n\n${Object.entries(groups).map(([g, l]) => `### ${g}\n${l.map(e => `- ${e}\n`).join("")}`).join("\n")}\n`;
const OLD = version(1, { Added: ["Alt eins", "Alt zwei"] }) + version(0, { Added: ["Anfang"] }), NEW = version(2, { Added: ["Ein Teich"] }) + OLD;
const run = (after, options = {}) => check({ before: OLD, after, textsChanged: false, description: "", ...options }), reason = text => run(NEW, { description: `Ein Teich.\r\n\r\n${text}\r\nMehr dazu` }) === null;

function rules() {
  ok("Nichts Neues: grün", run(OLD) === null);
  ok("Nur „Changed“ und „Fixed“: grün", run(version(2, { Changed: ["Anders"], Fixed: ["Heil"] }) + OLD) === null);
  ok("Alter Eintrag besser formuliert: grün", run(OLD.replace("Alt zwei", "Alt, aber schöner")) === null);
  const message = run(NEW);
  ok("Neue Version mit „Added“: rot, mit Eintrag, Datei und Zeile", message?.includes("[0.1.2] Ein Teich") && message.includes(TEXTS) && message.split("\n").includes(LINE) && !message.includes("Alt"));
  ok("Neuer Eintrag in bestehender Version: rot, nur dieser genannt", (m => m?.includes("Ein Teich") && !m.includes("Alt eins"))(run(OLD.replace("- Alt zwei", "- Alt zwei\n- Ein Teich"))));
  ok("Neuer Eintrag und Texte geändert: grün", run(NEW, { textsChanged: true }) === null);
  ok("Unlesbare Überschrift fällt auf", (() => { try { run(NEW.replace(" UTC", "")); return false; } catch (e) { return e.message.includes(CHANGELOG); } })());
}

function reasons() {
  ok("Zeile mit Grund: grün", reason("Website texts: not affected, because Teiche kommen dort nicht vor") && reason("Website texts: not affected, because the texts name no ponds."));
  for (const [name, text] of Object.entries({
    "Zeile unverändert kopiert": LINE, "englischer Platzhalter": "Website texts: not affected, because <reason>", "kein Grund": "Website texts: not affected, because ", "nur Zeichen": "Website texts: not affected, because ...",
    "nur ein Wort": "Website texts: not affected, because egal", "Zeile ohne Grund, Text darunter": "Website texts: not affected, because\r\nEin ganz anderer Satz", "nicht als eigene Zeile": "Hinweis: Website texts: not affected, because Teiche kommen dort nicht vor",
    "unsichtbar im Kommentar": "<!--\r\nWebsite texts: not affected, because Teiche kommen dort nicht vor\r\n-->",
  })) ok(`${name}: rot`, !reason(text));
}

/* Wie auf GitHub: Merge-Commit, dessen erster Vorgänger der Ziel-Branch ist */
function merges() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "parzelle17-website-texts-")), git = (...args) => execFileSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.org", "-c", "commit.gpgsign=false", ...args], { cwd: dir, encoding: "utf8", stdio: "pipe" });
  const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true }); fs.writeFileSync(path.join(dir, file), text); }, commit = files => { for (const [f, t] of Object.entries(files)) write(f, t); git("add", "-A"); git("commit", "-qm", "x"); };
  const merge = (name, files) => { git("checkout", "-q", "-b", name, "start"); commit(files); git("checkout", "-q", "-B", "merged", "main"); git("merge", "-q", "--no-ff", "-m", "x", name); return checkCommit("HEAD", "", dir); };
  try {
    git("init", "-q", "-b", "main"); commit({ [CHANGELOG]: OLD, [TEXTS]: "alt" }); git("tag", "start"); commit({ "other.txt": "Der Ziel-Branch ist weiter" });
    ok("Merge mit neuem Eintrag: rot", merge("pond", { [CHANGELOG]: NEW })?.includes("Ein Teich"));
    ok("Merge mit neuem Eintrag und neuen Texten: grün", merge("pond-texts", { [CHANGELOG]: NEW, [TEXTS]: "neu" }) === null);
    ok("Merge ohne Eintrag: grün", merge("docs", { "README.md": "x" }) === null);
    git("checkout", "-q", "main"); commit({ [TEXTS]: "neu im Ziel-Branch" });
    ok("Texte nur im Ziel-Branch geändert: rot", merge("pond-late", { [CHANGELOG]: NEW })?.includes("Ein Teich"));
    git("rm", "-q", TEXTS); ok("Fehlende Datei fällt auf", (() => { try { checkCommit("HEAD", "", dir); return false; } catch (e) { return e.message.includes(TEXTS); } })());
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

rules(); reasons(); merges();
ok("Meldung auf GitHub bleibt eine Zeile", annotation("100 %\r\n::warning::x") === "::error title=Texte für die Website::100 %25%0D%0A::warning::x");
console.log(errors ? `\n${errors} Fehler` : "\nAlles bestanden"); process.exitCode = errors ? 1 : 0;
