/* Spielstand auf ein anderes Gerät mitnehmen: als Datei verpacken, aushändigen, wieder auspacken.
   Einen Server gibt es nicht. Ob der Inhalt zum Spiel passt, prüft game.ts mit denselben Regeln wie beim Laden. */
import type { GameState, Records } from "./types.ts";

const GAME = "parzelle17", FORMAT = 1, MAX_BYTES = 5e6; // so viel fasst der localStorage höchstens

export interface TransferContent { mode: string | null; week: GameState | null; season: GameState | null; records: Records }
/* Eine eingelesene Datei. Sicher ist nur, dass sie aus diesem Spiel stammt. Die Teile prüft receive() in game.ts */
export interface TransferFile { mode?: unknown; week?: unknown; season?: unknown; records?: unknown; saved?: unknown }
const isTransferFile = (d: unknown): d is TransferFile => (d as { game?: unknown } | null)?.game === GAME;

/* content: { mode, week, season, records }, fehlende Teile sind null. Es wandert der ganze Stand mit, neue Felder brauchen hier nichts */
export const pack = (content: TransferContent) => JSON.stringify({ game: GAME, format: FORMAT, saved: new Date().toISOString(), ...content });

/* Liefert den Inhalt oder null, wenn es keine Datei aus diesem Spiel ist */
export async function unpack(file: File): Promise<TransferFile | null> {
  return file.size > MAX_BYTES ? null : parse(await file.text());
}
function parse(text: string): TransferFile | null {
  try {
    const d: unknown = JSON.parse(text); if (!isTransferFile(d)) return null;
    // Teile des Standes landen als HTML in Dialogen. Echte Stände enthalten keine dieser Zeichen, eine präparierte Datei schon
    return /[<>\\]/.test(JSON.stringify(d)) ? null : d;
  } catch (e) { return null; }
}

/* Derselbe Inhalt, klein genug für einen Link: Umzug von der alten Adresse (move.ts) */
export async function toCode(text: string) {
  const bytes = new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
  let s = ""; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
}
export async function fromCode(code: string): Promise<TransferFile | null> {
  try {
    const bytes = Uint8Array.from(atob(code), c => c.charCodeAt(0)), reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate")).getReader();
    const decoder = new TextDecoder(); let text = "", size = 0;
    for (let r = await reader.read(); !r.done; r = await reader.read()) { if ((size += r.value.length) > MAX_BYTES) return null; text += decoder.decode(r.value, { stream: true }); }
    return parse(text);
  } catch (e) { return null; }
}

/* Auf dem Handy über „Teilen“, sonst als Download. Endung .txt, weil Chrome .json nicht teilt.
   Liefert "shared", "downloaded" oder null, wenn das Teilen abgebrochen wurde */
export async function handOver(text: string, share: boolean): Promise<"shared" | "downloaded" | null> {
  const now = new Date(), date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  const file = new File([text], `${GAME}-${date}.txt`, { type: "text/plain" });
  if (share && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return "shared"; } catch (e) { if ((e as Error).name === "AbortError") return null; } // sonst herunterladen
  }
  download(file); return "downloaded";
}

export function download(file: File) {
  const a = document.createElement("a"), url = URL.createObjectURL(file);
  a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
