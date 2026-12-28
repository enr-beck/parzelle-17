/* Der Bescheid als Bild zum Teilen: Urkunde mit Stempel, Heckenhöhe und einem Zitat von Frau Kowalke */
import { UI } from "./language.js";
import { Draw } from "./graphics.js";

const ADDRESS = "https://enr-beck.github.io/parzelle-17/"; // fest, damit ein Bild aus der lokalen Fassung auch zum Spiel führt
const W = 1080, H = 1350, LEFT = 110, RIGHT = W - 110;
const INK = "#38220f", RUST = "#7d2f1d", FAINT = "#6d4e2c", TONES = { good: "#3d6a1e", bad: "#b02c1a" };
const STAMPS = { tolerated: "#a8660b", standoff: "#a8660b", warning: "#b02c1a" }; // wie .stamp in style.css, sonst grün
const sans = (size, weight = 400) => `${weight} ${size}px 'Alegreya Sans',sans-serif`, gothic = size => `700 ${size}px 'Grenze Gotisch',serif`;

function write(c, text, x, y, font, color, align = "left") { c.font = font; c.fillStyle = color; c.textAlign = align; c.fillText(text, x, y); }
function wrap(c, text, width, font) {
  c.font = font; const lines = [""];
  for (const word of text.split(" ")) { const last = lines[lines.length - 1], longer = last ? `${last} ${word}` : word; if (last && c.measureText(longer).width > width) lines.push(word); else lines[lines.length - 1] = longer; }
  return lines;
}
function drawStamp(c, text, right, y, color) {
  c.save(); c.font = gothic(56); const w = c.measureText(text).width + 56, h = 92; c.translate(right - w / 2, y); c.rotate(-.12);
  c.globalAlpha = .88; c.strokeStyle = color; c.lineWidth = 5; [0, 10].forEach(d => { c.beginPath(); c.roundRect(-w / 2 + d, -h / 2 + d, w - 2 * d, h - 2 * d, 14 - d / 2); c.stroke(); });
  write(c, text, 0, 2, c.font, color, "center"); c.restore();
}

/* rows: [{ name, value, tone }], style: Farbe des Stempels, mood: Gesicht wie bei Draw.portrait */
export function drawCertificate({ title, place, stamp, style, mood, quote, rows }) {
  const canvas = document.createElement("canvas"); canvas.width = W; canvas.height = H;
  const c = canvas.getContext("2d"); c.textBaseline = "middle";
  c.fillStyle = "#5b3420"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff6dd"; c.beginPath(); c.roundRect(36, 36, W - 72, H - 72, 10); c.fill();
  c.strokeStyle = "#b88428"; [[58, 5], [70, 2]].forEach(([d, w]) => { c.lineWidth = w; c.strokeRect(d, d, W - 2 * d, H - 2 * d); });

  write(c, UI.page.colony, W / 2, 122, sans(38, 700), TONES.good, "center"); write(c, UI.certificate.board, W / 2, 166, sans(32), FAINT, "center");
  const lines = wrap(c, title, RIGHT - LEFT, gothic(92)); lines.forEach((l, i) => write(c, l, W / 2, 250 + i * 88, gothic(92), RUST, "center"));
  let y = 250 + lines.length * 88 - 12; write(c, place, W / 2, y, sans(34), INK, "center");

  y += 46; const bottom = 880, step = Math.min(84, (bottom - y) / rows.length); // Zeilen teilen sich den Platz bis zum Zitat
  rows.forEach(({ name, value, tone }, i) => {
    const middle = y + (i + .5) * step; c.fillStyle = "#e3cc9a"; c.fillRect(LEFT, y + i * step - 1, RIGHT - LEFT, 2);
    write(c, name, LEFT, middle, sans(36), INK); write(c, value, RIGHT, middle, sans(36, 700), TONES[tone] || INK, "right");
  });

  c.save(); c.translate(LEFT, 920); c.beginPath(); c.roundRect(0, 0, 230, 299, 10); c.clip(); c.scale(1.15, 1.15); Draw.portrait(c, mood); c.restore();
  const said = wrap(c, UI.quote(quote), RIGHT - 380, sans(40)); said.forEach((l, i) => write(c, l, 380, 944 + i * 48, sans(40), INK));
  write(c, UI.certificate.signature, 380, 1158, gothic(44), "#2f4a7d"); write(c, UI.certificate.office, 380, 1200, sans(30), FAINT);
  drawStamp(c, stamp, RIGHT, 1160, STAMPS[style] || TONES.good);
  write(c, ADDRESS.replace(/^https:\/\/|\/$/g, ""), W / 2, 1254, sans(32, 700), RUST, "center");
  return canvas;
}

export const toFile = (dataUrl, name) => new File([Uint8Array.from(atob(dataUrl.split(",")[1]), x => x.charCodeAt(0))], name, { type: "image/png" });
export const canShare = file => !!navigator.canShare?.({ files: [file] });
export function download(file) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
export function share(file, message) { // Abbrechen ist in Ordnung. Lehnt das Gerät ab, wird das Bild stattdessen gespeichert
  navigator.share({ files: [file], text: `${message} ${ADDRESS}` }).catch(e => { if (e.name !== "AbortError") download(file); });
}
