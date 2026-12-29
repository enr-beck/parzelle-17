/* Mini-Games: gemeinsame Bühne und die Spiele „Hecke nach Augenmaß“, „Stempel setzen“, „Wurzel ziehen“ und „Günther wiegen“.
   Ein Spiel hat step(dt, input), draw(c), finished und deviation (0 = perfekt). Es kennt weder Spielstand noch Dialoge,
   die Auswertung steht in game.ts, die Grenzen und Boni unter MINIGAMES in balance.ts. */
import { Draw } from "./graphics.ts";
import { UI } from "./language.ts";

type Ctx = CanvasRenderingContext2D;
/* dx, dy: seit dem letzten Mal gezogen, keyX, keyY: gehaltene Richtungstasten (-1 bis 1), pressed: gedrückt, held: Finger oder Maustaste liegt noch auf */
interface Input { dx: number; dy: number; keyX: number; keyY: number; pressed: boolean; held: boolean }
export interface GameModel { readonly finished: boolean; readonly deviation: number; step(dt: number, input: Input): void; draw(c: Ctx): void }
export interface HedgeModel extends GameModel { readonly shears: { x: number; y: number; goal: number } }
export interface RootModel extends GameModel { readonly root: { out: number; force: number; limit: number; torn: boolean } }
export interface ScaleModel<K extends string = string> extends GameModel { readonly moves: number; readonly placed: K[]; readonly balance: number; toggle(id: K): void }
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
      if (!model.finished) { model.step(dt, { dx, dy, keyX, keyY, pressed, held: !!last }); dx = dy = 0; pressed = false; }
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

/* ---------- Wurzel ziehen ---------- */
/* force bleibt, solange der Finger liegt, sonst lässt sie nach. Wo die Wurzel sich festhält, sinkt die Grenze. Das hängt vom Ort ab und nicht von der Zeit: Wer langsam zieht, hat keinen Nachteil. */
const ROOT = { X: 270, GROUND: 148, LENGTH: 86, GRIP: 22, LIMIT: 82, SPEED: .0032, PULL: .7, KEY_PULL: 42, RELAX: 60, KEY_RELAX: 130, PATIENCE: .45 };
export function rootGame(random = Math.random): RootModel {
  const R = ROOT, knots = [.2, .47, .74].map(q => ({ at: q + random() * .1, depth: 32 + random() * 12, side: random() < .5 ? -1 : 1 })), phase = random() * 6.28;
  const stones = Array.from({ length: 26 }, () => [random() * STAGE.W, R.GROUND + 16 + random() * (STAGE.H - R.GROUND - 22), 3 + random() * 6] as const);
  let out = 0, force = 0, strain = 0, torn = false;
  const limit = () => R.LIMIT - knots.reduce((a, k) => a + k.depth * Math.max(0, 1 - Math.abs(out - k.at) / .09), 0);
  const rootX = (q: number) => 9 * Math.sin(q * 7 + phase) * q; // q = 0 oben, 1 an der Spitze
  return {
    get finished() { return torn || out >= 1; }, get deviation() { return torn ? Math.max(1, (1 - out) * 100) : 0; }, get root() { return { out, force, limit: limit(), torn }; },
    step(dt, { dy, keyY, held }) {
      force -= dy * R.PULL; if (keyY < 0) force += R.KEY_PULL * dt; else if (keyY > 0) force -= R.KEY_RELAX * dt; else if (!held) force -= R.RELAX * dt;
      force = clamp(force, 0, 100); const over = force - limit(); strain = Math.max(0, strain + (over > 0 ? dt * (1 + over / 20) : -2 * dt));
      if (strain > R.PATIENCE) torn = true; else out = Math.min(1, out + Math.max(0, force - R.GRIP) * R.SPEED * dt);
    },
    draw(c) {
      const W = STAGE.W, B = STAGE.H, G = R.GROUND, lift = out * R.LENGTH, tense = clamp(strain / R.PATIENCE, 0, 1), sky = c.createLinearGradient(0, 0, 0, G); sky.addColorStop(0, "#bfe3ee"); sky.addColorStop(1, "#f3f0cf"); c.fillStyle = sky; c.fillRect(0, 0, W, G);
      const soil = c.createLinearGradient(0, G, 0, B); soil.addColorStop(0, "#94603b"); soil.addColorStop(1, "#5b3a22"); c.fillStyle = soil; c.fillRect(0, G, W, B - G); stones.forEach(([x, y, s], i) => Draw.circle(c, x, y, s, i % 3 ? "#7a4b26" : "#b08a63", s * .6));
      c.fillStyle = "#3f2816"; c.beginPath(); c.ellipse(R.X, G + 2, 26, 7, 0, 0, 7); c.fill(); // das Loch
      const part = (from: number, to: number, up: number) => { // Stück der Wurzel, up = so weit schon gehoben
        const n = 18; for (let i = 0; i < n; i++) { const a = from + (to - from) * i / n, b = from + (to - from) * (i + 1) / n; Draw.line(c, [[R.X + rootX(a), G + a * R.LENGTH - up], [R.X + rootX(b), G + b * R.LENGTH - up]], tense > .05 ? `rgb(${232 - tense * 20},${205 - tense * 120},${160 - tense * 110})` : "#e8cda0", 13 * (1 - b * .75)); }
        knots.filter(k => k.at >= from && k.at < to).forEach(k => { const x = R.X + rootX(k.at), y = G + k.at * R.LENGTH - up; Draw.line(c, [[x, y], [x + k.side * 17, y + 9], [x + k.side * 27, y + 21]], "#dcbc8a", 3.6); });
      };
      if (torn) { part(.12, 1, lift); const y = Math.max(64, G - lift - 30); c.save(); c.translate(R.X + 62, y); c.rotate(.5); Draw.line(c, [[0, 0], [2, 13]], "#e8cda0", 11); Draw.dandelion(c, 0, 0, 1.25); c.restore(); }
      else { part(0, 1, lift); Draw.dandelion(c, R.X, G - lift, 1.35 + tense * .06); }
      for (let x = 6; x < W; x += 13) if (Math.abs(x - R.X) > 30) Draw.line(c, [[x, G + 3], [x + Math.sin(x) * 4, G - 7 - Math.abs(Math.sin(x * 3)) * 7]], x % 2 ? "#6b9f43" : "#4d7d32", 2.6);
      // Kraftmesser: grün bis zur Grenze, darüber rot
      const x = 508, top = 26, h = 196, at = (f: number) => top + h * (1 - f / 100); Draw.roundRect(c, x - 9, top - 9, 48, h + 18, 8, "#5b3420"); c.fillStyle = "#c8402c"; c.fillRect(x, top, 30, h); c.fillStyle = "#7ca04a"; c.fillRect(x, at(limit()), 30, at(0) - at(limit()));
      c.fillStyle = "#d9bd85"; c.fillRect(x, at(R.GRIP), 30, at(0) - at(R.GRIP)); c.fillStyle = "#fffdf4"; c.fillRect(x, at(limit()) - 2, 30, 4); Draw.polygon(c, "#fffdf4", [[x - 22, at(force) - 11], [x + 4, at(force)], [x - 22, at(force) + 11]]); Draw.line(c, [[x, at(force)], [x + 30, at(force)]], "#38220f", 3);
    },
  };
}

/* ---------- Günther wiegen ---------- */
/* Günther wiegt so viel wie drei oder vier der Gewichte zusammen, es geht also immer genau auf. Abgelesen wird erst, wenn der Balken ruht. */
const SCALE = { X: 300, Y: 50, ARM: 172, DROP: 112, FULL: 14, MAX: .2, EASE: 5 }; // ab FULL Unterschied schlägt der Balken ganz aus (MAX, Bogenmaß)
export function scaleGame<K extends string>(weights: Record<K, number>, moves: number, random = Math.random): ScaleModel<K> {
  const S = SCALE, ids = Object.keys(weights) as K[], secret = ids.map(id => [random(), id] as const).sort((a, b) => a[0] - b[0]).slice(0, random() < .5 ? 3 : 4).reduce((a, [, id]) => a + weights[id], 0);
  const placed = new Set<K>(), balance = () => secret - [...placed].reduce((a, id) => a + weights[id], 0), goal = () => clamp(balance() / S.FULL, -1, 1) * S.MAX; let tilt = goal(), reading = false, finished = false;
  return {
    get finished() { return finished; }, get deviation() { return Math.abs(balance()); }, get moves() { return moves; }, get placed() { return ids.filter(id => placed.has(id)); }, get balance() { return balance(); }, // balance > 0: Günther ist schwerer
    toggle(id) { if (reading || !moves) return; moves--; if (!placed.delete(id)) placed.add(id); },
    step(dt, { pressed }) { if (pressed) reading = true; tilt += (goal() - tilt) * (1 - Math.exp(-dt * S.EASE)); if (reading && Math.abs(goal() - tilt) < .003) finished = true; },
    draw(c) {
      const W = STAGE.W, B = STAGE.H; c.fillStyle = "#a9c763"; c.fillRect(0, 0, W, B); for (let i = 0; i < 9; i += 2) { c.fillStyle = "#9cbc56"; c.fillRect(i * 70, 0, 70, B); }
      const end = (side: -1 | 1) => [S.X + side * S.ARM * Math.cos(tilt), S.Y - side * S.ARM * Math.sin(tilt)] as const, [lx, ly] = end(-1), [rx, ry] = end(1);
      Draw.circle(c, S.X, B - 14, 92, "#0002", 12); Draw.roundRect(c, S.X - 56, B - 30, 112, 16, 5, "#5b3420"); Draw.polygon(c, "#8a5a2e", [[S.X - 9, S.Y], [S.X + 9, S.Y], [S.X + 15, B - 28], [S.X - 15, B - 28]]);
      // Skala mit Zeiger: Mitte heißt ausgeglichen
      const Z = S.Y + 34; c.fillStyle = "#fffdf4"; c.strokeStyle = "#38220f"; c.lineWidth = 2.5; c.beginPath(); c.arc(S.X, Z, 48, .35, 2.79); c.closePath(); c.fill(); c.stroke(); c.lineWidth = 2; for (let i = -4; i <= 4; i++) { const a = Math.PI / 2 + i * .22, r = i ? 40 : 35; Draw.line(c, [[S.X + Math.cos(a) * r, Z + Math.sin(a) * r], [S.X + Math.cos(a) * 45, Z + Math.sin(a) * 45]], i ? "#6d4e2c" : "#4d7a2f", i ? 2 : 5); }
      const a = Math.PI / 2 + tilt / S.MAX * .88; Draw.line(c, [[S.X, Z - 8], [S.X + Math.cos(a) * 38, Z + Math.sin(a) * 38]], "#c8402c", 3.5);
      [[lx, ly], [rx, ry]].forEach(([x, y]) => { [-74, 74].forEach(q => Draw.line(c, [[x!, y!], [x! + q, y! + S.DROP]], "#6d4e2c", 2)); });
      Draw.pumpkin(c, lx, ly + S.DROP - 31, 30); Draw.cap(c, lx, ly + S.DROP - 54, .8); [-9, 9].forEach(q => Draw.circle(c, lx + q, ly + S.DROP - 34, 2.4, "#5b2a0a")); c.strokeStyle = "#5b2a0a"; c.lineWidth = 2; c.beginPath(); c.arc(lx, ly + S.DROP - 29, 6, .5, 2.6); c.stroke();
      ids.forEach((id, i) => { if (placed.has(id)) weight(c, id, rx - 62 + i * 25, ry + S.DROP); });
      [[lx, ly], [rx, ry]].forEach(([x, y]) => { Draw.roundRect(c, x! - 82, y! + S.DROP, 164, 9, 4, "#b88428"); Draw.roundRect(c, x! - 82, y! + S.DROP, 164, 4, 2, "#f6c445"); });
      Draw.line(c, [[lx, ly], [rx, ry]], "#5b3420", 11); Draw.line(c, [[lx, ly - 2], [rx, ry - 2]], "#a8763d", 5); [[lx, ly], [S.X, S.Y], [rx, ry]].forEach(([x, y]) => Draw.circle(c, x!, y!, 7, "#f6c445"));
    },
  };
}
function weight(c: Ctx, id: string, x: number, y: number) { // steht mit der Unterkante auf y
  c.save(); c.translate(x, y);
  if (id === "bylaws") { Draw.roundRect(c, -14, -46, 28, 46, 3, "#7d2f1d"); c.fillStyle = "#fff1cf"; c.fillRect(-10, -43, 21, 5); c.fillStyle = "#f6c445"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 22px 'Grenze Gotisch',serif"; c.fillText("§", 0, -19); }
  else if (id === "amendments") { [-2, 1, -1].forEach((q, i) => { c.save(); c.translate(q, -4 - i * 5); c.rotate(q * .05); Draw.roundRect(c, -12, -5, 24, 7, 1, i % 2 ? "#fff1cf" : "#fffdf4"); Draw.line(c, [[-8, -2], [6, -2]], "#b99a63", 1.2); c.restore(); }); }
  else if (id === "fullCan" || id === "emptyCan") { const full = id === "fullCan", s = full ? 1.15 : .85; c.scale(s, s); c.translate(-2, -10); Draw.tool(c, "can"); if (full) Draw.drop(c, 25, 1, 5); }
  else { const s = id === "gnome" ? .8 : .56; c.scale(s, s); Draw.roundRect(c, -12, -4, 24, 4, 2, "#5b3420"); Draw.decor(c, "gnome", 0, 0); }
  c.restore();
}

/* perfekt, brauchbar oder daneben: names von gut nach schlecht, limits aus balance.ts */
export const gradeOf = <T extends string>(deviation: number, { NEAT, FAIR }: { NEAT: number; FAIR: number }, names: [good: T, fair: T, bad: T]) => names[deviation <= NEAT ? 0 : deviation <= FAIR ? 1 : 2];
