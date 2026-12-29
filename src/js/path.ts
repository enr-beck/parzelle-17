/* Der Hauptweg (ab dem zweiten Pachtjahr): Karte und Zeichnungen der Nachbarn. Wer dort wohnt, steht in balance.ts unter PATH.NEIGHBORS.
   Die Gärten reihen sich von links nach rechts, ein weiterer verlängert den Weg nur: Er braucht hier einen Eintrag in NEIGHBORS mit
   garden (Garten, 280 × 330, Ursprung oben in der Mitte), figure (Figur am Zaun, Fußpunkt) und portrait (Bild für Dialoge, 200 × 260). */
import { MAP, Draw, type Ctx, type Point } from "./graphics.ts";
import type { NeighborId } from "./types.ts";

const { circle, roundRect, line, polygon, leaf, blades, daisy, rnd } = Draw;
const GARDEN = 280, LEFT = 120, FENCE_Y = 338;
export const PATH = {
  FENCE_Y, GATE: { x: 64, y: 392 }, TOP: 374, BOTTOM: 512, BENCH: { x: LEFT + GARDEN, y: 398 },
  width: (ids: readonly NeighborId[]) => LEFT + ids.length * GARDEN,
  center: (i: number) => LEFT + (i + .5) * GARDEN,
};

/* --- Gärten --- */
function jungle(c: Ctx) { // Parzelle 9: angefangen
  for (let i = 0; i < 40; i++) circle(c, -134 + rnd(i + 3) * 268, 96 + rnd(i + 43) * 226, 24, ["#5f8f3a", "#4f7f30", "#6f9f46"][i % 3]!, 18);
  c.save(); c.translate(62, 74); c.rotate(-.05); roundRect(c, -38, 0, 80, 72, 2, "#8a6a4a"); [0, 1, 2, 3, 4].forEach(k => { c.fillStyle = "#74573b"; c.fillRect(-38, 12 + k * 13, 80, 2); }); roundRect(c, -8, 26, 24, 46, 2, "#5b3a22"); polygon(c, "#6f4a3a", [[-48, 4], [-24, -28], [30, -28], [52, 4]]); c.restore();
  c.save(); c.translate(-18, 180); c.rotate(.14); [-9, 9].forEach(a => line(c, [[a, 0], [a, -112]], "#c89a58", 4)); for (let k = 0; k < 7; k++) line(c, [[-9, -10 - k * 15], [9, -10 - k * 15]], "#d9b27a", 3); c.restore(); // Leiter mit Wicke
  for (let k = 0; k < 12; k++) { leaf(c, -16 + Math.sin(k * 1.8) * 9, 178 - k * 5, 12, 8, k, k % 2 ? "#6aa83d" : "#4f8a30"); if (k % 3 === 2) daisy(c, -14 + Math.sin(k) * 12, 172 - k * 5, 3.4, "#b98ad0"); }
  roundRect(c, 24, 196, 88, 30, 9, "#8c4f5c"); roundRect(c, 20, 210, 96, 26, 8, "#a9606e"); [38, 66, 94].forEach(a => blades(c, a, 212, 26, ["#6aa83d", "#84c24d"])); // Sofa mit Schnittlauch
  line(c, [[-96, 260], [-96, 128]], "#b27a42", 4); // die eine gerade Bohnenstange
  for (let i = 0; i < 90; i++) { const x = -132 + rnd(i + 210) * 264, y = 150 + rnd(i + 310) * 172; leaf(c, x, y, 18 + rnd(i) * 20, 9, (rnd(i + 90) - .5) * 2.4, ["#3f7327", "#5c9a34", "#79b843", "#4f8a30"][i % 4]!); }
  for (let i = 0; i < 26; i++) daisy(c, -128 + rnd(i + 510) * 256, 160 + rnd(i + 540) * 150, 3 + rnd(i) * 3, ["#e65f7e", "#f0923a", "#fffdf2", "#b98ad0", "#f6c445"][i % 5]!);
}
function party(c: Ctx) { // Parzelle 4: Gemüseschau mit Begleitprogramm
  c.fillStyle = "#9dbd54"; c.fillRect(-138, 92, 276, 240); for (let i = 0; i < 70; i++) blades(c, -132 + rnd(i + 20) * 264, 110 + rnd(i + 120) * 210, 7, ["#7da03e", "#a9c863"]);
  roundRect(c, -120, 58, 96, 86, 2, "#e9b949"); for (let k = 0; k < 6; k++) { c.fillStyle = "#d39f33"; c.fillRect(-120, 70 + k * 13, 96, 2); } roundRect(c, -84, 90, 26, 54, 2, "#c8402c"); polygon(c, "#a83a52", [[-130, 62], [-108, 28], [-36, 28], [-14, 62]]); roundRect(c, -52, 88, 20, 20, 2, "#fff1cf"); roundRect(c, -49, 91, 14, 14, 1, "#a9d3d6");
  ([[-134, 34], [0, 50], [134, 34]] as const).forEach(([x, y]) => line(c, [[x, 190], [x, y]], "#8a5a2e", 4));
  ([[-134, 40, 0, 56], [0, 56, 134, 40]] as const).forEach(([a, b, d, e], j) => { const at = (q: number): Point => [a + (d - a) * q, b + (e - b) * q + Math.sin(q * Math.PI) * 26]; line(c, Array.from({ length: 13 }, (_, k) => at(k / 12)), "#7a4b26", 1.6);
    for (let k = 0; k < 7; k++) { const [x, y] = at((k + .5) / 7); polygon(c, ["#c8402c", "#f6c445", "#4b8f8c", "#e65f7e"][(k + j) % 4]!, [[x - 8, y], [x + 8, y], [x, y + 17]]); } });
  roundRect(c, 4, 184, 118, 14, 3, "#fffdf4"); polygon(c, "#e8dcc0", [[4, 198], [122, 198], [118, 218], [8, 218]]); [14, 108].forEach(a => { c.fillStyle = "#8a5a2e"; c.fillRect(a, 216, 5, 26); });
  circle(c, 36, 183, 17, "#c9d4d6", 5); circle(c, 36, 177, 13, "#b06a3a", 7); circle(c, 36, 172, 13, "#f7dfe6", 5); circle(c, 36, 168, 3, "#d8325c"); circle(c, 88, 179, 14, "#4f8a35", 4.4, -.1); circle(c, 84, 177, 8, "#8fc065", 1.4, -.1); // Kuchen und die eine Gurke
  ([[-96, "#c8402c"], [-54, "#4b8f8c"], [-14, "#f6c445"]] as const).forEach(([x, f]) => { [-10, 8].forEach(a => { c.fillStyle = "#6b4a3a"; c.fillRect(x + a, 238, 4, 22); }); roundRect(c, x - 13, 204, 28, 22, 3, f); roundRect(c, x - 15, 230, 32, 9, 3, f); });
}
function graphPaper(c: Ctx) { // Parzelle 12: auf Millimeterpapier
  for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#a9cf6a" : "#97c05a"; c.fillRect(-138 + i * 23, 92, 23, 240); }
  for (let k = 0; k < 9; k++) line(c, [[-138, 104 + k * 26], [138, 104 + k * 26]], "#ffffff2a", 1);
  c.fillStyle = "#ddd5c1"; c.fillRect(-17, 146, 34, 186); for (let k = 0; k < 8; k++) { c.fillStyle = "#b7ae98"; c.fillRect(-17, 146 + k * 23, 34, 2); } c.fillRect(-1, 146, 2, 186);
  roundRect(c, -50, 52, 100, 94, 1, "#dfe3e0"); for (let k = 0; k < 7; k++) { c.fillStyle = "#c3cac7"; c.fillRect(-50, 64 + k * 12, 100, 1.6); } polygon(c, "#5a676c", [[-58, 54], [0, 16], [58, 54]]); roundRect(c, -13, 92, 26, 54, 1, "#37453c"); [-41, 23].forEach(a => { roundRect(c, a, 82, 20, 24, 1, "#fffdf4"); roundRect(c, a + 3, 85, 14, 18, 1, "#a9d3d6"); }); roundRect(c, -11, 66, 22, 14, 1, "#fffdf4"); c.fillStyle = "#37453c"; c.font = "700 12px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("12", 0, 74);
  [-1, 1].forEach(s => { [170, 226, 282].forEach(y => { circle(c, s * 44 + 3, y + 17, 17, "#0002", 5); circle(c, s * 44, y, 17, "#3f7a35"); circle(c, s * 44 - 4, y - 5, 9, "#5f9d4c"); }); [198, 254].forEach(y => { roundRect(c, s * 98 - 23, y - 12, 46, 26, 2, "#94603b"); [-14, 0, 14].forEach(a => { line(c, [[s * 98 + a, y + 4], [s * 98 + a, y - 14]], "#4d7a2f", 2.4); circle(c, s * 98 + a, y - 17, 5.4, "#fffdf2"); circle(c, s * 98 + a, y - 17, 2.2, "#f6c445"); }); }); });
}

/* --- Figuren am Zaun: Fußpunkt (0,0), sichtbar ist alles über der Latte --- */
const eyes = (c: Ctx, t: number, y = -45) => [-4.5, 4.5].forEach(q => circle(c, q, y, 1.7, "#38220f", t % 3.9 < .13 ? .3 : 1.8));
function nineFigure(c: Ctx, t: number) {
  for (let k = 0; k < 11; k++) circle(c, Math.cos(k * .62 + 2.9) * 14, -48 + Math.sin(k * .62 + 2.9) * 13, 6.5, k % 2 ? "#c8692c" : "#a9521f"); roundRect(c, -14, -36, 28, 38, 8, "#5f8f5a"); roundRect(c, -14, -36, 9, 38, 7, "#7aa974"); polygon(c, "#f4e2b0", [[-5, -36], [5, -36], [0, -26]]);
  circle(c, 0, -45, 11, "#eec3a2"); eyes(c, t); circle(c, 0, -57, 11, "#c8692c", 5); leaf(c, 7, -56, 15, 8, .7, "#6aa83d"); leaf(c, -8, -57, 12, 7, -.6, "#84c24d"); line(c, [[-3, -39], [2, -38]], "#a34a38", 1.6);
}
function fourFigure(c: Ctx, t: number) {
  const j = Math.sin(t * 5) * 1.2; c.save(); c.translate(0, j); ([[-10, -52], [-5, -58], [2, -59], [9, -55], [12, -48], [-13, -46]] as const).forEach(([a, b]) => circle(c, a, b, 7, "#8c5a3a")); roundRect(c, -18, -36, 36, 38, 11, "#c8402c"); for (let k = 0; k < 9; k++) circle(c, -11 + k % 3 * 11, -28 + (k / 3 | 0) * 11, 2.3, "#fff1cf");
  circle(c, 0, -45, 12, "#dba07c"); [-5, 5].forEach(q => { c.strokeStyle = "#38220f"; c.lineWidth = 1.8; c.beginPath(); c.arc(q, -45, 2.8, 3.4, 6); c.stroke(); }); circle(c, 0, -39, 4.6, "#7d2f1d", 3.4); circle(c, 0, -40.6, 3.6, "#fffdf4", 1.1); circle(c, -8, -41, 2.6, "#e2705a77"); circle(c, 8, -41, 2.6, "#e2705a77"); c.restore();
}
function twelveFigure(c: Ctx, t: number) {
  roundRect(c, -13, -58, 26, 22, 7, "#4a4f55"); polygon(c, "#6d7a86", [[-12, -36], [12, -36], [13, 2], [-13, 2]]); polygon(c, "#83919d", [[-12, -36], [-4, -36], [-4, 2], [-13, 2]]); polygon(c, "#fffdf4", [[-5, -36], [5, -36], [0, -24]]); line(c, [[0, -34], [0, -22]], "#37453c", 2.4);
  circle(c, 0, -45, 10, "#f0cdb2"); roundRect(c, -11, -57, 22, 8, 2, "#4a4f55"); eyes(c, t); [-4.5, 4.5].forEach(q => { c.strokeStyle = "#37453c"; c.lineWidth = 1.3; c.strokeRect(q - 3.6, -48.6, 7.2, 7.2); }); line(c, [[-3, -38.5], [3, -38.5]], "#a34a38", 1.5); roundRect(c, 8, -24, 11, 15, 1, "#fffdf4"); [-20, -16.5, -13].forEach(y => line(c, [[10, y], [17, y]], "#8e9aa0", 1));
}

/* --- Porträts, 200 × 260 --- */
interface Face {
  sky: readonly [top: string, bottom: string]; skin: string; shade: string; glasses?: boolean; laughing?: boolean;
  back: () => void; body: () => void; hair: (behind: boolean) => void; mouth: () => void;
}
function face(c: Ctx, { sky, skin, shade, back, body, hair, mouth, glasses, laughing }: Face) {
  const g = c.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]); c.fillStyle = g; c.fillRect(0, 0, 200, 260); back(); body(); roundRect(c, 87, 154, 26, 34, 9, shade); hair(true); circle(c, 100, 116, 43, skin, 49); circle(c, 57, 122, 5, skin, 9); circle(c, 143, 122, 5, shade, 9);
  [82, 118].forEach(x => { if (laughing) { c.strokeStyle = "#38220f"; c.lineWidth = 3.4; c.beginPath(); c.arc(x, 119, 7.5, 3.4, 6); c.stroke(); } else { circle(c, x, 115, 8.5, "#fffdf6", 8); circle(c, x + 1, 116, 4.4, "#38220f"); } });
  if (glasses) { c.strokeStyle = "#37453c"; c.lineWidth = 3.4; [82, 118].forEach(x => c.strokeRect(x - 14, 103, 28, 24)); line(c, [[96, 113], [104, 113]], "#37453c", 3); }
  line(c, [[100, 121], [105, 134], [98, 136]], shade, 3); mouth(); hair(false);
}
const PORTRAITS: Record<NeighborId, (c: Ctx) => void> = {
  nine: c => face(c, { sky: ["#dcebb0", "#9cc06a"], skin: "#eec3a2", shade: "#dca887",
    back: () => { for (let i = 0; i < 46; i++) leaf(c, rnd(i + 5) * 200, 30 + rnd(i + 55) * 230, 44, 20, rnd(i + 9) * 6, ["#4f8a30", "#6aa83d", "#3f7327", "#84c24d"][i % 4]!); },
    body: () => { polygon(c, "#5f8f5a", [[22, 260], [38, 200], [78, 180], [122, 180], [164, 200], [180, 260]]); polygon(c, "#7aa974", [[22, 260], [38, 200], [78, 180], [84, 182], [58, 260]]); polygon(c, "#f4e2b0", [[80, 180], [120, 180], [100, 216]]); [226, 244].forEach((y, i) => circle(c, 100 + i * 5, y, 4, "#c58c4b")); },
    hair: behind => { if (behind) { for (let k = 0; k < 20; k++) { const a = 2.5 + k * .215; circle(c, 100 + Math.cos(a) * 56, 106 + Math.sin(a) * 56, 19, k % 2 ? "#c8692c" : "#a9521f"); } return; }
      ([[62, 80], [80, 68], [100, 64], [120, 68], [138, 80]] as const).forEach(([x, y], k) => circle(c, x, y, 17, k % 2 ? "#d97a3a" : "#c8692c", 13)); leaf(c, 136, 74, 44, 22, .8, "#6aa83d"); leaf(c, 62, 70, 34, 18, -.7, "#84c24d"); daisy(c, 122, 58, 7, "#fffdf2"); line(c, [[70, 97], [90, 95]], "#8a4a22", 4.4); line(c, [[111, 92], [130, 97]], "#8a4a22", 4.4); ([[70, 131], [76, 136], [126, 135], [131, 130]] as const).forEach(([x, y]) => circle(c, x, y, 1.6, "#c98a63")); },
    mouth: () => line(c, [[86, 146], [96, 151], [112, 147]], "#a34a38", 3.6) }),
  four: c => face(c, { sky: ["#fbe0a0", "#f3a86a"], skin: "#dba07c", shade: "#c78762", laughing: true,
    back: () => { line(c, [[0, 26], [50, 44], [100, 48], [150, 44], [200, 26]], "#7a4b26", 2); ([[18, 33], [54, 45], [100, 48], [146, 45], [182, 33]] as const).forEach(([x, y], i) => polygon(c, ["#c8402c", "#4b8f8c", "#f6c445", "#e65f7e", "#4b8f8c"][i]!, [[x - 14, y], [x + 14, y], [x, y + 30]])); },
    body: () => { polygon(c, "#c8402c", [[12, 260], [30, 200], [76, 180], [124, 180], [170, 200], [188, 260]]); for (let k = 0; k < 16; k++) circle(c, 32 + k * 41 % 142, 204 + (k * 23) % 54, 5, "#fff1cf"); roundRect(c, 76, 176, 48, 12, 6, "#fff1cf"); },
    hair: behind => { if (behind) { for (let k = 0; k < 15; k++) { const a = 2.7 + k * .27; circle(c, 100 + Math.cos(a) * 50, 104 + Math.sin(a) * 52, 19, k % 2 ? "#8c5a3a" : "#7a4b2e"); } return; }
      ([[64, 82], [80, 70], [98, 65], [117, 69], [134, 80]] as const).forEach(([x, y], k) => circle(c, x, y, 15, k % 2 ? "#a06c48" : "#8c5a3a")); line(c, [[70, 98], [82, 92], [92, 96]], "#6a3f26", 4.4); line(c, [[108, 96], [118, 92], [130, 98]], "#6a3f26", 4.4); circle(c, 70, 136, 9, "#e2705a77", 6); circle(c, 130, 136, 9, "#e2705a77", 6); },
    mouth: () => { c.fillStyle = "#7d2f1d"; c.beginPath(); c.moveTo(80, 141); c.quadraticCurveTo(100, 176, 120, 141); c.closePath(); c.fill(); polygon(c, "#fffdf4", [[83, 142], [117, 142], [114, 148], [86, 148]]); } }),
  twelve: c => face(c, { sky: ["#e6eef0", "#bcd3c4"], skin: "#f0cdb2", shade: "#dbb092", glasses: true,
    back: () => { for (let k = 0; k <= 20; k++) { line(c, [[k * 10, 0], [k * 10, 260]], k % 5 ? "#ffffff66" : "#8fb0b466", 1); } for (let k = 0; k <= 26; k++) line(c, [[0, k * 10], [200, k * 10]], k % 5 ? "#ffffff66" : "#8fb0b466", 1); },
    body: () => { polygon(c, "#6d7a86", [[34, 260], [44, 198], [80, 180], [120, 180], [156, 198], [166, 260]]); polygon(c, "#83919d", [[34, 260], [44, 198], [80, 180], [86, 182], [66, 260]]); polygon(c, "#fffdf4", [[80, 180], [120, 180], [100, 226]]); polygon(c, "#37453c", [[95, 188], [105, 188], [107, 236], [100, 246], [93, 236]]); },
    hair: behind => { if (behind) return roundRect(c, 48, 62, 104, 94, 24, "#4a4f55"); c.fillStyle = "#4a4f55"; c.beginPath(); c.moveTo(56, 100); c.lineTo(56, 84); c.quadraticCurveTo(62, 58, 100, 58); c.quadraticCurveTo(138, 58, 144, 84); c.lineTo(144, 100); c.lineTo(134, 88); c.lineTo(66, 88); c.closePath(); c.fill(); line(c, [[70, 68], [130, 68]], "#6a7077", 3); [82, 118].forEach(x => line(c, [[x - 10, 97], [x + 10, 97]], "#4a4f55", 4)); },
    mouth: () => line(c, [[89, 149], [111, 149]], "#a34a38", 3.6) }),
};
const NEIGHBORS: Record<NeighborId, { garden: (c: Ctx) => void; figure: (c: Ctx, t: number) => void; sign: string }> = { nine: { garden: jungle, figure: nineFigure, sign: "9" }, four: { garden: party, figure: fourFigure, sign: "4" }, twelve: { garden: graphPaper, figure: twelveFigure, sign: "12" } };

const sign = (c: Ctx, x: number, y: number, text: string) => { roundRect(c, x - 17, y - 9, 34, 22, 3, "#0003"); roundRect(c, x - 17, y - 11, 34, 22, 3, "#2e4b2c"); c.strokeStyle = "#f6c445"; c.lineWidth = 1.5; c.strokeRect(x - 14.5, y - 8.5, 29, 17); c.fillStyle = "#ffe9b8"; c.font = "700 16px 'Grenze Gotisch',serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, x, y + 1); };

export const DrawPath = {
  /* Alles, was sich nicht bewegt. Der Himmel (oberste 60) bleibt durchsichtig */
  ground(c: Ctx, ids: readonly NeighborId[]) {
    const w = PATH.width(ids), h = MAP.H;
    for (let i = 0; i * 34 < w + 34; i++) circle(c, i * 34, 74 + rnd(i + 31) * 10, 30, i % 2 ? "#8fb077" : "#9bbd84", 34);
    c.fillStyle = "#93b34c"; c.fillRect(0, 92, w, h - 92);
    c.fillStyle = "#3f6a2b"; c.fillRect(0, 100, LEFT, FENCE_Y - 100); for (let i = 0; i < 260; i++) leaf(c, rnd(i + 5) * LEFT, 104 + rnd(i + 25) * 236, 15, 9, rnd(i) * 6, ["#5c8e3a", "#4d7d32", "#6b9f43"][i % 3]!); for (let i = 0; i < 9; i++) circle(c, i * 14, 100, 11, i % 2 ? "#7bb04c" : "#6b9f43", 9); // eigene Hecke, von außen
    ids.forEach((id, i) => { c.save(); c.translate(PATH.center(i), 0); c.beginPath(); c.rect(-GARDEN / 2, 0, GARDEN, FENCE_Y); c.clip(); NEIGHBORS[id].garden(c); c.restore(); });
    for (let k = 0; k <= ids.length; k++) { const x = LEFT + k * GARDEN; for (let i = 0; i < 40; i++) leaf(c, x - 7 + rnd(i + k * 50) * 14, 92 + i * 6.4, 13, 9, rnd(i + k) * 6, ["#3f6a2b", "#4d7d32", "#5c8e3a"][i % 3]!); } // Hecken zwischen den Parzellen
    c.fillStyle = "#7f9f45"; c.fillRect(0, FENCE_Y, w, 22); c.fillStyle = "#c9ad78"; c.fillRect(0, 358, w, h - 372); c.fillStyle = "#d8bf8c"; c.fillRect(0, 368, w, h - 396);
    for (let i = 0; i < w / 5; i++) { const x = rnd(i + 600) * w, y = 364 + rnd(i + 900) * 156; circle(c, x, y, 1.3 + rnd(i) * 2, ["#b8996a", "#ead7ad", "#a98a5c"][i % 3]!, 1.2); }
    line(c, [[0, 484], [w, 484]], "#c4a87566", 12); line(c, [[0, 430], [w, 430]], "#c4a87566", 12); // Schubkarrenspuren
    c.fillStyle = "#93b34c"; c.fillRect(0, 524, w, h - 524); for (let i = 0; i < w / 30; i++) circle(c, rnd(i + 70) * w, 545 + rnd(i + 90) * 40, 40, i % 2 ? "#9dbd54" : "#8bac47", 13);
    for (let i = 0; i < w / 6; i++) blades(c, rnd(i + 1300) * w, 538 + rnd(i + 1500) * 40, 9, ["#7da03e", "#a9c863"]); for (let i = 0; i < w / 14; i++) daisy(c, rnd(i + 1700) * w, 536 + rnd(i + 1900) * 34, 2.4 + rnd(i) * 1.6, ["#fffdf2", "#f6c445", "#f3b6cf", "#e65f7e"][i % 4]!);
    for (let i = 0; i < w / 13 + 1; i++) circle(c, i * 13, h - 6, 14, i % 2 ? "#4d7d32" : "#5c8e3a", 17); for (let i = 0; i < w / 5; i++) leaf(c, rnd(i + 2100) * w, h - rnd(i + 2300) * 20, 12, 7, rnd(i) * 6, ["#6b9f43", "#7bb04c", "#4d7d32"][i % 3]!);
    for (let x = LEFT + GARDEN * .5; x < w; x += GARDEN) { circle(c, x + 5, 548, 16, "#0002", 5); line(c, [[x, 548], [x, 474]], "#4a5a50", 5); line(c, [[x - 1.4, 546], [x - 1.4, 476]], "#7e8f83", 1.4); polygon(c, "#ffe9a0", [[x - 7, 474], [x + 7, 474], [x + 9, 456], [x - 9, 456]]); polygon(c, "#37453c", [[x - 13, 457], [x + 13, 457], [x + 4, 446], [x - 4, 446]]); } // Laternen
    for (let i = 0; i < w / 9; i++) { blades(c, i * 9 + 4, 530, 10, ["#7da03e", "#93b64d"]); blades(c, i * 9 + 2, 363, 9, ["#7da03e", "#93b64d"]); }
  },
  /* Nachbarn, Zaun, eigenes Tor und die gespendete Bank. present = wer schon zu sprechen ist */
  neighbors(c: Ctx, ids: readonly NeighborId[], present: readonly NeighborId[], bench: boolean, t: number) {
    ids.forEach((id, i) => { if (!present.includes(id)) return; c.save(); c.translate(PATH.center(i), FENCE_Y + 6); c.scale(1.25, 1.25); NEIGHBORS[id].figure(c, t); c.restore(); });
    const w = PATH.width(ids); c.fillStyle = "#c58c4b"; c.fillRect(110, FENCE_Y - 18, w, 5); c.fillRect(110, FENCE_Y + 4, w, 5);
    for (let x = 116, i = 0; x < w; x += 18, i++) { c.save(); c.translate(x, FENCE_Y); if (rnd(i + 40) > .9 && x < LEFT + GARDEN) c.rotate(.14); polygon(c, "#b57a3c", [[-6, 14], [-6, -22], [1, -29], [8, -22], [8, 14]]); polygon(c, "#eabf80", [[-7, 14], [-7, -22], [0, -29], [6, -22], [6, 14]]); c.restore(); }
    ids.forEach((id, i) => sign(c, PATH.center(i) + 92, FENCE_Y - 8, NEIGHBORS[id].sign));
    DrawPath.gate(c, PATH.GATE.x, FENCE_Y + 14, true); sign(c, PATH.GATE.x, FENCE_Y - 44, "17");
    if (bench) { c.save(); c.translate(PATH.BENCH.x, PATH.BENCH.y - 8); c.scale(1.25, 1.25); Draw.decor(c, "bench", 0, 0); c.restore(); }
  },
  /* Gartentor, Mitte unten (x,y). Offen steht es nur vom Weg aus */
  gate(c: Ctx, x: number, y: number, open?: boolean) {
    circle(c, x + 4, y + 1, 40, "#0002", 6);
    if (open) { polygon(c, "#6f9438", [[x - 27, y], [x - 27, y - 46], [x + 27, y - 46], [x + 27, y]]); polygon(c, "#b57a3c", [[x + 27, y - 3], [x + 27, y - 40], [x + 15, y - 34], [x + 15, y + 5]]); }
    else { [-20, -10, 0, 10, 20].forEach(a => { polygon(c, "#b57a3c", [[x + a - 3, y], [x + a - 3, y - 27], [x + a + 1, y - 33], [x + a + 5, y - 27], [x + a + 5, y]]); polygon(c, "#eabf80", [[x + a - 4, y], [x + a - 4, y - 27], [x + a, y - 33], [x + a + 3, y - 27], [x + a + 3, y]]); }); [-24, -9].forEach(b => { c.fillStyle = "#c58c4b"; c.fillRect(x - 26, y + b, 52, 5); }); circle(c, x + 21, y - 15, 2.6, "#5f6d72"); }
    [-31, 31].forEach(a => { roundRect(c, x + a - 5, y - 46, 10, 48, 2, "#7a4b26"); roundRect(c, x + a - 5, y - 46, 4, 48, 2, "#a06d3b"); circle(c, x + a, y - 47, 6, "#c58c4b", 4); });
  },
  portrait(c: Ctx, id: NeighborId) { PORTRAITS[id](c); },
  has: (id: string): id is NeighborId => !!PORTRAITS[id as NeighborId],
  backdrop: { nine: "#dcebb0", four: "#fbe0a0", twelve: "#e6eef0" }, // Farbe über dem Porträt, wenn der Dialog höher ist als das Bild
};
