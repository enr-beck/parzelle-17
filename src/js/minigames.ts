/* Mini-Games: gemeinsame Bühne und die beiden Spiele „Hecke nach Augenmaß“ und „Stempel setzen“.
   Ein Spiel hat step(dt, input), draw(c), finished und deviation (0 = perfekt). Es kennt weder Spielstand noch Dialoge,
   die Auswertung steht in game.ts, die Grenzen und Boni unter MINIGAMES in balance.ts. */
import { Draw } from "./graphics.ts";
import { UI } from "./language.ts";

type Ctx = CanvasRenderingContext2D;
/* dx, dy: seit dem letzten Mal gezogen, keyX, keyY: gehaltene Richtungstasten (-1 bis 1), pressed: gedrückt */
interface Input { dx: number; dy: number; keyX: number; keyY: number; pressed: boolean }
export interface GameModel { readonly finished: boolean; readonly deviation: number; step(dt: number, input: Input): void; draw(c: Ctx): void }
export interface HedgeModel extends GameModel { readonly shears: { x: number; y: number; goal: number } }
export interface Stage { canvas: HTMLCanvasElement; model: GameModel; steered?: boolean; press(): void; tick(dt: number, keyX: number, keyY: number): void }

export const STAGE = { W: 600, H: 250 };
const RESULT_PAUSE = .8; // Sekunden, in denen das Ergebnis stehen bleibt
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

/* Zeichnet das Spiel und sammelt Eingaben. Gezogen wird relativ, damit der Finger nichts verdeckt.
   tick() kommt aus der Bildschleife, keyX und keyY sind die gehaltenen Richtungstasten. */
export function createStage(model: GameModel, { label, onEnd, onResult }: { label: string; onEnd: () => void; onResult: (deviation: number) => void }): Stage {
  const canvas = document.createElement("canvas"), c = canvas.getContext("2d")!, r = 2; canvas.width = STAGE.W * r; canvas.height = STAGE.H * r;
  canvas.className = "game"; canvas.tabIndex = 0; canvas.setAttribute("role", "img"); canvas.setAttribute("aria-label", label);
  let last: { id: number; x: number; y: number } | null = null, dx = 0, dy = 0, pressed = false, pause = RESULT_PAUSE, ended = false, reported = false;
  canvas.addEventListener("pointerdown", e => { if (last) return; last = { id: e.pointerId, x: e.clientX, y: e.clientY }; pressed = true; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* Zeiger ist schon wieder weg */ } });
  canvas.addEventListener("pointermove", e => { if (last?.id !== e.pointerId) return; const f = STAGE.W / canvas.getBoundingClientRect().width; dx += (e.clientX - last.x) * f; dy += (e.clientY - last.y) * f; last.x = e.clientX; last.y = e.clientY; });
  (["pointerup", "pointercancel"] as const).forEach(n => canvas.addEventListener(n, e => { if (last?.id === e.pointerId) last = null; }));
  const draw = () => { c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, STAGE.W, STAGE.H); model.draw(c); };
  draw();
  return {
    canvas, model, press() { pressed = true; },
    tick(dt, keyX, keyY) {
      if (reported) return;
      if (!model.finished) { model.step(dt, { dx, dy, keyX, keyY, pressed }); dx = dy = 0; pressed = false; }
      draw();
      if (model.finished && !ended) { ended = true; onEnd(); } else if (ended && (pause -= dt) <= 0) { reported = true; onResult(model.deviation); }
    },
  };
}

/* ---------- Hecke nach Augenmaß ---------- */
/* Die Schere wandert beim Ziehen von selbst nach oben und unten, abhängig vom Ort und nicht von der Zeit: Wer langsam zieht, hat keinen Nachteil. */
const HEDGE = { FROM: 34, TO: 566, GOAL: 118, STRING_TO: 170, SPEED: 130, KEY_SPEED: 85, KEY_STEER: 75 };
export function hedgeGame(random = Math.random): HedgeModel {
  const H = HEDGE, phase = [random() * 6.28, random() * 6.28] as const, knots = [.34, .68].map(q => ({ x: H.FROM + (H.TO - H.FROM) * (q + random() * .14), h: (12 + random() * 6) * (random() < .5 ? -1 : 1) }));
  const waves = (x: number) => 24 * Math.sin(x / 62 + phase[0]) + 10 * Math.sin(x / 27 + phase[1]), drift = (x: number) => waves(x) - waves(H.FROM) + knots.reduce((a, k) => a + k.h * clamp((x - k.x) / 16, 0, 1), 0);
  const cut: number[] = [], tufts = Array.from({ length: 58 }, (_, i) => ({ x: i * 10.6, h: random() })), leaves = Array.from({ length: 330 }, () => [random() * STAGE.W, random(), random()] as const);
  let x = H.FROM, aim = x, steer = 0, y = H.GOAL, snip = 0;
  const heightAt = (q: number) => cut[clamp(Math.round(q - H.FROM), 0, cut.length - 1)] ?? H.GOAL;
  return {
    get finished() { return x >= H.TO; }, get deviation() { return cut.reduce((a, q) => a + Math.abs(q - H.GOAL), 0) / Math.max(1, cut.length); }, get shears() { return { x, y, goal: H.GOAL }; },
    step(dt, { dx, dy, keyX, keyY }) {
      aim = clamp(aim + dx, x, Math.min(H.TO, x + 60)); if (keyX > 0) aim = Math.max(aim, x + H.KEY_SPEED * dt);
      steer = clamp(steer + dy + keyY * H.KEY_STEER * dt, -110, 110);
      const from = x, fromY = y; x = Math.min(aim, x + H.SPEED * dt); y = clamp(H.GOAL + steer + drift(x), 50, 215); snip += x - from;
      for (let q = H.FROM + cut.length; q <= x; q++) cut.push(x > from ? fromY + (y - fromY) * (q - from) / (x - from) : y);
    },
    draw(c) {
      const sky = c.createLinearGradient(0, 0, 0, 160), W = STAGE.W, B = STAGE.H; sky.addColorStop(0, "#bfe3ee"); sky.addColorStop(1, "#f3f0cf"); c.fillStyle = sky; c.fillRect(0, 0, W, B);
      // Laub: links der Schere auf Schnitthöhe, rechts davon struppig
      const g = c.createLinearGradient(0, 90, 0, B); g.addColorStop(0, "#5c8e3a"); g.addColorStop(.5, "#3f6a2b"); g.addColorStop(1, "#27481c"); c.fillStyle = g;
      const edge = (q: number) => q < H.FROM ? H.GOAL : q <= x ? heightAt(q) : 74; c.beginPath(); c.moveTo(0, B); for (let q = 0; q <= W; q += 2) c.lineTo(q, edge(q)); c.lineTo(W, B); c.fill();
      tufts.forEach(({ x: q, h }) => { if (q <= x) return; const s = 9 + h * 9; c.fillStyle = h > .5 ? "#6b9f43" : "#7bb04c"; c.beginPath(); c.ellipse(q, 76 - h * 8, 9, s, (h - .5) * .8, 0, 7); c.fill(); });
      leaves.forEach(([q, h, t]) => { const top = edge(q) + 8, v = top + h * (B - top); c.fillStyle = ["#6b9f43", "#4d7d32", "#88bd56", "#355b25"][t * 4 | 0]!; c.globalAlpha = 1 - h * .5; c.beginPath(); c.ellipse(q, v, 6, 3, t * 6, 0, 7); c.fill(); }); c.globalAlpha = 1;
      if (cut.length > 1) { c.strokeStyle = "#a9d877"; c.lineWidth = 4; c.lineJoin = "round"; c.beginPath(); cut.forEach((v, i) => c.lineTo(H.FROM + i, v)); c.stroke(); }
      // Pfosten mit Marke. Die Schnur reicht nur ein Stück, der Rest ist Augenmaß. Am Ende wird sie ganz gespannt
      [16, W - 16].forEach(q => { c.fillStyle = "#c8402c"; c.fillRect(q - 5, 60, 10, B - 60); c.fillStyle = "#fff1cf"; [84, 134, 184].forEach(v => c.fillRect(q - 5, v, 10, 18)); c.fillStyle = "#38220f"; c.fillRect(q - 9, H.GOAL - 2, 18, 4); });
      const end = this.finished ? W - 16 : H.STRING_TO; c.lineWidth = 3; c.strokeStyle = "#b02c1a"; c.beginPath(); c.moveTo(16, H.GOAL); c.lineTo(end, H.GOAL); c.stroke(); c.setLineDash([8, 8]); c.strokeStyle = "#fffdf4"; c.stroke(); c.setLineDash([]);
      if (this.finished) return level(c, W / 2, H.GOAL, cut);
      c.save(); c.translate(x + 2, y); c.rotate(Math.PI / 2); c.scale(1.75, 1.75 * (1 + .1 * Math.sin(snip / 5))); Draw.tool(c, "shears"); c.restore();
    },
  };
}
function level(c: Ctx, x: number, y: number, cut: number[]) { // Frau Kowalkes Wasserwaage. Die Blase zeigt, zu welcher Seite die Kante hängt
  const half = cut.length >> 1, mean = (l: number[]) => l.reduce((a, b) => a + b, 0) / l.length, tilt = clamp((mean(cut.slice(half)) - mean(cut.slice(0, half))) * -1.2, -22, 22); // Blase steigt zur höheren Seite
  c.fillStyle = "#0003"; c.fillRect(x - 88, y - 26, 180, 28); c.fillStyle = "#f6c445"; c.fillRect(x - 90, y - 30, 180, 28); c.fillStyle = "#b88428"; c.fillRect(x - 90, y - 6, 180, 4);
  c.fillStyle = "#d9f07a"; c.beginPath(); c.roundRect(x - 36, y - 25, 72, 16, 8); c.fill(); c.fillStyle = "#ffffffd9"; c.beginPath(); c.ellipse(x + tilt, y - 17, 11, 6, 0, 0, 7); c.fill();
  c.strokeStyle = "#38220f"; c.lineWidth = 2; [-13, 13].forEach(q => { c.beginPath(); c.moveTo(x + q, y - 25); c.lineTo(x + q, y - 9); c.stroke(); });
}

/* ---------- Stempel setzen ---------- */
/* Der Stempel schwebt in einer liegenden Acht über dem Kästchen und kommt zweimal je Runde genau über die Mitte. */
const STAMP = { X: 390, Y: 138, SWAY_X: 120, SWAY_Y: 42, TEMPO: 1.45 };
export function stampGame(random = Math.random): GameModel {
  const S = STAMP; let t = .8 + random() * 1.2, finished = false; // nie direkt über der Mitte beginnen
  const at = () => [S.X + S.SWAY_X * Math.sin(t * S.TEMPO), S.Y + S.SWAY_Y * Math.sin(2 * t * S.TEMPO)] as const;
  return {
    get finished() { return finished; }, get deviation() { const [x, y] = at(); return Math.hypot(x - S.X, y - S.Y); },
    step(dt, { pressed }) { if (pressed) finished = true; else t += dt; },
    draw(c) {
      const [x, y] = at(), T = UI.games.stamp, box = (w: number, h: number) => { c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 6); };
      c.fillStyle = "#e3cc9a"; c.fillRect(0, 0, STAGE.W, STAGE.H); c.fillStyle = "#fffdf4"; c.fillRect(14, 12, STAGE.W - 28, STAGE.H);
      c.fillStyle = "#7d2f1d"; c.textAlign = "left"; c.textBaseline = "middle"; c.font = "700 26px 'Grenze Gotisch',serif"; c.fillText(T.form, 34, 40);
      c.fillStyle = "#cdb27c"; [84, 110, 136, 162, 188, 214].forEach((v, i) => c.fillRect(34, v, 150 - i * 37 % 60, 5));
      c.save(); c.translate(S.X, S.Y); c.strokeStyle = "#38220f"; c.lineWidth = 2.5; box(170, 78); c.stroke(); c.setLineDash([5, 5]); c.lineWidth = 1.5; c.strokeStyle = "#b99a63"; c.beginPath(); c.moveTo(-85, 0); c.lineTo(85, 0); c.moveTo(0, -39); c.lineTo(0, 39); c.stroke(); c.setLineDash([]); c.restore();
      c.fillStyle = "#6d4e2c"; c.textAlign = "center"; c.font = "400 18px 'Alegreya Sans',sans-serif"; c.fillText(T.here, S.X, S.Y + 58);
      c.save(); c.translate(x, y); c.strokeStyle = c.fillStyle = "#b02c1a";
      if (finished) { c.lineWidth = 4; c.globalAlpha = .9; box(154, 62); c.stroke(); c.lineWidth = 1.5; box(144, 52); c.stroke(); c.font = "700 27px 'Grenze Gotisch',serif"; c.fillText(T.imprint, 0, 1, 132); c.restore(); return; }
      c.lineWidth = 2; c.globalAlpha = .13; box(154, 62); c.fill(); c.globalAlpha = 1; c.stroke(); c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill();
      c.translate(0, -34); c.fillStyle = "#5b3420"; c.beginPath(); c.roundRect(-46, 0, 92, 15, 4); c.fill(); c.fillStyle = "#a8763d"; c.beginPath(); c.roundRect(-9, -30, 18, 32, 5); c.fill(); c.fillStyle = "#c58c4b"; c.beginPath(); c.arc(0, -34, 16, 0, 7); c.fill(); c.fillStyle = "#ffffff44"; c.beginPath(); c.arc(-5, -39, 5, 0, 7); c.fill(); c.restore();
    },
  };
}

/* perfekt, brauchbar oder daneben: names von gut nach schlecht, limits aus balance.ts */
export const gradeOf = <T extends string>(deviation: number, { NEAT, FAIR }: { NEAT: number; FAIR: number }, names: [good: T, fair: T, bad: T]) => names[deviation <= NEAT ? 0 : deviation <= FAIR ? 1 : 2];
