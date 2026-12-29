/* Spielstand auf ein anderes Gerät mitnehmen: als Datei verpacken, aushändigen, wieder auspacken.
   Einen Server gibt es nicht. Ob der Inhalt zum Spiel passt, prüft game.js mit denselben Regeln wie beim Laden. */
const GAME = "parzelle17", FORMAT = 1, MAX_BYTES = 5e6; // so viel fasst der localStorage höchstens

/* content: { mode, week, season, records }, fehlende Teile sind null. Es wandert der ganze Stand mit, neue Felder brauchen hier nichts */
export const pack = content => JSON.stringify({ game: GAME, format: FORMAT, saved: new Date().toISOString(), ...content });

/* Liefert den Inhalt oder null, wenn es keine Datei aus diesem Spiel ist */
export async function unpack(file) {
  if (file.size > MAX_BYTES) return null;
  try {
    const d = JSON.parse(await file.text()); if (d?.game !== GAME) return null;
    // Teile des Standes landen als HTML in Dialogen. Echte Stände enthalten keine dieser Zeichen, eine präparierte Datei schon
    return /[<>\\]/.test(JSON.stringify(d)) ? null : d;
  } catch (e) { return null; }
}

/* Auf dem Handy über „Teilen“, sonst als Download. Endung .txt, weil Chrome .json nicht teilt.
   Liefert "shared", "downloaded" oder null, wenn das Teilen abgebrochen wurde */
export async function handOver(text, share) {
  const now = new Date(), date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  const file = new File([text], `${GAME}-${date}.txt`, { type: "text/plain" });
  if (share && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return "shared"; } catch (e) { if (e.name === "AbortError") return null; } // sonst herunterladen
  }
  download(file); return "downloaded";
}

export function download(file) {
  const a = document.createElement("a"), url = URL.createObjectURL(file);
  a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
