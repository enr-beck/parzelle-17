/* Zeichnen: alles Vektor, Licht von links oben. Logische Kartengröße 960 × 600. */
import { UI } from "./language.ts";
import type { CropId, DecorId, Field, FindId, Mood, ToolId } from "./types.ts";

export type Ctx = CanvasRenderingContext2D;
export type Point = readonly [x: number, y: number];
type HourSteps = readonly (readonly [hour: number, rgb: readonly number[]])[]; // Farben, zwischen denen byHour() überblendet
export type PumpkinLook = { kind: "small"; size: number } | { kind?: "building" | "trolley" | "straw"; size?: undefined };
export interface Walker { x: number; y: number; walking: boolean | undefined; facing: number | undefined; swing: number }
export interface Chairwoman { x: number; y: number; resting: boolean; walking: boolean; anger: number }
export interface Particle { x: number; y: number; f: string; kind: "leaf" | "star" | "drop" | "dust" | "" | undefined; turn: number; vx: number; vy: number; l: number }

export const MAP = {
  W: 960, H: 600, TILE: 60, COLS: 8, ROWS: 6, GX: 250, GY: 156,
  FENCE_X: 800, HEDGE_Y: 108, GAP_Y: 520, LOUNGER_Y: 270,
  HUT: { x: 28, y: 96, w: 172, h: 160, tx: 114, ty: 282 },
  COMPOST: { x: 52, y: 412, w: 116, h: 84, tx: 110, ty: 522 },
  GATE: { x: 214, y: 574 },      // Gartentor zum Hauptweg, davor steht man
  // Plätze für Dekoration auf dem Rasen (nur Saison): Reihe unter dem Beet, dann links
  LAWN: [280, 340, 400, 460, 520, 580, 640, 700].map((x): Point => [x, 562]).concat([[40, 320], [40, 380], [214, 432], [214, 492], [90, 562], [150, 562]]),
};
export const Draw = (() => {
  const M = MAP;
  // fester Zufall, damit der Garten nicht flackert
  const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const circle = (c: Ctx, x: number, y: number, r: number, f: string, ry = r, rotation = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, ry, rotation, 0, 7); c.fill(); };
  const roundRect = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f: string) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const line = (c: Ctx, pts: readonly Point[], f: string, w: number) => { c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
  const polygon = (c: Ctx, f: string, pts: readonly Point[]) => { c.fillStyle = f; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
  const leaf = (c: Ctx, x: number, y: number, l: number, w: number, rotation: number, f: string) => { // eine Blatthälfte liegt im Schatten
    c.save(); c.translate(x, y); c.rotate(rotation); c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w, -l / 2, 0, -l); c.quadraticCurveTo(-w, -l / 2, 0, 0); c.fill();
    c.fillStyle = "#1c3a0c30"; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w, -l / 2, 0, -l); c.closePath(); c.fill(); c.restore();
  };
  const blades = (c: Ctx, x: number, y: number, h: number, colors: readonly string[]) => [-.55, -.18, .2, .6].forEach((a, k) => leaf(c, x + (k - 1.5) * 1.3, y, h * (1 - Math.abs(a) * .45), 2.6, a, colors[k % colors.length]!));
  const daisy = (c: Ctx, x: number, y: number, r: number, f: string) => { for (let k = 0; k < 6; k++) { const a = k * 1.047; circle(c, x + Math.cos(a) * r, y + Math.sin(a) * r * .8, r * .62, f, r * .5, a); } circle(c, x, y, r * .55, f === "#f6c445" ? "#d98316" : "#f6b62e"); };
  const mix = (a: readonly number[], b: readonly number[], q: number) => a.map((v, i) => v + (b[i]! - v) * q);
  const byHour = (steps: HourSteps, h: number) => { // Farbe zwischen zwei Uhrzeiten, steps = [[Stunde, [r, g, b]], …]
    const i = steps.findIndex(z => z[0] > h); if (i < 0) return steps[steps.length - 1]![1]; if (!i) return steps[0]![1];
    const [a, b] = [steps[i - 1]!, steps[i]!]; return mix(a[1], b[1], (h - a[0]) / (b[0] - a[0]));
  };
  const rgb = (f: readonly number[]) => `rgb(${f.map(Math.round).join()})`;

  /* Himmel über der Hecke, wechselt mit der Uhrzeit */
  const SKY_TOP: HourSteps = [[8, [168, 208, 226]], [11, [126, 190, 224]], [16, [132, 188, 216]], [18.5, [172, 156, 200]], [20, [122, 116, 190]]];
  const SKY_LOW: HourSteps = [[8, [255, 236, 200]], [11, [214, 237, 240]], [16, [246, 228, 184]], [18.5, [255, 204, 130]], [20, [255, 190, 120]]];
  function sky(c: Ctx, hour: number, t: number) {
    const g = c.createLinearGradient(0, 0, 0, 44); g.addColorStop(0, rgb(byHour(SKY_TOP, hour))); g.addColorStop(1, rgb(byHour(SKY_LOW, hour))); c.fillStyle = g; c.fillRect(0, 0, M.W, 100);
    for (let i = 0; i < 5; i++) { const x = (i * 260 + rnd(i) * 90 + t * (2.5 + i % 3)) % 1160 - 100, y = 9 + rnd(i + 20) * 14, s = .8 + rnd(i + 5) * .5; c.fillStyle = "#fffaf0cc"; c.beginPath(); ([[-26, 3, 18, 6], [0, 0, 24, 10], [24, 3, 19, 6]] as const).forEach(([a, b, r, h]) => { c.moveTo(x + (a + r) * s, y + b * s); c.ellipse(x + a * s, y + b * s, r * s, h * s, 0, 0, 7); }); c.fill(); }
  }
  function skyline(c: Ctx) { // Bäume und Lauben der übrigen Kolonie
    for (let i = 0; i < 30; i++) circle(c, i * 34, 58 + rnd(i + 31) * 12, 30, i % 2 ? "#a3bf8e" : "#97b684", 34 + rnd(i + 61) * 14);
    ([[262, "#b0705a"], [452, "#8d7a86"], [640, "#b98a56"]] as const).forEach(([x, f], i) => {
      c.fillStyle = "#e8d6b4"; c.fillRect(x + 7, 36, 58, 60); polygon(c, f, [[x, 40], [x + 14, 17], [x + 58, 17], [x + 72, 40]]); polygon(c, "#ffffff22", [[x, 40], [x + 14, 17], [x + 26, 17], [x + 18, 40]]);
      roundRect(c, x + 29, 46, 14, 12, 1, "#7f9aa0"); if (i === 1) { line(c, [[x + 36, 17], [x + 36, 1]], "#8a7a66", 2); polygon(c, "#d2604a", [[x + 37, 1], [x + 53, 5], [x + 37, 9]]); }
    });
    for (let i = 0; i < 26; i++) circle(c, 8 + i * 38, 82 + rnd(i + 131) * 10, 28, i % 2 ? "#7fa45f" : "#8aad68", 34 + rnd(i + 161) * 16);
  }

  function ground(c: Ctx) { // oberhalb der Hecke bleibt es durchsichtig, dort scheint der Himmel durch
    skyline(c);
    c.fillStyle = "#93b34c"; c.fillRect(0, 90, M.W, M.H - 90);
    for (let i = 0; i < 46; i++) circle(c, rnd(i) * 800, 116 + rnd(i + 50) * 484, 30 + rnd(i + 90) * 50, ["#9dbd54", "#8bac47", "#98b850"][i % 3]!, 14 + rnd(i + 9) * 18);
    // ausgetretener Weg unter den Trittplatten
    c.globalAlpha = .5; line(c, [[114, 276], [126, 318], [178, 350], [236, 366]], "#bcbf73", 46); line(c, [[126, 318], [106, 392]], "#bcbf73", 40); c.globalAlpha = 1;
    for (let i = 0; i < 26; i++) { const x = rnd(i + 1200) * 780, y = 130 + rnd(i + 1240) * 460; for (let k = 0; k < 7; k++) circle(c, x + rnd(i * 7 + k) * 26 - 13, y + rnd(i * 5 + k + 60) * 14 - 7, 2.6, k % 2 ? "#6f9a3f" : "#7ea848", 2.1); }
    for (let i = 0; i < 300; i++) blades(c, rnd(i + 200) * 790, 126 + rnd(i + 500) * 472, 7 + rnd(i + 40) * 7, i % 3 ? ["#7da03e", "#86aa44", "#a9c863"] : ["#6f9438", "#7a9d3c", "#93b64d"]);
    for (let i = 0; i < 70; i++) { const near = i % 3, x = near ? (rnd(i + 700) * 790) : 10 + rnd(i + 700) * 230, y = near ? 536 + rnd(i + 800) * 60 : 300 + rnd(i + 800) * 290; daisy(c, x, y, 2.2 + rnd(i + 77) * 1.3, ["#fffdf2", "#f6c445", "#fffdf2", "#f3b6cf"][i % 4]!); }
    // Trittplatten
    ([[114, 290], [140, 322], [178, 346], [218, 362], [110, 350], [104, 384], [230, 322]] as const).forEach(([x, y], i) => {
      circle(c, x + 2, y + 5, 21, "#64803199", 12); circle(c, x, y + 2, 20, "#a08c66", 11.5); circle(c, x, y, 20, i % 2 ? "#d9c7a4" : "#cfbb94", 11); circle(c, x - 4, y - 3, 11, "#e6d8ba", 4.6);
      line(c, [[x + 4, y - 7], [x + 7, y - 1], [x + 3, y + 5]], "#b39d74", 1.2); for (let k = 0; k < 4; k++) circle(c, x - 12 + rnd(i * 4 + k) * 24, y - 4 + rnd(i * 3 + k + 9) * 9, 1.1, "#ab966e"); blades(c, x - 19, y + 8, 9, ["#7da03e", "#93b64d"]); blades(c, x + 19, y + 7, 8, ["#7da03e", "#93b64d"]);
    });
    neighborLawn(c); bedFrame(c);
  }
  function neighborLawn(c: Ctx) { // penibel: gestreifter Rasen, gerade Kante, eigene Hecke auf den Zentimeter
    const w = M.W - M.FENCE_X;
    for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#a9c763" : "#9cbc56"; c.fillRect(M.FENCE_X, 30 + i * 50, w, 50); for (let k = 0; k < 34; k++) { const x = M.FENCE_X + 18 + rnd(i * 40 + k) * 138, y = 38 + i * 50 + rnd(i * 31 + k + 7) * 40; line(c, [[x, y], [x, y - 4]], i % 2 ? "#b8d473" : "#8fb04c", 1.3); } }
    c.fillStyle = "#c9c2ae"; c.fillRect(M.FENCE_X, 38, 17, M.H); for (let y = 38; y < M.H; y += 22) { c.fillStyle = "#e0dac8"; c.fillRect(M.FENCE_X, y, 16, 20); }
    c.fillStyle = "#7f9f45"; c.fillRect(M.FENCE_X, 36, w, 6); c.fillStyle = "#3f6a2b"; c.fillRect(M.FENCE_X, 15, w, 23); c.fillStyle = "#6b9f43"; c.fillRect(M.FENCE_X, 13, w, 8);
    for (let i = 0; i < 70; i++) leaf(c, M.FENCE_X + rnd(i + 60) * w, 25 + rnd(i + 170) * 12, 7, 4, rnd(i) * 6, i % 2 ? "#4d7d32" : "#5c8e3a");
    // Schild
    [886, 926].forEach(x => { c.fillStyle = "#7a4b26"; c.fillRect(x, 392, 4, 28); }); circle(c, 910, 421, 28, "#0002", 4); roundRect(c, 876, 376, 64, 24, 3, "#c9b78e"); roundRect(c, 876, 374, 64, 24, 3, "#fff6dd");
    c.fillStyle = "#4d7a2f"; c.font = "700 13px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(UI.signs.lawn, 908, 387);
  }
  function bedFrame(c: Ctx) {
    const x = M.GX - 10, y = M.GY - 10, w = M.COLS * M.TILE + 20, h = M.ROWS * M.TILE + 20;
    roundRect(c, x - 3, y + 2, w + 10, h + 8, 8, "#5f7d2f88"); roundRect(c, x, y, w, h + 3, 4, "#7a4b26"); roundRect(c, x, y, w, h, 4, "#b27a42");
    c.fillStyle = "#cf9a5c"; c.fillRect(x + 3, y + 1, w - 6, 2.5); c.fillRect(x + 1, y + 3, 2.5, h - 6); c.fillStyle = "#94603a"; c.fillRect(x + w - 3, y + 4, 2, h - 8);
    for (let i = 0; i < 40; i++) { const a = x + 14 + rnd(i + 410) * (w - 60), b = i % 2 ? y + 5.5 : y + h - 4.5; line(c, [[a, b], [a + 14 + rnd(i) * 24, b]], "#94603a99", 1); }
    ([[x, y], [x + w - 14, y], [x, y + h - 14], [x + w - 14, y + h - 14]] as const).forEach(([a, b]) => { roundRect(c, a - 2, b - 1, 18, 19, 3, "#7a4b26"); roundRect(c, a - 2, b - 2, 18, 17, 3, "#c58c4b"); circle(c, a + 7, b + 6.5, 2.6, "#8a5a2e"); circle(c, a + 6.5, b + 6, 1.1, "#eabf80"); });
    for (let i = 0; i < 34; i++) { const u = rnd(i + 810) * w; blades(c, x + u, y + h + 6, 9 + rnd(i) * 5, ["#7da03e", "#6f9438", "#93b64d"]); }
  }
  function bedShade(c: Ctx) { // Rahmen wirft einen schmalen Schatten ins Beet
    c.fillStyle = "#2b140833"; c.fillRect(M.GX, M.GY, M.COLS * M.TILE, 5); c.fillRect(M.GX, M.GY + 5, 4, M.ROWS * M.TILE - 5);
  }

  const SOIL = { dry: ["#a46d3d", "#8f5b32", "#b27a48", "#c28d5a"] as const, wet: ["#613a20", "#4e2d16", "#6e4527", "#7f5434"] as const }; // Grund, Furche, Damm, Licht
  function field(c: Ctx, f: Field, i: number) {
    const x = M.GX + i % M.COLS * M.TILE, y = M.GY + (i / M.COLS | 0) * M.TILE, T = M.TILE;
    if (f.soil === "wild" || f.soil === "thorns") {
      c.fillStyle = (i + (i / M.COLS | 0)) % 2 ? "#7c9c3d" : "#85a644"; c.fillRect(x, y, T, T);
      for (let k = 0; k < 4; k++) circle(c, x + 14 + rnd(i * 11 + k) * 32, y + 12 + rnd(i * 13 + k + 5) * 36, 11, k % 2 ? "#8fb04c66" : "#6c8d3466", 7);
      for (let k = 0; k < 8; k++) { const a = x + 8 + rnd(i * 9 + k) * 44, b = y + 18 + k * 5 + rnd(i * 7 + k + 40) * 3; blades(c, a, b, 13 + rnd(i * 3 + k) * 9, [["#5f8230", "#6f9438", "#8fb04c"], ["#7da03e", "#a8c25a", "#94b34e"]][k % 2]!); }
      if (rnd(i + 70) > .68) { line(c, [[x + 42, y + 32], [x + 42, y + 18]], "#6f9438", 1.8); circle(c, x + 42, y + 17, 5.4, "#e9a92c", 4.6); circle(c, x + 42, y + 16, 4.4, "#fbdc5a", 3.6); circle(c, x + 42, y + 15.6, 1.8, "#f0b532"); }
      else if (rnd(i + 70) < .2) { line(c, [[x + 17, y + 36], [x + 18, y + 18]], "#8a9d55", 1.6); circle(c, x + 18, y + 15, 6, "#ffffff77"); for (let k = 0; k < 8; k++) circle(c, x + 18 + Math.cos(k * .785) * 5, y + 15 + Math.sin(k * .785) * 5, 1.1, "#fffdf4"); circle(c, x + 18, y + 15, 1.4, "#a8a37c"); }
      if (f.soil === "thorns") {
        circle(c, x + 32, y + 47, 25, "#3d541f88", 9); circle(c, x + 31, y + 41, 22, "#4c662a", 12);
        line(c, [[x + 8, y + 48], [x + 15, y + 22], [x + 33, y + 13], [x + 50, y + 30], [x + 54, y + 48]], "#6d3f2f", 3.8); line(c, [[x + 9, y + 45], [x + 15, y + 22], [x + 32, y + 13]], "#a3644a", 1.3);
        line(c, [[x + 18, y + 50], [x + 30, y + 28], [x + 46, y + 19]], "#8a5039", 3);
        ([[16, 25], [26, 16], [39, 21], [49, 33], [29, 32], [20, 40], [42, 41], [35, 27], [12, 38], [47, 40], [31, 40]] as const).forEach(([a, b], k) => leaf(c, x + a, y + b + 6, 15, 9, k * .9, ["#4c6e2a", "#648a35", "#7aa243"][k % 3]!));
        ([[13, 32], [22, 21], [44, 24], [53, 39]] as const).forEach(([a, b], k) => polygon(c, "#d6b48c", [[x + a - 1.5, y + b], [x + a + 1.5, y + b + 1], [x + a + (k < 2 ? -4 : 4), y + b - 4]]));
        ([[24, 28], [41, 30], [33, 40], [18, 44]] as const).forEach(([a, b], q) => { ([[-2, 0], [2, 0], [0, -2.6], [0, 2.4]] as const).forEach(([u, v]) => circle(c, x + a + u, y + b + v, 2.5, q % 2 ? "#5b2c58" : "#4a2347")); circle(c, x + a - 1, y + b - 2, 1, "#c39bbe"); });
        if (rnd(i + 33) > .5) daisy(c, x + 46, y + 17, 2.8, "#fdeef4");
      }
      return;
    }
    const [base, furrow, ridge, light] = f.wet ? SOIL.wet : SOIL.dry;
    c.fillStyle = base; c.fillRect(x, y, T, T);
    c.save(); c.beginPath(); c.rect(x, y, T, T); c.clip();
    for (let k = 0; k < 4; k++) { // Furchen laufen über Feldgrenzen hinweg weiter
      const row = y + 8 + k * 15, wave = (d: number, bump: number) => { const p: Point[] = []; for (let q = -4; q <= T + 4; q += 8) p.push([x + q, row + d + Math.sin((x + q) * .09 + k * 2 + (i / M.COLS | 0)) * 1.6 + (rnd(x + q + row) - .5) * bump]); return p; };
      line(c, wave(5.5, 1), furrow, 4); line(c, wave(-1, 1.4), ridge, 6.5); line(c, wave(-3.4, 1.6), light, 1.3);
    }
    for (let k = 0; k < 9; k++) { const a = x + 5 + rnd(i * 17 + k) * 50, b = y + 5 + rnd(i * 19 + k + 3) * 50, r = 1.4 + rnd(i + k * 3) * 1.8; circle(c, a + .8, b + 1.2, r, furrow, r * .75); circle(c, a, b, r, k % 3 ? ridge : light, r * .75); }
    if (rnd(i + 21) > .55) { const a = x + 10 + rnd(i + 5) * 38, b = y + 12 + rnd(i + 6) * 38; circle(c, a + 1, b + 1.4, 3.2, furrow, 2.3); circle(c, a, b, 3, "#bdb09a", 2.2); circle(c, a - .8, b - .7, 1.1, "#e2d9c6", .8); }
    if (f.wet) for (let k = 0; k < 5; k++) circle(c, x + 8 + rnd(i * 23 + k) * 44, y + 14 + rnd(i * 29 + k) * 40, 3.2, "#b7d6e455", 1.1);
    if (f.fertilized) for (let k = 0; k < 10; k++) circle(c, x + 6 + rnd(i + k * 5) * 48, y + 8 + rnd(i * 3 + k) * 46, 2.2, k % 4 ? "#33200f" : "#7c8f3a", 1.7);
    c.restore(); c.fillStyle = f.wet ? "#2b140866" : "#5b342066"; c.fillRect(x + T - 1, y, 2, T); c.fillRect(x, y + T - 1, T, 2);
  }

  // Pflanze, Fußpunkt (x,y), reife 0..1
  function plant(c: Ctx, crop: CropId, r: number, x: number, y: number, t = 0) {
    r = Math.min(r, 1); const w = Math.sin(t * 1.6 + x) * .05, ripe = r >= 1;
    if (r <= 0) { [-12, 0, 12].forEach(d => { circle(c, x + d, y - 6, 3.4, "#7a4b26", 2.4); circle(c, x + d, y - 7.5, 2, "#f0dca4", 1.4); }); return; }
    circle(c, x + 4, y + 1, 10 + r * 12, "#3b200f55", 4 + r * 3);
    c.save(); c.translate(x, y); c.rotate(w);
    if (crop === "radish") {
      const n = ripe ? [-15, 0, 15] : [-12, 0, 12];
      n.forEach((d, k) => { const h = 9 + r * 15, o = k === 1 ? 5 : 0;
        if (ripe) { circle(c, d, -5 + o, 8, "#d8325c", 7.5); circle(c, d + 1, -2 + o, 6, "#a81f4677", 3.6); circle(c, d - 2.5, -8 + o, 2.6, "#ff93ab"); line(c, [[d, 2 + o], [d + .8, 5.5 + o]], "#f3cdd6", 1.6); }
        [-.5, 0, .5].forEach(a => leaf(c, d, -8 + o, h, 7, a, a ? "#5c9a34" : "#79b843")); });
    } else if (crop === "lettuce") {
      const R = 8 + r * 15;
      for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28; circle(c, Math.cos(a) * R * .68, -R * .62 + Math.sin(a) * R * .42, R * .52, k % 2 ? "#6fae3c" : "#82c14a", R * .42, a); }
      for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + .4; circle(c, Math.cos(a) * R * .33, -R * .74 + Math.sin(a) * R * .2, R * .38, k % 2 ? "#a4d765" : "#b9e47c", R * .32, a); }
      for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; line(c, [[Math.cos(a) * R * .3, -R * .66 + Math.sin(a) * R * .18], [Math.cos(a) * R * .85, -R * .62 + Math.sin(a) * R * .5]], "#d3efa088", 1.3); }
      if (ripe) { circle(c, -1, -R * .8, R * .32, "#cdee96", R * .25); circle(c, -3, -R * .87, R * .2, "#eafac4", R * .14); }
    } else if (crop === "carrot") {
      (ripe ? [-14, 1, 15] : [-11, 0, 11]).forEach((d, k) => { const h = 12 + r * 20, o = k === 1 ? 4 : 0;
        if (ripe) { polygon(c, "#e8812a", [[d - 7, -12 + o], [d + 7, -12 + o], [d + 1.5, 6 + o], [d - 1.5, 6 + o]]); circle(c, d, -12 + o, 7.2, "#f29a45", 4.2); polygon(c, "#c9661b55", [[d + 2, -10 + o], [d + 7, -12 + o], [d + 1.5, 6 + o]]); [-6, -2].forEach(q => line(c, [[d - 4 - q * .3, q + o], [d - .5, q + .6 + o]], "#c9661b", 1.1)); }
        [-.5, 0, .5].forEach((a, i) => { const green = i % 2 ? "#4f8f35" : "#6aa83d", p = (q: number): Point => [d + Math.sin(a) * h * q, -13 + o - Math.cos(a) * h * q]; line(c, [p(0), p(1)], green, 2); [.45, .7, .95].forEach(q => { const [u, v] = p(q), l = 6 * (1.3 - q); line(c, [[u - l, v - l * .8], [u, v], [u + l, v - l * .8]], green, 1.8); }); }); });
    } else if (crop === "zucchini") {
      const R = 9 + r * 14;
      ([[-1, -.5], [1, -.45], [-.6, -1.25], [.65, -1.2], [0, -.8]] as const).forEach(([a, b], k) => { line(c, [[0, -2], [a * R * .8, b * R]], "#5b8a34", 3); circle(c, a * R * .85, b * R, R * .5, k % 2 ? "#4b8232" : "#5f9a3d", R * .38, a * .4); [-.7, 0, .7].forEach(q => line(c, [[a * R * .85, b * R + R * .22], [a * R * .85 + q * R * .42, b * R - R * .24 + Math.abs(q) * 2]], "#93c267", 1.2)); });
      if (r >= .5) { circle(c, 7, -R * 1.45, 5.5, "#f7b92e", 4.5); circle(c, 7, -R * 1.45, 2, "#d98316"); }
      if (ripe) ([[-9, -3, -.2], [10, 0, .25]] as const).forEach(([a, b, q]) => { circle(c, a, b, 13, "#2f6b2a", 5.2, q); circle(c, a - 2, b - 1.8, 8, "#5d9a45", 1.3, q); circle(c, a + 12 * Math.cos(q), b + 12 * Math.sin(q), 2.6, "#c9d98a"); });
    } else if (crop === "pea") {
      const h = 16 + r * 34;
      [-13, 0, 13].forEach(d => line(c, [[d, 2], [d * .55, -h - 5]], "#c89a58", 2.6)); [.35, .7].forEach(q => line(c, [[-13 + 5.8 * q, -h * q], [13 - 5.8 * q, -h * q]], "#d9b27a", 1.8));
      const n = 3 + Math.round(r * 6); for (let k = 0; k < n; k++) { const yy = -h * (k + .6) / n, x2 = Math.sin(k * 2.1) * 10; circle(c, x2, yy, 6, k % 2 ? "#7dbb63" : "#5fa14c", 4.6, k); }
      if (r >= .6 && !ripe) ([[-7, -20], [8, -30]] as const).forEach(([a, b]) => { circle(c, a, b, 3.6, "#fff"); circle(c, a, b + 1, 1.5, "#d9a7d6"); });
      if (ripe) ([[-10, -12, .5], [9, -21, -.5], [-6, -34, .4], [11, -7, -.3]] as const).forEach(([a, b, q]) => { circle(c, a, b, 9.5, "#a9dc6b", 3.8, q); [-4.5, 0, 4.5].forEach(e => circle(c, a + e * Math.cos(q), b + e * Math.sin(q), 2.3, "#d8f5a2")); });
    } else if (crop === "squash") {
      const R = 9 + r * 13; line(c, [[-20 * r, 1], [-6, -6], [8, -3], [21 * r, -9]], "#5b8a34", 3);
      ([[-1, -.3], [1, -.65], [-.35, -1.15], [.6, -1.3]] as const).forEach(([a, b], k) => { circle(c, a * R * .85, b * R, R * .52, k % 2 ? "#4f8a35" : "#67a340", R * .42, a * .5); line(c, [[a * R * .85 - R * .3, b * R], [a * R * .85 + R * .3, b * R]], "#a3cb70", 1.2); });
      if (r >= .5 && !ripe) circle(c, 5, -R * 1.2, 5.5, "#f7b92e", 4.5);
      if (ripe) { ([[-9, "#d56a18"], [9, "#c95f14"], [-5, "#ec8423"], [5, "#de7419"], [0, "#f5972f"]] as const).forEach(([d, f]) => circle(c, d, -8, 7, f, 10.5)); line(c, [[0, -18], [2, -24]], "#5b7a34", 3.6); circle(c, -6, -12, 1.8, "#ffd08a", 3.4, .3); }
    } else if (crop === "strawberry") {
      const R = 8 + r * 11;
      ([[-.95, -.5], [.95, -.5], [-.5, -1.15], [.5, -1.15], [0, -.75]] as const).forEach(([a, b], k) => { line(c, [[0, 0], [a * R, b * R]], "#5b8a34", 2); [-.7, 0, .7].forEach(q => leaf(c, a * R, b * R + 4, R * .75, R * .5, a * .5 + q, k % 2 ? "#4f8f35" : "#6aa83d")); });
      if (r >= .5 && !ripe) ([[-10, -8], [9, -13]] as const).forEach(([a, b]) => daisy(c, a, b, 3, "#fffdf2"));
      if (ripe) ([[-13, -4], [1, -1], [14, -5], [-6, -15]] as const).forEach(([a, b]) => { polygon(c, "#d92b3a", [[a - 6, b - 5], [a + 6, b - 5], [a + 3, b + 4], [a, b + 7], [a - 3, b + 4]]); circle(c, a, b - 4.5, 6, "#ea4351", 3); ([[-2.5, -2], [2.5, -2], [0, 1.5]] as const).forEach(([u, v]) => circle(c, a + u, b + v, .8, "#ffe39a")); [-.9, 0, .9].forEach(e => leaf(c, a, b - 5, 5, 2.4, e * 1.5, "#3f7327")); });
    } else if (crop === "kohlrabi") {
      const R = 5 + r * 8;
      [-1, -.45, .1, .6, 1.1].forEach((a, k) => { const h = 12 + r * 17; line(c, [[a * 4, -R], [Math.sin(a) * h, -R - Math.cos(a) * h * .8]], "#a7c98a", 2.4); leaf(c, Math.sin(a) * h * .75, -R - Math.cos(a) * h * .55, 9 + r * 6, 9, a, k % 2 ? "#5c9a4c" : "#7ab565"); });
      if (r >= .4) { circle(c, 0, -R * .75, R, "#b9d992", R * .86); circle(c, R * .25, -R * .5, R * .7, "#6d934c44", R * .5); circle(c, -R * .35, -R * 1.05, R * .3, "#e4f4c8", R * .2); [-.5, .1, .6].forEach(q => line(c, [[q * R - 2, -R * 1.2], [q * R + 2, -R * 1.25]], "#7da35c", 1.5)); }
    } else if (crop === "cress") {
      for (let k = 0; k < 24; k++) { const a = -19 + k % 8 * 5.4 + (k > 7 && k < 16 ? 2.5 : 0), b = -9 + (k / 8 | 0) * 5.5, h = 7 + r * 7 + rnd(k) * 3; line(c, [[a, b], [a, b - h]], "#d5e8a8", 1.3); circle(c, a - 1.9, b - h, 2.5, "#6aa83d", 1.9, .4); circle(c, a + 1.9, b - h, 2.5, "#84c24d", 1.9, -.4); }
    } else {
      const h = 14 + r * 38;
      if (r > .35) line(c, [[1, 2], [1, -h - 6]], "#c89a58", 3.5);
      line(c, [[0, 0], [-2, -h / 2], [1, -h]], "#4d7f2c", 3.5);
      const n = 2 + Math.round(r * 5);
      for (let k = 0; k < n; k++) { const yy = -h * (k + 1) / (n + .3), s = k % 2 ? 1 : -1; leaf(c, 0, yy + 5, 12 + r * 9, 11, s * 1.15, k % 2 ? "#4f8a30" : "#6aa83d"); leaf(c, 0, yy + 3, 9 + r * 7, 9, -s * .8, "#5b9836"); }
      if (r >= .6) ([[-11, -14], [10, -23], [-9, -34], [9, -8], [6, -42]] as const).slice(0, ripe ? 5 : 3).forEach(([a, b]) => { const f = ripe ? "#e2402b" : "#b7c44c", q = ripe ? 7 : 4.5; circle(c, a, b, q, f); circle(c, a + q * .2, b + q * .35, q * .7, "#7d150a2e", q * .5); circle(c, a - 2, b - 2.4, q * .3, "#fffb"); [-.9, 0, .9].forEach(e => leaf(c, a, b - q + 2, 5, 2.4, e * 1.6, "#3f7327")); });
    }
    c.restore();
    if (ripe) { const p = (t * .8 + rnd(x)) % 1, s = Math.sin(p * 3.14) * 5; polygon(c, "#fff6c4", [[x + 18, y - 34 - s], [x + 20, y - 32], [x + 18 + s, y - 32], [x + 20, y - 30], [x + 18, y - 30 + s], [x + 16, y - 31], [x + 18 - s, y - 32], [x + 16, y - 33]]); }
  }
  const drop = (c: Ctx, x: number, y: number, s: number) => { c.fillStyle = "#3f8fce"; c.beginPath(); c.moveTo(x, y - s); c.bezierCurveTo(x + s, y, x + s * .8, y + s, x, y + s); c.bezierCurveTo(x - s * .8, y + s, x - s, y, x, y - s); c.fill(); circle(c, x - s * .25, y + s * .3, s * .2, "#d8f0ff"); };

  /* Kennzeichen für Pflanzen aus der Vorwoche (Saison) */
  const pennant = (c: Ctx, x: number, y: number) => { line(c, [[x, y], [x, y - 17]], "#7a4b26", 2.4); polygon(c, "#fff6dd", [[x, y - 18], [x + 13, y - 14], [x, y - 9]]); line(c, [[x + 3, y - 14.5], [x + 7, y - 13.8]], "#b02c1a", 1.8); };

  /* Dekoration (Saison), Fußpunkt (x,y) wie bei Pflanzen */
  function lawnSpot(c: Ctx, x: number, y: number, an: boolean) { c.fillStyle = an ? "#fff6c455" : "#fff6c422"; c.strokeStyle = an ? "#fff6c4" : "#fff6c4aa"; c.lineWidth = an ? 3.5 : 2; c.setLineDash(an ? [] : [5, 5]); c.beginPath(); c.roundRect(x - 25, y - 23, 50, 46, 8); c.fill(); c.stroke(); c.setLineDash([]); }
  function decor(c: Ctx, kind: DecorId, x: number, y: number) {
    c.save(); c.translate(x, y); circle(c, 4, 0, 23, "#0003", 7);
    if (kind === "pot") {
      polygon(c, "#b5532f", [[-13, -18], [13, -18], [9, 2], [-9, 2]]); polygon(c, "#c9653d", [[-13, -18], [-5, -18], [-4, 2], [-9, 2]]); roundRect(c, -16, -23, 32, 8, 2, "#d16a40");
      ([[-10, -31], [0, -35], [10, -31], [-5, -27], [6, -27]] as const).forEach(([a, b], i) => leaf(c, a, b + 8, 13, 11, (i - 2) * .4, i % 2 ? "#4d7a2f" : "#6aa83d"));
      ([[-11, -36], [0, -42], [11, -36], [-5, -31], [6, -32]] as const).forEach(([a, b]) => { [0, 1.26, 2.5, 3.8, 5].forEach(w => circle(c, a + Math.cos(w) * 3.4, b + Math.sin(w) * 3.4, 3, "#e65f7e")); circle(c, a, b, 2, "#ffd84a"); });
    } else if (kind === "gnome") { // nur die obere Hälfte, der Rest ist nicht genehmigt
      circle(c, 0, -1, 19, "#7a4b26", 6); circle(c, 0, -3, 17, "#94603b", 5);
      roundRect(c, -14, -22, 28, 20, 8, "#3f6fa0"); roundRect(c, -14, -22, 9, 20, 6, "#5686b6"); c.fillStyle = "#5b3420"; c.fillRect(-14, -8, 28, 5); roundRect(c, -4, -9, 8, 7, 1, "#f6c445");
      circle(c, -16, -13, 4.5, "#e9b48a"); circle(c, 16, -13, 4.5, "#e9b48a");
      circle(c, 0, -31, 11, "#e9b48a"); polygon(c, "#fffdf4", [[-11, -31], [11, -31], [7, -18], [0, -12], [-7, -18]]); circle(c, 0, -30, 3.6, "#d98f6a", 3);
      circle(c, -5, -34, 1.7, "#38220f"); circle(c, 5, -34, 1.7, "#38220f"); line(c, [[-8, -38], [-3, -37]], "#fffdf4", 2.4); line(c, [[8, -38], [3, -37]], "#fffdf4", 2.4);
      polygon(c, "#c8402c", [[-13, -38], [13, -38], [3, -63], [-1, -64]]); polygon(c, "#e05c42", [[-13, -38], [-4, -38], [-1, -64]]); roundRect(c, -14, -41, 28, 5, 2.5, "#a83220");
    } else if (kind === "hedgehogHouse") {
      c.fillStyle = "#a9793f"; c.fillRect(-21, -24, 42, 25); [-17, -10].forEach(q => { c.fillStyle = "#946034"; c.fillRect(-21, q + 1, 42, 1.8); });
      c.fillStyle = "#2c190c"; c.beginPath(); c.ellipse(-6, 1, 9, 15, 0, Math.PI, 0); c.fill();
      polygon(c, "#7f3523", [[-27, -22], [0, -43], [27, -22]]); polygon(c, "#a94c32", [[-27, -25], [0, -46], [27, -25], [21, -22], [0, -38], [-21, -22]]);
      ([[-13, -34], [-3, -42], [8, -38]] as const).forEach(([a, b]) => circle(c, a, b, 4.5, "#6b9f43", 2.6));
      roundRect(c, 1, -18, 19, 9, 1.5, "#fff6dd"); c.fillStyle = "#38220f"; c.font = "700 6px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Lehmann", 10.5, -13);
      circle(c, 14, 5, 8, "#4b8f8c", 3); circle(c, 14, 4, 6, "#bfe0f0", 1.8);
    } else if (kind === "bench") {
      [-21, 17].forEach(q => { roundRect(c, q, -14, 5, 16, 1, "#4a5a50"); roundRect(c, q, -36, 5, 24, 1, "#5f7266"); });
      [-36, -28].forEach(q => { roundRect(c, -27, q, 54, 6, 2, "#b27a42"); roundRect(c, -27, q, 54, 2.4, 1.2, "#d9a566"); });
      roundRect(c, -28, -17, 56, 8, 2, "#c58c4b"); roundRect(c, -28, -17, 56, 3, 1.5, "#eabf80"); roundRect(c, 3, -23, 17, 7, 3, "#a83a52"); circle(c, 8, -20, 1.4, "#fff1cf"); circle(c, 15, -20, 1.4, "#fff1cf");
    } else if (kind === "rainBarrel") {
      polygon(c, "#7a4b26", [[-15, -36], [15, -36], [19, -18], [15, 2], [-15, 2], [-19, -18]]); ([[-13, "#94603a"], [-5, "#b27a42"], [3, "#a56d3a"], [10, "#8a5730"]] as const).forEach(([a, f]) => { c.fillStyle = f; c.fillRect(a, -35, 6.5, 36); });
      [-29, -8].forEach(q => { line(c, [[-17, q], [0, q + 2.5], [17, q]], "#5f6d72", 3.4); line(c, [[-15, q - .6], [-4, q + 1.2]], "#a9b6bc", 1.2); });
      circle(c, 0, -36, 15.5, "#5b3420", 5); circle(c, 0, -36, 12.5, "#3f8fce", 3.6); circle(c, -4, -37, 5, "#bfe0f0", 1.1);
      line(c, [[17, -4], [23, -4], [23, -1]], "#8e9aa0", 3); drop(c, 23, 3, 2.6);
    } else if (kind === "lantern") {
      circle(c, 0, -1, 10, "#4a5a50", 4); line(c, [[0, 0], [0, -36]], "#4a5a50", 4.4); line(c, [[-1, -2], [-1, -35]], "#7e8f83", 1.4);
      circle(c, 0, -46, 24, "#ffe27a22"); circle(c, 0, -46, 15, "#ffe27a44"); polygon(c, "#ffe9a0", [[-7, -38], [7, -38], [9, -53], [-9, -53]]); circle(c, 0, -45, 3.2, "#fffdf0", 5); circle(c, 0, -44, 2, "#f6b62e", 3.4);
      ([[-7, -38, -9, -53], [7, -38, 9, -53], [0, -38, 0, -41]] as const).forEach(([a, b, d, e]) => line(c, [[a, b], [d, e]], "#37453c", 2)); roundRect(c, -8, -39, 16, 3.5, 1, "#37453c"); polygon(c, "#37453c", [[-12, -52], [12, -52], [4, -60], [-4, -60]]); circle(c, 0, -62, 2.4, "#37453c");
    } else if (kind === "birdBath") {
      circle(c, 0, 0, 13, "#8d8a80", 5); circle(c, 0, -2, 12, "#b6b2a4", 4.4); polygon(c, "#a5a194", [[-5, -3], [5, -3], [4, -22], [-4, -22]]); polygon(c, "#cfcbbd", [[-5, -3], [-1.5, -3], [-1.5, -22], [-4, -22]]);
      polygon(c, "#a5a194", [[-23, -28], [23, -28], [9, -19], [-9, -19]]); circle(c, 0, -28, 23, "#cfcbbd", 7); circle(c, 0, -28, 19, "#5aa3d6", 5); circle(c, -6, -29.5, 8, "#d8f0ff", 1.5); c.strokeStyle = "#d8f0ff99"; c.lineWidth = 1.1; c.beginPath(); c.ellipse(7, -27, 6, 1.8, 0, 0, 7); c.stroke(); leaf(c, 12, -29, 8, 4, 1.3, "#6aa83d");
    } else if (kind === "roseArch") {
      line(c, [[-20, 2], [-20, -34]], "#8a5a2e", 4); line(c, [[20, 2], [20, -34]], "#8a5a2e", 4); ([[4, "#8a5a2e"], [1.4, "#d9a566"]] as const).forEach(([w, f]) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.arc(0, -34, 20, Math.PI, 0); c.stroke(); }); [-10, -22].forEach(q => [-20, 20].forEach(a => line(c, [[a - 4, q], [a + 4, q]], "#b27a42", 2)));
      for (let k = 0; k < 26; k++) { const q = k / 25, a = q < .3 ? -20 : q > .7 ? 20 : -Math.cos((q - .3) / .4 * Math.PI) * 20, b = q < .3 ? -q / .3 * 34 : q > .7 ? -(1 - q) / .3 * 34 : -34 - Math.sin((q - .3) / .4 * Math.PI) * 20; leaf(c, a + rnd(k) * 5 - 2.5, b + 4, 10, 7, k * 1.3, k % 2 ? "#4d7a2f" : "#6aa83d"); if (k % 3 === 1) { circle(c, a, b, 4.2, "#d8325c"); circle(c, a - .8, b - .8, 2.6, "#f0708c"); circle(c, a - .4, b - .4, 1.1, "#a81f46"); } }
    }
    c.restore();
  }

  const hedgeTop = (cm: number) => M.HEDGE_Y - (30 + (cm - 80) * 1.12);
  function hedge(c: Ctx, cm: number, max: number) {
    const o = hedgeTop(cm), u = M.HEDGE_Y, end = M.FENCE_X - 6;
    c.fillStyle = "#5f7d2f"; c.fillRect(0, u - 4, end, 12); for (let i = 0; i < 60; i++) circle(c, rnd(i + 77) * end, u + 7, 12, "#5f7d2f", 4);
    const g = c.createLinearGradient(0, o, 0, u); g.addColorStop(0, "#4d7d32"); g.addColorStop(.45, "#3f6a2b"); g.addColorStop(1, "#27481c"); c.fillStyle = g; c.fillRect(0, o + 6, end, u - o - 4);
    for (let i = 0; i < 26; i++) circle(c, rnd(i + 15) * end, o + 22 + rnd(i + 45) * (u - o - 28), 26, i % 2 ? "#5c8e3a44" : "#1f3d1544", 10);
    for (let i = 0; i < 520; i++) { const q = rnd(i + 333), x = rnd(i + 11) * (end - 8) + 4, y = o + 10 + q * (u - o - 12); leaf(c, x, y + 5, 10 + rnd(i + 5) * 4, 6, rnd(i) * 6, (q < .35 ? ["#6b9f43", "#5c8e3a", "#7bb04c"] : q < .7 ? ["#4d7d32", "#5c8e3a", "#3f6a2b"] : ["#355b25", "#41702c", "#2d5020"])[i % 3]!); }
    for (let i = 0; i < 30; i++) { const x = 206 + rnd(i + 611) * 580, y = o + 20 + rnd(i + 641) * (u - o - 34); daisy(c, x, y, 2.1, i % 3 ? "#fffdf2" : "#f8d3e0"); }
    // Oberkante: je höher, desto struppiger
    const wild = Math.max(0, cm - 108) * .4;
    for (let i = 0; i < 66; i++) { const x = Math.min(i * 12.2, end - 9), h = rnd(i + 900) * wild; circle(c, x, o + 10 - h * .5, 10.5, i % 2 ? "#5f9139" : "#6b9f43", 9 + h * .5); circle(c, x - 2, o + 7 - h * .6, 7.5, i % 2 ? "#7bb04c" : "#88bd56", 5.5 + h * .4); if (h > 3) [-.5, .1, .6].forEach((a, k) => leaf(c, x + k * 3 - 3, o + 3 - h * .7, 9 + h * .9, 5, a, k % 2 ? "#97ca62" : "#7bb04c")); }
    // Richtschnur, rot-weiß, damit sie vor Himmel und Hecke auffällt
    const y = hedgeTop(max) + 2;
    line(c, [[214, y], [750, y]], "#b02c1a", 3.4); c.setLineDash([9, 9]); c.lineCap = "butt"; c.strokeStyle = "#fffdf4"; c.beginPath(); c.moveTo(214, y); c.lineTo(750, y); c.stroke(); c.setLineDash([]);
    [214, 750].forEach(x => { circle(c, x + 4, u + 5, 10, "#0003", 3.5); roundRect(c, x - 4, y - 8, 8, u - y + 12, 2, "#c8402c"); [8, 34, 60].forEach(q => { c.fillStyle = "#fff1cf"; c.fillRect(x - 4, y + q, 8, 12); }); c.fillStyle = "#0002"; c.fillRect(x + 1, y - 7, 3, u - y + 10); circle(c, x, y - 9, 5, "#e05c42"); circle(c, x - 1.4, y - 10.4, 1.5, "#ffc9b8"); });
    roundRect(c, 640, u - 40, 92, 27, 4, "#1c330f88"); roundRect(c, 640, u - 42, 92, 26, 4, "#fff6dd"); [646, 726].forEach(x => circle(c, x, u - 29, 1.5, "#b99a63")); c.fillStyle = cm > max ? "#b02c1a" : "#3d6a1e"; c.font = "700 19px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(UI.meters(cm) + " m", 686, u - 28);
  }

  function fence(c: Ctx) {
    c.fillStyle = "#0002"; c.fillRect(M.FENCE_X + 4, 0, 11, M.H);
    c.fillStyle = "#a56d35"; c.fillRect(M.FENCE_X - 2, 0, 4, M.H);
    // Aufrechte, schmale Latten abwechselnd links und rechts vom Riegel: In einer Reihe sähen ihre Spitzen wie Pfeile aus
    const step = 22, looseSlat = 2 * Math.round((M.GAP_Y + 10) / step / 2);
    for (let i = 0; i * step < M.H + 40; i++) {
      const loose = i === looseSlat, left = i % 2 === 0;
      c.save(); c.translate(M.FENCE_X + (left ? -6 : 6), i * step + 10); if (loose) { c.translate(-5, 0); c.rotate(-.42); }
      polygon(c, "#8a5a2a", [[-5, 1], [-5, -33], [1, -41], [7, -33], [7, 1]]); polygon(c, left && !loose ? "#eabf80" : "#dcae6c", [[-5, 0], [-5, -33], [0, -40], [5, -33], [5, 0]]); polygon(c, "#b57a3c", [[-5, 0], [-5, -5], [5, -5], [5, 0]]);
      line(c, [[-3.8, -8], [-3.8, -32]], "#f8dca8", 1.2); const x = rnd(i) * 2, y = -12 - rnd(i + 9) * 6; line(c, [[x, y], [x, y - 9]], "#c9975a", 1); circle(c, .5, -29, 1.3, "#8a5a2a"); c.restore();
    }
  }

  function pumpkin(c: Ctx, x: number, y: number, r: number) {
    circle(c, x + r * .12, y + r * .72, r * 1.25, "#0003", r * .3);
    ([[-.8, "#d56a18"], [.8, "#c95f14"], [-.45, "#ec8423"], [.45, "#de7419"], [0, "#f5972f"]] as const).forEach(([d, f]) => circle(c, x + d * r, y, r * .5, f, r * .8));
    circle(c, x - r * .5, y - r * .35, r * .12, "#ffd08a", r * .26, .3);
  }
  function dandelion(c: Ctx, x: number, y: number, s: number) { // x, y = wo der Stiel aus dem Boden kommt
    c.save(); c.translate(x, y); c.scale(s, s);
    [-1.25, -.8, -.35, .35, .8, 1.25].forEach((a, i) => { c.save(); c.rotate(a); polygon(c, i % 2 ? "#5c9a34" : "#4d7d32", [[-2, 0], [-5, -9], [-3, -11], [-5, -17], [0, -25], [5, -17], [3, -11], [5, -9], [2, 0]]); c.restore(); });
    line(c, [[0, 0], [1, -30]], "#8fb85a", 3); for (let i = 0; i < 12; i++) { const a = i * .5236; line(c, [[1, -33], [1 + Math.cos(a) * 9, -33 + Math.sin(a) * 9]], "#f2b91d", 3.4); } circle(c, 1, -33, 5.5, "#ffd84a"); c.restore();
  }
  /* look (ab dem zweiten Pachtjahr): was aus Günther wurde. building = Nebengebäude, straw = nur sein Strohkissen, trolley = zu Besuch, small = wächst nach, dann mit size */
  function neighbor(c: Ctx, discovered: boolean, look: PumpkinLook = {}) {
    // Liegestuhl
    const y = M.LOUNGER_Y; polygon(c, "#0002", [[856, y + 8], [940, y + 8], [940, y + 30], [860, y + 30]]);
    line(c, [[858, y + 22], [936, y - 14]], "#8a5a2a", 5); line(c, [[870, y - 6], [932, y + 24]], "#8a5a2a", 5);
    polygon(c, "#e9ddf0", [[860, y - 2], [936, y - 34], [936, y - 8], [860, y + 18]]); for (let i = 0; i < 4; i++) polygon(c, "#a96fb0", [[864 + i * 19, y - 4 - i * 8], [872 + i * 19, y - 7 - i * 8], [872 + i * 19, y + 13 - i * 8], [864 + i * 19, y + 16 - i * 8]]);
    // drei exakt ausgerichtete Töpfe
    [60, 114, 168].forEach(q => { polygon(c, "#b5532f", [[926, q], [948, q], [944, q + 20], [930, q + 20]]); roundRect(c, 923, q - 4, 28, 7, 2, "#d16a40"); [-8, 0, 8].forEach(d => { line(c, [[937, q - 4], [937 + d, q - 17]], "#4d7a2f", 2); circle(c, 937 + d, q - 19, 5, "#e65f7e"); circle(c, 937 + d, q - 19, 2, "#ffd84a"); }); });
    // Günther
    const gy = M.GAP_Y;
    if (look.kind === "straw" || look.kind === "trolley") { circle(c, 890, gy + 32, 46, "#0002", 9); for (let i = 0; i < 46; i++) { const a = 850 + rnd(i + 5) * 78, b = gy + 22 + rnd(i + 65) * 14; line(c, [[a, b], [a + 14, b + (rnd(i) - .5) * 9]], i % 2 ? "#e9c65f" : "#cfa63f", 2.2); } if (look.kind === "straw") return; }
    if (look.kind === "small") { circle(c, 890, gy + 26, 34, "#7a4b26", 9); pumpkin(c, 888, gy + 26 - look.size * .7, look.size); cap(c, 888, gy + 26 - look.size * 1.42, look.size / 40); line(c, [[930, gy + 30], [930, gy + 2]], "#8a5a2e", 3); roundRect(c, 914, gy - 12, 34, 17, 2, "#fff6dd"); c.fillStyle = "#38220f"; c.font = "700 11px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("4 kg", 931, gy - 3); return; }
    pumpkin(c, 888, gy, 40);
    if (look.kind === "trolley") { roundRect(c, 842, gy + 30, 92, 8, 2, "#8a5a2e"); [856, 920].forEach(a => { circle(c, a, gy + 42, 8, "#37453c"); circle(c, a, gy + 42, 3, "#a9b6bc"); }); }
    if (look.kind === "building") { roundRect(c, 876, gy + 6, 24, 27, 2, "#4d7a2f"); circle(c, 895, gy + 20, 1.8, "#f6c445"); roundRect(c, 903, gy - 8, 30, 15, 2, "#2e4b2c"); c.fillStyle = "#ffe9b8"; c.font = "700 11px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("17 a", 918, gy); }
    if (!discovered) { c.fillStyle = "#4e7796"; c.beginPath(); c.moveTo(838, gy + 18); c.quadraticCurveTo(848, gy - 44, 892, gy - 46); c.quadraticCurveTo(938, gy - 40, 944, gy + 34); c.quadraticCurveTo(918, gy + 24, 898, gy + 38); c.quadraticCurveTo(872, gy + 14, 838, gy + 18); c.fill();
      line(c, [[866, gy - 30], [872, gy + 10]], "#3e6380", 2.5); line(c, [[912, gy - 34], [920, gy + 18]], "#6b95b3", 3); }
    else cap(c, 888, gy - 30, 1);
  }
  function cap(c: Ctx, x: number, y: number, s: number) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#a83a52"; c.beginPath(); c.moveTo(-19, 4); c.quadraticCurveTo(-14, -24, 0, -25); c.quadraticCurveTo(14, -24, 19, 4); c.fill(); roundRect(c, -22, 0, 44, 8, 4, "#fff1cf"); circle(c, 0, -26, 6, "#fff1cf"); for (let i = -1; i < 2; i++) line(c, [[i * 9, -4], [i * 7, -16]], "#c9586f", 2); c.restore(); }

  function hut(c: Ctx, evening: boolean, t = 0) {
    const { x, y, w, h } = M.HUT, u = y + h, glass = evening ? "#ffd766" : "#a9d3d6";
    polygon(c, "#2b140840", [[x + 12, u], [x + w + 26, u + 2], [x + w + 26, y + 70], [x + w, y + 50]]);
    // Schornstein mit Rauch
    for (let i = 0; i < 4; i++) { const p = (t * .16 + i / 4) % 1; circle(c, x + 138 + p * 22 + Math.sin(t + i * 2) * 3, y - 54 - p * 40, 5 + p * 9, `rgba(255,250,240,${.5 * Math.sin(p * 3.14)})`); }
    c.fillStyle = "#93452f"; c.fillRect(x + 128, y - 48, 20, 34); c.fillStyle = "#b5593f"; c.fillRect(x + 128, y - 48, 8, 34); [-38, -29].forEach(q => { c.fillStyle = "#7f3523"; c.fillRect(x + 128, y + q, 20, 1.6); }); roundRect(c, x + 125, y - 52, 26, 7, 2, "#6b3a2c");
    // Wand aus Brettern
    c.fillStyle = "#a94c32"; c.fillRect(x + 8, y + 48, w - 16, h - 48);
    for (let i = 0; i < 8; i++) { const q = y + 58 + i * 14; c.fillStyle = "#87381f"; c.fillRect(x + 8, q, w - 16, 2); c.fillStyle = "#c06245"; c.fillRect(x + 8, q + 2, w - 16, 1.6); line(c, [[x + 14 + rnd(i + 3) * 120, q + 8], [x + 30 + rnd(i + 3) * 120, q + 8]], "#97422a", 1.1); }
    c.fillStyle = "#5b20108c"; c.fillRect(x + 8, y + 48, w - 16, 15); [x + 8, x + w - 15].forEach(q => { c.fillStyle = "#f3e2bd"; c.fillRect(q, y + 50, 7, h - 50); c.fillStyle = "#cdb88c"; c.fillRect(q + 5, y + 50, 2, h - 50); });
    for (let i = 0; i < 9; i++) roundRect(c, x + 5 + i * 18, u - 7, 17, 9, 3, i % 2 ? "#a69b88" : "#b8ad99");
    // Tür
    roundRect(c, x + 62, y + 78, 48, u - y - 78, 3, "#fff1cf"); roundRect(c, x + 67, y + 83, 38, u - y - 83, 2, "#4d7a2f"); roundRect(c, x + 67, y + 83, 5, u - y - 83, 2, "#66963f"); roundRect(c, x + 73, y + 89, 27, 24, 2, evening ? "#ffd766" : "#bfe0e0"); c.fillStyle = "#4d7a2f"; c.fillRect(x + 85, y + 89, 2.5, 24);
    roundRect(c, x + 73, y + 119, 27, 30, 2, "#3f6826"); roundRect(c, x + 75, y + 121, 23, 26, 2, "#578838"); circle(c, x + 101, y + 122, 2.6, "#f6c445"); roundRect(c, x + 58, u - 5, 56, 9, 2, "#8f8472"); roundRect(c, x + 58, u - 6, 56, 6, 2, "#cbbfa8");
    // Fenster mit Vorhang und Blumenkasten
    [18, 122].forEach(d => {
      const a = x + d, b = y + 84; roundRect(c, a, b, 34, 34, 2, "#fff1cf"); roundRect(c, a + 4, b + 4, 26, 26, 1, glass); if (!evening) polygon(c, "#ffffff66", [[a + 7, b + 30], [a + 20, b + 4], [a + 26, b + 4], [a + 13, b + 30]]);
      polygon(c, "#fffaf0dd", [[a + 4, b + 4], [a + 13, b + 4], [a + 6, b + 22], [a + 4, b + 24]]); polygon(c, "#fffaf0dd", [[a + 30, b + 4], [a + 21, b + 4], [a + 28, b + 22], [a + 30, b + 24]]);
      c.fillStyle = "#fff1cf"; c.fillRect(a + 15.5, b + 4, 3, 26); c.fillRect(a + 4, b + 15, 26, 2.4); roundRect(c, a - 3, b + 35, 40, 10, 2, "#6b3a20"); roundRect(c, a - 3, b + 35, 40, 3, 1.5, "#94603b");
      for (let k = 0; k < 7; k++) leaf(c, a + k * 5.6, b + 38, 9, 5, (k - 3) * .25, k % 2 ? "#4d7a2f" : "#6aa83d"); for (let k = 0; k < 4; k++) { daisy(c, a + 3 + k * 9, b + 31 + k % 2 * 2, 3.1, k % 2 ? "#f2708a" : "#ffd25a"); }
    });
    // Dach mit Schindeln
    polygon(c, "#43322e", [[x - 8, y + 57], [x + 18, y - 26], [x + w - 18, y - 26], [x + w + 8, y + 57]]); polygon(c, "#66504a", [[x - 8, y + 50], [x + 18, y - 30], [x + w - 18, y - 30], [x + w + 8, y + 50]]);
    c.save(); c.beginPath(); ([[x - 8, y + 50], [x + 18, y - 30], [x + w - 18, y - 30], [x + w + 8, y + 50]] as const).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.clip();
    for (let r = 0; r < 8; r++) for (let k = 0; k < 14; k++) { const a = x - 14 + k * 14 + r % 2 * 7, b = y - 31 + r * 10.4; roundRect(c, a, b, 13, 12, [0, 0, 5, 5], ["#6d5650", "#745c55", "#644e48", "#7c635b"][rnd(r * 14 + k + 3) * 4 | 0]!); c.fillStyle = "#4b3a3566"; c.fillRect(a + 2, b + 10.6, 9, 1.4); }
    polygon(c, "#fff0dc1c", [[x + 18, y - 30], [x + 50, y - 30], [x + 34, y + 50], [x - 8, y + 50]]); ([[22, 40], [34, 45], [150, 34], [12, 47]] as const).forEach(([a, b]) => circle(c, x + a, y + b, 8, "#7f9f4aaa", 3.4)); c.restore();
    roundRect(c, x + 14, y - 34, w - 28, 7, 3, "#86706a");
    // Schild
    roundRect(c, x + 56, y + 10, 60, 30, 4, "#0004"); roundRect(c, x + 56, y + 8, 60, 30, 4, "#2e4b2c"); c.strokeStyle = "#f6c445"; c.lineWidth = 2; c.strokeRect(x + 60, y + 12, 52, 22); c.fillStyle = "#ffe9b8"; c.font = "700 24px 'Grenze Gotisch',serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("17", x + 86, y + 24);
    // Lichterkette unter der Traufe
    c.strokeStyle = "#3b2a24"; c.lineWidth = 1.3; c.beginPath(); for (let i = 0; i < 4; i++) { c.moveTo(x - 4 + i * 45, y + 58); c.quadraticCurveTo(x + 18.5 + i * 45, y + 76, x + 41 + i * 45, y + 58); } c.stroke();
    BULBS.forEach(([a, b], i) => { circle(c, a, b + 2, 2.7, evening ? "#fff0b0" : ["#f2b84a", "#e0705a", "#8fbf6a"][i % 3]!, 3.4); circle(c, a - .8, b + 1, .9, "#fff"); });
  }
  const BULBS = [0, 1, 2, 3].flatMap(i => [.2, .5, .8].map((q): Point => [M.HUT.x - 4 + i * 45 + q * 45, M.HUT.y + 58 + 36 * q * (1 - q)]));

  function compost(c: Ctx, full: boolean) {
    const { x, y, w, h } = M.COMPOST;
    polygon(c, "#0003", [[x + 6, y + h], [x + w + 16, y + h + 4], [x + w + 14, y + 26], [x + w, y + 16]]);
    c.fillStyle = "#4a2d17"; c.fillRect(x + 4, y + 8, w - 8, h - 14);
    circle(c, x + w / 2, y + 26, w / 2 - 8, "#5f3b1f", 24); circle(c, x + w / 2 - 12, y + 18, 26, "#75492a", 12);
    ([["#8fbf4a", 30, 20], ["#e2402b", 62, 14], ["#fff1cf", 82, 28], ["#f0a33a", 48, 32]] as const).forEach(([f, a, d]) => circle(c, x + a, y + d, 5, f, 3.4, a));
    for (let i = 0; i < 9; i++) leaf(c, x + 24 + rnd(i + 14) * 68, y + 26 + rnd(i + 4) * 12, 10, 6, rnd(i + 8) * 6, ["#6f9440", "#a0803a", "#8fbf4a"][i % 3]!);
    for (let i = 0; i < 4; i++) { roundRect(c, x, y + 32 + i * 13, w, 10, 2, "#8a5a2e"); roundRect(c, x, y + 32 + i * 13, w, 6, 2, "#b27a42"); c.fillStyle = "#cf9a5c"; c.fillRect(x + 10, y + 32.5 + i * 13, w - 20, 1.4); const a = x + 16 + rnd(i + 2) * 50; line(c, [[a, y + 36 + i * 13], [a + 26, y + 36 + i * 13]], "#8a5a2e99", 1.1); }
    [0, w - 10].forEach(d => { roundRect(c, x + d, y + 6, 10, h, 2, "#7a4b26"); roundRect(c, x + d, y + 6, 4, h, 2, "#a06d3b"); for (let i = 0; i < 4; i++) circle(c, x + d + 5, y + 37 + i * 13, 1.3, "#4a2d17"); });
    [6, 34, 78, 106].forEach((d, i) => blades(c, x + d, y + h + 4, 10 + i % 2 * 3, ["#7da03e", "#6f9438", "#93b64d"]));
    if (full) { roundRect(c, x + w + 2, y + h - 28, 26, 26, 3, "#7e8b92"); circle(c, x + w + 15, y + h - 28, 14, "#4a2d17", 6); c.strokeStyle = "#a9b6bc"; c.lineWidth = 2.5; c.beginPath(); c.arc(x + w + 15, y + h - 28, 14, 3.14, 6.28); c.stroke(); }
  }

  function tool(c: Ctx, w: ToolId | "") { // Ursprung = Griff, zeigt nach oben
    if (w === "hoe") { line(c, [[0, 14], [0, -20]], "#a8763d", 4); polygon(c, "#8e9aa0", [[-3, -23], [14, -21], [15, -12], [10, -15], [-3, -17]]); }
    if (w === "can") { polygon(c, "#4b8f8c", [[-10, -8], [8, -8], [10, 10], [-12, 10]]); line(c, [[9, 5], [21, -9]], "#3c7976", 4.5); line(c, [[17, -11], [25, -6]], "#6fb3ae", 4); c.strokeStyle = "#3c7976"; c.lineWidth = 3; c.beginPath(); c.arc(-2, -9, 8, 3.14, 6.28); c.stroke(); polygon(c, "#6fb3ae", [[-10, -8], [-4, -8], [-5, 10], [-12, 10]]); }
    if (w === "seed") { roundRect(c, -10, -12, 20, 26, 2, "#fff1cf"); c.fillStyle = "#4d7a2f"; c.fillRect(-10, -12, 20, 7); circle(c, 0, 5, 5.5, "#d8325c"); leaf(c, 0, 1, 8, 4, -.3, "#5c9a34"); leaf(c, 0, 1, 8, 4, .4, "#5c9a34"); }
    if (w === "decor") { c.save(); c.translate(-2, 12); c.scale(.62, .62); decor(c, "pot", 0, 0); c.restore(); }
    if (w === "shears") { line(c, [[-7, 13], [4, -20]], "#9aa7ad", 5); line(c, [[7, 13], [-4, -20]], "#c5d0d4", 5); line(c, [[-8, 15], [-4, 3]], "#c8402c", 6); line(c, [[8, 15], [4, 3]], "#e05c42", 6); circle(c, 0, -5, 2.4, "#6d7a80"); }
  }

  function player(c: Ctx, s: Walker, w: ToolId | "", t: number) {
    const { x, y } = s, g = s.walking ? Math.sin(t * 12) : 0, d = (s.facing ?? 1) < 0 ? -1 : 1, hop = s.walking ? Math.abs(g) * 2.5 : 0;
    circle(c, x + 3, y + 1, 16, "#0003", 6);
    c.save(); c.translate(x, y - hop); c.scale(d, 1);
    roundRect(c, -9 + g * 3, -13, 8, 14 + (g > 0 ? 0 : -2), 3, "#c8402c"); roundRect(c, 2 - g * 3, -13, 8, 14 + (g < 0 ? 0 : -2), 3, "#a83220");
    roundRect(c, -11, -34, 23, 24, 7, "#3f6fa0"); roundRect(c, -11, -36, 23, 10, 5, "#f4e2b0"); roundRect(c, -7, -34, 3.5, 11, 1, "#345d87"); roundRect(c, 5, -34, 3.5, 11, 1, "#345d87"); roundRect(c, -11, -28, 7, 18, 5, "#5686b6"); roundRect(c, -3, -24, 9, 7, 2, "#345d87"); [-5, 7].forEach(q => circle(c, q, -26, 1.3, "#f6c445")); polygon(c, "#c8402c", [[-8, -37], [10, -37], [7, -32], [1, -29], [-5, -33]]);
    circle(c, 0, -44, 11, "#e9b48a"); circle(c, -5, -43, 2.6, "#d99f74", 3); const blink = (t + 1.3) % 4.1 < .13 ? .3 : 1.7; circle(c, 4, -44, 1.6, "#38220f", blink); circle(c, 9, -44, 1.5, "#38220f", blink); circle(c, 7, -40, 2.4, "#d98f6a", 1.5); circle(c, 1, -39.5, 2.4, "#f08c7a77", 1.6); line(c, [[4, -36.6], [8, -36.8]], "#a8603f", 1.3);
    circle(c, 0, -51, 19, "#c4902f", 6.5); circle(c, -1, -52, 18, "#eabf55", 5.6); circle(c, 0, -55, 10, "#eabf55", 8); [-12, -6, 7, 13].forEach(q => line(c, [[q, -52], [q * 1.25, -49]], "#cf9f3c", 1.1)); line(c, [[-6, -60], [-2, -62]], "#f9dc8f", 1.8); c.fillStyle = "#c8402c"; c.fillRect(-10, -55, 20, 3.4);
    // Arm mit Werkzeug
    const a = s.swing > 0 ? Math.sin((1 - s.swing) * 3.14) * 1.5 : 0;
    c.translate(9, -26); c.rotate(a + .15); line(c, [[-2, -2], [7, 4]], "#f4e2b0", 6); circle(c, 9, 5, 3.6, "#e9b48a"); c.translate(10, 3); c.scale(.85, .85); tool(c, w); c.restore();
  }

  function kowalke(c: Ctx, k: Chairwoman, t: number) {
    const { x, y } = k;
    if (k.resting) { // im Liegestuhl
      c.save(); c.translate(896, M.LOUNGER_Y - 12); c.rotate(-.4);
      roundRect(c, -30, -6, 48, 18, 8, "#8d6aa8"); roundRect(c, -44, -2, 18, 10, 4, "#6b4a3a"); circle(c, 26, 0, 11, "#eec3a2"); circle(c, 33, -3, 9, "#c9c4c6"); line(c, [[23, -2], [28, -2]], "#38220f", 1.8); c.restore();
      if (!k.anger) { c.fillStyle = "#fff6dd"; c.font = "700 20px 'Alegreya Sans'"; for (let i = 0; i < 3; i++) { const p = (t * .35 + i / 3) % 1; c.globalAlpha = Math.sin(p * 3.14); c.fillText("z", 908 + p * 16 + i * 3, M.LOUNGER_Y - 48 - p * 34); } c.globalAlpha = 1; }
      return;
    }
    const g = k.walking ? Math.sin(t * 8) : 0;
    circle(c, x + 3, y + 1, 16, "#0003", 6);
    c.save(); c.translate(x, y); if (k.anger) c.translate(Math.sin(t * 60) * 1.6, 0);
    roundRect(c, -8 + g * 2, -9, 7, 10, 3, "#6b4a3a"); roundRect(c, 2 - g * 2, -9, 7, 10, 3, "#573a2c");
    polygon(c, "#7f5c9b", [[-10, -36], [10, -36], [15, -6], [-15, -6]]); polygon(c, "#9d7bb8", [[-10, -36], [-3, -36], [-6, -6], [-15, -6]]);
    for (let i = 0; i < 8; i++) circle(c, -9 + i % 3 * 8, -30 + (i / 3 | 0) * 9, 1.5, "#f0dcf5");
    roundRect(c, -17, -28, 13, 17, 2, "#8a5a2a"); roundRect(c, -15, -25, 9, 13, 1, "#fffdf4"); line(c, [[-13, -21], [-8, -21]], "#999", 1.2); line(c, [[-13, -17], [-8, -17]], "#999", 1.2);
    polygon(c, "#fff6dd", [[-6, -36], [0, -29], [6, -36]]); line(c, [[9, -32], [13, -24], [4, -20]], "#7f5c9b", 5); circle(c, 3, -20, 2.8, "#eec3a2"); circle(c, 0, -54, 7, "#b3adb0"); circle(c, -2, -56, 3, "#d0cacd", 2); circle(c, 0, -45, 11.5, "#d3ced0"); circle(c, -1, -42, 9.5, "#eec3a2");
    [-6, 3].forEach(q => { c.strokeStyle = "#7d2f1d"; c.lineWidth = 1.8; c.beginPath(); c.arc(q, -43, 3.6, 0, 7); c.stroke(); circle(c, q - 1, -43, 1.2, "#38220f", t % 3.7 < .13 ? .3 : 1.3); });
    line(c, k.anger ? [[-6, -35], [-1, -37], [4, -35]] : [[-5, -36], [2, -36]], "#8a3a2c", 1.7); c.restore();
  }

  function bubble(c: Ctx, text: string, x: number, y: number, loud: boolean | undefined, from = 0, to = M.W) { // from, to: sichtbarer Ausschnitt
    c.font = "700 17px 'Alegreya Sans',sans-serif"; const z = [""]; text.split(" ").forEach(w => { const p = z[z.length - 1]; if (c.measureText(p + " " + w).width > 190) z.push(w); else z[z.length - 1] = p ? p + " " + w : w; });
    const b = Math.max(...z.map(q => c.measureText(q).width)) + 26, h = z.length * 20 + 16, l = Math.max(from + 8, Math.min(x - b + 20, to - b - 8)), o = Math.max(6, y - h - 14); x = Math.min(x, l + b - 6);
    polygon(c, "#0003", [[l + 5, o + h], [l + b, o + 6], [l + b + 3, o + h + 4], [l + 4, o + h + 4]]);
    roundRect(c, l, o, b, h, 9, loud ? "#c8402c" : "#fffdf4"); polygon(c, loud ? "#c8402c" : "#fffdf4", [[x - 22, o + h - 2], [x - 4, o + h - 2], [x - 2, o + h + 12]]);
    c.fillStyle = loud ? "#fff" : "#38220f"; c.textAlign = "left"; c.textBaseline = "middle"; z.forEach((q, i) => c.fillText(q, l + 13, o + 19 + i * 20));
  }

  /* --- Stimmung: Tageslicht, Tiere, Effekte --- */
  const LIGHT: HourSteps = [[8, [255, 238, 206]], [9.5, [255, 255, 255]], [16, [255, 255, 255]], [18, [255, 218, 172]], [20, [184, 142, 170]]];
  const glow = (c: Ctx, x: number, y: number, r: number, a: number) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,206,110,${a})`); g.addColorStop(1, "rgba(255,206,110,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
  const lightColor = (hour: number) => rgb(byHour(LIGHT, hour));
  function light(c: Ctx, hour: number, t: number) {
    if (hour < 9.5 || hour > 16) { c.globalCompositeOperation = "multiply"; c.fillStyle = lightColor(hour); c.fillRect(0, 0, M.W, M.H); }
    const e = Math.max(0, Math.min(1, (hour - 17.5) / 1.8));
    if (e) {
      const { x, y } = M.HUT; c.globalCompositeOperation = "screen"; ([[35, 101], [139, 101]] as const).forEach(([a, b]) => glow(c, x + a, y + b, 58, .5 * e)); glow(c, x + 86, y + 186, 80, .42 * e);
      BULBS.forEach(([a, b], i) => glow(c, a, b + 2, 13, e * (.55 + Math.sin(t * 1.7 + i * 2.4) * .15)));
    }
    c.globalCompositeOperation = "source-over";
    if (e > .3) for (let i = 0; i < 16; i++) { // Glühwürmchen
      const x = 30 + rnd(i + 5) * 740 + Math.sin(t * .4 + i * 3) * 26, y = 150 + rnd(i + 85) * 430 + Math.cos(t * .5 + i * 2) * 18, a = Math.max(0, Math.sin(t * 1.3 + i * 1.9)) * (e - .3) * 1.3; circle(c, x, y, 6, `rgba(240,255,140,${a * .28})`); circle(c, x, y, 1.9, `rgba(250,255,190,${a})`);
    }
  }
  function cloudShadows(c: Ctx, t: number) { // ziehen langsam über den Rasen, Himmel und Hecke bleiben frei
    c.fillStyle = "#24401a14"; ([[0, 210, 1], [620, 430, 1.25]] as const).forEach(([d, y, s], i) => { const x = (d + t * (9 + i * 3)) % 1500 - 260; c.beginPath(); ([[-80, 8, 90, 34], [0, 0, 110, 52], [90, 10, 84, 32]] as const).forEach(([a, b, r, h]) => { c.moveTo(x + (a + r) * s, y + b * s); c.ellipse(x + a * s, y + b * s, r * s, h * s, 0, 0, 7); }); c.fill(); });
  }
  function butterflies(c: Ctx, hour: number, t: number) {
    if (hour > 18) return;
    ([["#fffdf2", 330, 540], ["#f6b03c", 130, 440], ["#8fb8e8", 600, 330]] as const).forEach(([f, x0, y0], i) => {
      const s = t * .33 + i * 5, x = x0 + Math.sin(s) * 120 + Math.sin(s * 2.7) * 34, y = y0 + Math.cos(s * 1.4) * 46 + Math.sin(t * 3 + i) * 5, w = .25 + Math.abs(Math.sin(t * 9 + i)) * .75;
      circle(c, x + 2, y + 17, 5 * w + 1, "#2b140826", 2); c.save(); c.translate(x, y); c.rotate(Math.cos(s) * .4); [-1, 1].forEach(q => { circle(c, q * 4 * w, -2, 4.4 * w, f, 4.6, q * .5); circle(c, q * 3 * w, 3, 3 * w, f, 3.2); circle(c, q * 4.6 * w, -2.6, 1.3 * w, "#38220f66", 1.4); }); line(c, [[0, -4], [0, 4]], "#38220f", 1.6); c.restore();
    });
  }
  /* Teilchen: p.kind ist "leaf", "drop", "star", "dust" oder leer für Erdkrumen */
  function particle(c: Ctx, p: Particle) {
    const q = Math.min(1, p.l * 3); c.globalAlpha = q;
    if (p.kind === "leaf") leaf(c, p.x, p.y, 9, 6, p.turn + p.l * 9, p.f);
    else if (p.kind === "drop") drop(c, p.x, p.y, 3.4);
    else if (p.kind === "star") { const r = 2 + 5 * q; polygon(c, p.f, [0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * .785 + p.turn, d = k % 2 ? r * .32 : r; return [p.x + Math.cos(a) * d, p.y + Math.sin(a) * d]; })); }
    else if (p.kind === "dust") { c.globalAlpha = q * .4; circle(c, p.x, p.y, 7 - p.l * 8, p.f, 4.6 - p.l * 5); }
    else { const r = 2.2 + p.turn * .35; circle(c, p.x, p.y, r, p.f, r * .75, p.turn); }
    c.globalAlpha = 1;
  }
  /* Laubwerk neben der Karte, kachelbar */
  function foliage(c: Ctx, size: number) {
    c.fillStyle = "#2f5220"; c.fillRect(0, 0, size, size);
    for (let i = 0; i < 420; i++) { const x = rnd(i + 3) * size, y = rnd(i + 1003) * size, a = rnd(i + 2003) * 6.28, l = 15 + rnd(i + 3003) * 10; [-size, 0, size].forEach(u => [-size, 0, size].forEach(v => { if (x + u > -30 && x + u < size + 30 && y + v > -30 && y + v < size + 30) leaf(c, x + u, y + v, l, 11, a, ["#294a1c", "#355b25", "#3c662a", "#315623"][i % 4]!); })); }
  }

  /* --- große Bilder für Dialoge --- */
  function portrait(c: Ctx, st: Mood) { // mild, stern, outraged, caught; private = mild ohne Klemmbrett
    const g = c.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, "#f7cf87"); g.addColorStop(1, "#f0a36b"); c.fillStyle = g; c.fillRect(0, 0, 200, 260);
    circle(c, 158, 48, 24, "#ffe9b0"); for (let i = 0; i < 9; i++) circle(c, i * 27, 196 - rnd(i) * 14, 26, i % 2 ? "#6f9440" : "#7fa54a"); c.fillStyle = "#6f9440"; c.fillRect(0, 200, 200, 60);
    polygon(c, "#7f5c9b", [[26, 260], [40, 200], [76, 180], [124, 180], [162, 200], [176, 260]]); polygon(c, "#9d7bb8", [[26, 260], [40, 200], [76, 180], [84, 182], [62, 260]]);
    for (let i = 0; i < 14; i++) circle(c, 50 + i * 37 % 112, 206 + (i * 23) % 50, 3, "#f0dcf5");
    polygon(c, "#fff6dd", [[78, 180], [100, 204], [122, 180], [112, 170], [88, 170]]); roundRect(c, 88, 156, 24, 30, 8, "#dca887");
    circle(c, 100, 48, 25, "#b3adb0", 22); circle(c, 94, 43, 12, "#d0cacd", 9); circle(c, 100, 104, 53, "#bdb7ba", 56); circle(c, 100, 118, 43, "#eec3a2", 50);
    c.fillStyle = "#c9c3c6"; c.beginPath(); c.moveTo(52, 112); c.quadraticCurveTo(56, 60, 104, 60); c.quadraticCurveTo(146, 62, 148, 112); c.quadraticCurveTo(132, 82, 100, 80); c.quadraticCurveTo(66, 84, 52, 112); c.fill();
    line(c, [[70, 74], [98, 64]], "#e6e1e3", 3); circle(c, 57, 126, 5, "#eec3a2", 9); circle(c, 143, 126, 5, "#dca887", 9); circle(c, 57, 137, 3, "#f6c445"); circle(c, 143, 137, 3, "#f6c445");
    const m = st === "mild" || st === "private", e = st === "outraged", w = st === "caught";
    if (m || w) { circle(c, 72, 137, 9, "#f08c7a88", 6); circle(c, 128, 137, 9, "#f08c7a88", 6); }
    [82, 118].forEach((x, i) => { circle(c, x, 117, 14, "#fffdf6", 12); const s = i ? 1 : -1;
      if (m) { c.strokeStyle = "#38220f"; c.lineWidth = 3; c.beginPath(); c.arc(x, 121, 6.5, 3.5, 5.9); c.stroke(); } else circle(c, x + (w ? 6 : 0), 118, w ? 4 : 4.6, "#38220f");
      if (st === "stern") polygon(c, "#dca887", [[x - 14, 105], [x + 14, 105], [x + 13, 112], [x - 13, 112]]);
      c.strokeStyle = "#7d2f1d"; c.lineWidth = 3.6; c.beginPath(); c.ellipse(x, 117, 15.5, 13.5, 0, 0, 7); c.stroke();
      line(c, e ? [[x + s * 14, 90], [x - s * 10, 100]] : w ? [[x + s * 12, 96], [x - s * 8, 90]] : [[x - 11, 97], [x + 11, m ? 95 : 98]], "#8f888c", 5); });
    line(c, [[97, 115], [103, 115]], "#7d2f1d", 3.6); line(c, [[101, 122], [106, 136], [98, 138]], "#cf9774", 3);
    if (e) circle(c, 100, 153, 11, "#7d2f1d", 6); else line(c, m ? [[87, 150], [94, 155], [106, 155], [114, 149]] : w ? [[90, 153], [97, 150], [104, 154], [111, 151]] : [[88, 154], [112, 153]], "#a34a38", 3.6);
    if (w) drop(c, 146, 92, 6);
    if (st === "private") return;
    c.save(); c.translate(150, 226); c.rotate(-.12); roundRect(c, -28, -40, 56, 78, 4, "#8a5a2a"); roundRect(c, -23, -32, 46, 68, 2, "#fffdf4"); roundRect(c, -11, -45, 22, 11, 3, "#9aa7ad"); for (let i = 0; i < 4; i++) { line(c, [[-8, -18 + i * 13], [16, -18 + i * 13]], "#b9ac90", 2); line(c, [[-18, -19 + i * 13], [-16, -16 + i * 13], [-12, -22 + i * 13]], "#c8402c", 2); } c.restore();
  }
  /* Fundsachen, Mitte (x,y), etwa 60 × 60 groß, auf einem Häufchen Erde */
  function find(c: Ctx, kind: FindId, x: number, y: number) {
    const word = (t: string, a: number, b: number, size: number, f = "#38220f") => { c.fillStyle = f; c.font = `700 ${size}px 'Alegreya Sans',sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, a, b); };
    c.save(); c.translate(x, y); circle(c, 0, 25, 35, "#7a4b26", 10); circle(c, -2, 23, 31, "#94603b", 8); ([[-24, 24], [-12, 28], [15, 28], [25, 23]] as const).forEach(([a, b]) => circle(c, a, b, 3, "#6a3f1f", 2));
    if (kind === "button") {
      circle(c, 0, 2, 20, "#23415c"); circle(c, -1, 0, 19, "#3f6fa0"); circle(c, -1, 0, 13, "#34608c"); ([[-5, -4], [4, -4], [-5, 5], [4, 5]] as const).forEach(([a, b]) => circle(c, a, b, 2.6, "#1c3348")); line(c, [[-5, -4], [4, 5], [12, 17], [22, 15]], "#fff6dd", 1.8);
    } else if (kind === "glove") {
      ([[-13, -14, -.12], [-5, -19, -.04], [4, -19, .04], [12, -14, .12]] as const).forEach(([a, b, w]) => { c.save(); c.translate(a, b); c.rotate(w); roundRect(c, -4, -9, 8, 26, 4, "#d9a13c"); c.restore(); });
      c.save(); c.translate(17, 6); c.rotate(.75); roundRect(c, -4.5, -15, 9, 24, 4.5, "#c58c2e"); c.restore(); roundRect(c, -17, -6, 34, 22, 8, "#e0ae4a"); roundRect(c, -16, 13, 32, 11, 3, "#4d7a2f"); line(c, [[-13, 18], [13, 18]], "#8cbf5a", 2);
    } else if (kind === "gnomeHalf") { // hier die untere Hälfte, vergleiche decor
      roundRect(c, -14, -18, 28, 17, 4, "#6d4e2c"); [-14, 2].forEach(a => { roundRect(c, a, -6, 12, 24, 3, "#7f5b34"); roundRect(c, a - 3, 12, 17, 11, 5, "#38220f"); }); roundRect(c, -15, -21, 30, 6, 2, "#5b3420"); roundRect(c, -5, -22, 10, 8, 1, "#f6c445"); circle(c, 0, -21, 14, "#fffdf4", 2.5);
    } else if (kind === "marble") {
      circle(c, 0, 3, 18, "#3f8fce"); c.save(); c.beginPath(); c.arc(0, 3, 18, 0, 7); c.clip(); c.strokeStyle = "#f6c445"; c.lineWidth = 6; c.beginPath(); c.moveTo(-20, 12); c.bezierCurveTo(-6, -14, 6, 22, 20, -6); c.stroke(); c.strokeStyle = "#c8402c"; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, 20); c.bezierCurveTo(-4, -4, 8, 28, 22, 4); c.stroke(); c.restore(); circle(c, -7, -5, 5, "#ffffffcc", 3.4, -.6);
    } else if (kind === "pencil") {
      c.save(); c.rotate(-.5); polygon(c, "#eabf80", [[-26, 0], [-14, -5], [-14, 5]]); polygon(c, "#38220f", [[-26, 0], [-21, -2.2], [-21, 2.2]]); c.fillStyle = "#4d7a2f"; c.fillRect(-14, -5, 28, 10); c.fillStyle = "#6aa83d"; c.fillRect(-14, -5, 28, 3.4); polygon(c, "#eabf80", [[26, 0], [14, -5], [14, 5]]); polygon(c, "#38220f", [[26, 0], [21, -2.2], [21, 2.2]]); c.restore();
    } else if (kind === "label") {
      polygon(c, "#8a5730", [[-4, 0], [4, 0], [2, 28], [-2, 28]]); c.save(); c.rotate(-.06); roundRect(c, -31, -28, 62, 39, 3, "#b27a42"); roundRect(c, -31, -28, 62, 36, 3, "#eabf80"); word("Radieschen", 0, -20, 11); word("1962", 0, -8, 13, "#7d2f1d"); line(c, [[14, 3], [-14, 3]], "#38220f", 1.8); line(c, [[-10, 0], [-14, 3], [-10, 6]], "#38220f", 1.8); c.restore();
    } else if (kind === "seedPacket") {
      c.save(); c.rotate(.1); roundRect(c, -19, -30, 38, 52, 2, "#d9bd85"); roundRect(c, -17, -28, 34, 48, 2, "#fff6dd"); c.fillStyle = "#4d7a2f"; c.fillRect(-17, -28, 34, 10); [-7, 0, 7].forEach((a, i) => circle(c, a, 2, 7, i === 1 ? "#f0923a" : "#d9731f", 9)); leaf(c, 0, -5, 9, 5, .3, "#4d7a2f"); word("max. 4 kg", 0, 15, 7.5); c.restore();
    } else if (kind === "jar") {
      roundRect(c, -17, -20, 34, 42, 7, "#a9cfd8cc"); c.save(); c.rotate(-.12); roundRect(c, -10, -11, 20, 27, 1, "#fffdf4"); [-6, -1, 4, 9].forEach((b, i) => line(c, [[-7, b], [i === 3 ? 1 : 7, b]], "#3f5f8a", 1.4)); c.restore(); roundRect(c, -15, -28, 30, 9, 2, "#8e9aa0"); roundRect(c, -15, -28, 30, 3.5, 2, "#c3ced2"); line(c, [[-12, -13], [-12, 12]], "#ffffffaa", 3);
    } else if (kind === "key") {
      c.save(); c.rotate(-.5); line(c, [[-6, 0], [25, 0]], "#a9782a", 5); line(c, [[17, 1], [17, 9]], "#a9782a", 4); line(c, [[24, 1], [24, 11]], "#a9782a", 4); c.strokeStyle = "#c99a3c"; c.lineWidth = 5; c.beginPath(); c.arc(-14, 0, 8.5, 0, 7); c.stroke(); c.restore();
      line(c, [[-13, 8], [-17, 14]], "#7a4b26", 1.6); c.save(); c.translate(-17, 21); c.rotate(.12); roundRect(c, -15, -7, 30, 14, 2, "#fff6dd"); word("Haken", 0, 0, 9.5, "#7d2f1d"); c.restore();
    } else if (kind === "tin") {
      roundRect(c, -27, -10, 54, 31, 4, "#8f2f1f"); roundRect(c, -27, -10, 54, 12, 3, "#c8402c"); roundRect(c, -29, -17, 58, 10, 3, "#e0b34f"); roundRect(c, -29, -17, 58, 4, 2, "#f6d98a"); daisy(c, -14, 10, 5, "#fff6dd"); daisy(c, 14, 10, 5, "#fff6dd"); daisy(c, 0, 8, 6, "#fff6dd");
    } else if (kind === "fork") {
      c.save(); c.rotate(.6); line(c, [[0, -4], [0, 28]], "#8e9aa0", 5); line(c, [[-1, -4], [-1, 26]], "#dbe3e6", 1.8); roundRect(c, -7, -12, 14, 10, 4, "#a9b6bc"); [-5.5, 0, 5.5].forEach(a => line(c, [[a, -10], [a, -27]], "#a9b6bc", 2.8)); c.restore();
    } else if (kind === "coin") {
      circle(c, 1, 5, 20, "#7f898d"); circle(c, 0, 2, 20, "#c3ced2"); circle(c, 0, 2, 16.5, "#a9b6bc"); word("50", 0, 1, 17, "#4c565a"); word("1974", 0, 12, 6.5, "#4c565a"); circle(c, -9, -8, 4, "#ffffff99", 2, -.7);
    }
    c.restore();
  }
  function pumpkinImage(c: Ctx) {
    c.fillStyle = "#a9c763"; c.fillRect(0, 0, 560, 260); for (let i = 0; i < 8; i += 2) { c.fillStyle = "#9cbc56"; c.fillRect(i * 70, 0, 70, 260); }
    polygon(c, "#4e7796", [[60, 260], [96, 40], [210, 4], [360, 0], [470, 60], [510, 260]]); polygon(c, "#3e6380", [[380, 0], [470, 60], [510, 260], [450, 260]]);
    pumpkin(c, 280, 150, 118); cap(c, 280, 62, 2.3);
    ([[235, 0], [318, 0]] as const).forEach(([x]) => { circle(c, x, 138, 7, "#5b2a0a", 9); circle(c, x - 2, 134, 2.4, "#fff"); }); c.strokeStyle = "#5b2a0a"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.arc(277, 156, 22, .5, 2.6); c.stroke();
    c.save(); c.translate(400, 212); c.rotate(-.07); roundRect(c, -52, -22, 104, 42, 3, "#fffdf4"); c.fillStyle = "#7d2f1d"; c.font = "700 30px 'Grenze Gotisch',serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Günther", 0, 0); c.restore();
    polygon(c, "#dba866", [[0, 0], [62, 0], [40, 260], [0, 260]]); polygon(c, "#b57a3c", [[62, 0], [74, 0], [52, 260], [40, 260]]); polygon(c, "#eabf80", [[560, 0], [506, 0], [506, 260], [560, 260]]); polygon(c, "#b57a3c", [[498, 0], [506, 0], [506, 260], [498, 260]]);
  }
  return { sky, ground, field, bedShade, light, lightColor, cloudShadows, butterflies, particle, foliage, plant, drop, pennant, lawnSpot, decor, hedge, hedgeTop, fence, neighbor, hut, compost, tool, player, kowalke, bubble, portrait, find, pumpkin, cap, dandelion, pumpkinImage, circle, rnd, roundRect, line, polygon, leaf, blades, daisy };
})();
