/* Adresse des Spiels und der Weg dorthin von der alten (move.ts), auf dem der Spielstand mitkommt.
   Alles steht hinter dem #, das Browser an keinen Server senden.
   Wird vor language.ts eingebunden, weil auch Sprache, Ton, Gang der Uhr und Zahl der Nachträge mitkommen. */
export const ADDRESS = "https://parzelle-17.softcapgames.com/";
const PREFIX = "parzelle17.", SETTINGS = ["language", "sound", "backgroundMusic", "pace", "amendments", "seenVersion"];

/* code: verpackter Spielstand aus transfer.ts */
export function addressWith(code: string) {
  const parts = new URLSearchParams({ progress: code });
  for (const name of SETTINGS) { const value = localStorage.getItem(PREFIX + name); if (value) parts.set(name, value); }
  return `${ADDRESS}#${parts}`;
}

/* Übernimmt Einstellungen, die hier noch niemand gewählt hat, und räumt die Adresse auf. Liefert den verpackten Spielstand oder null */
function arrive() {
  const parts = new URLSearchParams(location.hash.slice(1)), code = parts.get("progress"); if (!code) return null;
  history.replaceState(null, "", location.pathname + location.search);
  try {
    for (const name of SETTINGS) { const value = parts.get(name); if (value && /^[a-z\d.]{1,20}$/i.test(value) && localStorage.getItem(PREFIX + name) === null) localStorage.setItem(PREFIX + name, value); }
  } catch (e) { /* ohne Speicher spielbar */ }
  return code;
}
export const arrived = arrive();
