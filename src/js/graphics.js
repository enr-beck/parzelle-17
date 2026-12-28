/* Zeichnen: alles Vektor, Licht von links oben. Logische Kartengröße 960 × 600. */
export const MAP = {
  W: 960, H: 600, TILE: 60, COLS: 8, ROWS: 6, GX: 250, GY: 156,
  FENCE_X: 800, HEDGE_Y: 108, GAP_Y: 520, LOUNGER_Y: 270,
  HUT: { x: 28, y: 96, w: 172, h: 160, tx: 114, ty: 282 },
  COMPOST: { x: 52, y: 412, w: 116, h: 84, tx: 110, ty: 522 },
  // Plätze für Dekoration auf dem Rasen (nur Saison): Reihe unter dem Beet, dann links
  LAWN: [280, 340, 400, 460, 520, 580, 640, 700].map(x => [x, 562]).concat([[40, 320], [40, 380], [214, 432], [214, 492], [90, 562], [150, 562]]),
};
export const Draw = (() => {
  const M = MAP;
  // fester Zufall, damit der Garten nicht flackert
  const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const circle = (c, x, y, r, f, ry = r, rotation = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, ry, rotation, 0, 7); c.fill(); };
  const roundRect = (c, x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  const line = (c, pts, f, w) => { c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
  const polygon = (c, f, pts) => { c.fillStyle = f; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
  const leaf = (c, x, y, l, w, rotation, f) => { c.save(); c.translate(x, y); c.rotate(rotation); c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w, -l / 2, 0, -l); c.quadraticCurveTo(-w, -l / 2, 0, 0); c.fill(); c.restore(); };

  function ground(c) {
    c.fillStyle = "#93b34c"; c.fillRect(0, 0, M.W, M.H);
    for (let i = 0; i < 40; i++) circle(c, rnd(i) * 800, 110 + rnd(i + 50) * 490, 26 + rnd(i + 90) * 46, i % 2 ? "#9dbd54" : "#89aa46", 14 + rnd(i + 9) * 16);
    for (let i = 0; i < 190; i++) { const x = rnd(i + 200) * 790, y = 118 + rnd(i + 500) * 478; line(c, [[x - 3, y - 6], [x, y], [x + 3, y - 7]], "#779a3b", 1.6); }
    for (let i = 0; i < 34; i++) { const x = rnd(i + 700) * 790, y = 520 + rnd(i + 800) * 75; circle(c, x, y, 3.4, i % 3 ? "#fff3d6" : "#f6c445"); circle(c, x, y, 1.4, "#e08a2e"); }
    // Nachbargrundstück: penibel gestreifter Rasen
    for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#a9c763" : "#9cbc56"; c.fillRect(M.FENCE_X, i * 50, 170, 50); }
    // Trittplatten
    [[114, 290], [140, 322], [178, 346], [218, 362], [110, 350], [104, 384], [230, 322]].forEach(([x, y], i) => { circle(c, x + 2, y + 4, 19, "#6f8c37", 11); circle(c, x, y, 19, i % 2 ? "#d9c39a" : "#cfb78b", 11); circle(c, x - 4, y - 3, 9, "#e6d4b0", 4); });
    // Beetrahmen
    roundRect(c, M.GX - 10, M.GY - 8, M.COLS * M.TILE + 20, M.ROWS * M.TILE + 20, 8, "#7c9c3c");
    roundRect(c, M.GX - 8, M.GY - 8, M.COLS * M.TILE + 16, M.ROWS * M.TILE + 16, 8, "#a9793f");
  }

  function field(c, f, i) {
    const x = M.GX + i % M.COLS * M.TILE, y = M.GY + (i / M.COLS | 0) * M.TILE, T = M.TILE;
    if (f.soil === "wild" || f.soil === "thorns") {
      c.fillStyle = (i + (i / M.COLS | 0)) % 2 ? "#7f9f3f" : "#87a845"; c.fillRect(x, y, T, T);
      for (let k = 0; k < 6; k++) { const a = x + 8 + rnd(i * 9 + k) * 44, b = y + 16 + rnd(i * 7 + k + 40) * 40; line(c, [[a - 5, b - 9], [a, b], [a + 1, b - 13], [a, b], [a + 6, b - 8]], k % 2 ? "#5f8230" : "#a8c25a", 2); }
      if (rnd(i + 70) > .72) { circle(c, x + 42, y + 18, 4.5, "#f8d54e"); circle(c, x + 42, y + 18, 2, "#e29b28"); }
      if (f.soil === "thorns") {
        circle(c, x + 31, y + 44, 23, "#56702c", 9); 
        line(c, [[x + 10, y + 46], [x + 17, y + 22], [x + 33, y + 15], [x + 49, y + 32], [x + 53, y + 46]], "#7c4a36", 3.5);
        line(c, [[x + 18, y + 48], [x + 30, y + 28], [x + 44, y + 20]], "#94573d", 3);
        [[16, 25], [26, 16], [39, 21], [49, 33], [29, 32], [20, 40], [42, 41]].forEach(([a, b], k) => { leaf(c, x + a, y + b + 6, 14, 8, k * .9, k % 2 ? "#4c6e2a" : "#648a35"); });
        [[24, 28], [41, 30], [33, 40]].forEach(([a, b]) => { circle(c, x + a, y + b, 3.6, "#4a2347"); circle(c, x + a - 1, y + b - 1, 1.2, "#a57ba0"); });
      }
      return;
    }
    const wet = f.wet;
    c.fillStyle = wet ? "#6b4124" : "#a8703d"; c.fillRect(x, y, T, T);
    for (let k = 0; k < 4; k++) { roundRect(c, x + 4, y + 6 + k * 14, T - 8, 7, 3.5, wet ? "#7d4f2e" : "#bd8550"); roundRect(c, x + 4, y + 11 + k * 14, T - 8, 3, 1.5, wet ? "#52301a" : "#8b5a2e"); }
    c.strokeStyle = wet ? "#57331b" : "#946034"; c.lineWidth = 1.5; c.strokeRect(x + .7, y + .7, T - 1.4, T - 1.4);
    if (f.fertilized) for (let k = 0; k < 7; k++) circle(c, x + 8 + rnd(i + k * 5) * 44, y + 8 + rnd(i * 3 + k) * 44, 2.4, "#3a2412");
  }

  // Pflanze, Fußpunkt (x,y), reife 0..1
  function plant(c, crop, r, x, y, t = 0) {
    r = Math.min(r, 1); const w = Math.sin(t * 1.6 + x) * .05, ripe = r >= 1;
    if (r <= 0) { [-12, 0, 12].forEach(d => { circle(c, x + d, y - 6, 3.4, "#7a4b26", 2.4); circle(c, x + d, y - 7.5, 2, "#f0dca4", 1.4); }); return; }
    circle(c, x + 4, y + 1, 10 + r * 12, "#3b200f55", 4 + r * 3);
    c.save(); c.translate(x, y); c.rotate(w);
    if (crop === "radish") {
      const n = ripe ? [-15, 0, 15] : [-12, 0, 12];
      n.forEach((d, k) => { const h = 9 + r * 15, o = k === 1 ? 5 : 0;
        if (ripe) { circle(c, d, -5 + o, 8, "#d8325c", 7.5); circle(c, d - 2.5, -8 + o, 2.6, "#ff93ab"); }
        [-.5, 0, .5].forEach(a => leaf(c, d, -8 + o, h, 7, a, a ? "#5c9a34" : "#79b843")); });
    } else if (crop === "lettuce") {
      const R = 8 + r * 15;
      for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28; circle(c, Math.cos(a) * R * .68, -R * .62 + Math.sin(a) * R * .42, R * .52, k % 2 ? "#6fae3c" : "#82c14a", R * .42, a); }
      for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + .4; circle(c, Math.cos(a) * R * .33, -R * .74 + Math.sin(a) * R * .2, R * .38, k % 2 ? "#a4d765" : "#b9e47c", R * .32, a); }
      if (ripe) circle(c, -3, -R * .85, R * .3, "#e0f5ac", R * .22);
    } else if (crop === "carrot") {
      (ripe ? [-14, 1, 15] : [-11, 0, 11]).forEach((d, k) => { const h = 12 + r * 20, o = k === 1 ? 4 : 0;
        if (ripe) { polygon(c, "#e8812a", [[d - 7, -12 + o], [d + 7, -12 + o], [d + 1.5, 6 + o], [d - 1.5, 6 + o]]); circle(c, d, -12 + o, 7.2, "#f29a45", 4.2); }
        [-.5, 0, .5].forEach((a, i) => { const green = i % 2 ? "#4f8f35" : "#6aa83d", p = q => [d + Math.sin(a) * h * q, -13 + o - Math.cos(a) * h * q]; line(c, [p(0), p(1)], green, 2); [.45, .7, .95].forEach(q => { const [u, v] = p(q), l = 6 * (1.3 - q); line(c, [[u - l, v - l * .8], [u, v], [u + l, v - l * .8]], green, 1.8); }); }); });
    } else if (crop === "zucchini") {
      const R = 9 + r * 14;
      [[-1, -.5], [1, -.45], [-.6, -1.25], [.65, -1.2], [0, -.8]].forEach(([a, b], k) => { line(c, [[0, -2], [a * R * .8, b * R]], "#5b8a34", 3); circle(c, a * R * .85, b * R, R * .5, k % 2 ? "#4b8232" : "#5f9a3d", R * .38, a * .4); circle(c, a * R * .85 - 1, b * R - 2, R * .2, "#8fbe62", R * .12, a * .4); });
      if (r >= .5) { circle(c, 7, -R * 1.45, 5.5, "#f7b92e", 4.5); circle(c, 7, -R * 1.45, 2, "#d98316"); }
      if (ripe) [[-9, -3, -.2], [10, 0, .25]].forEach(([a, b, q]) => { circle(c, a, b, 13, "#2f6b2a", 5.2, q); circle(c, a - 2, b - 1.8, 8, "#5d9a45", 1.3, q); circle(c, a + 12 * Math.cos(q), b + 12 * Math.sin(q), 2.6, "#c9d98a"); });
    } else if (crop === "pea") {
      const h = 16 + r * 34;
      [-13, 0, 13].forEach(d => line(c, [[d, 2], [d * .55, -h - 5]], "#c89a58", 2.6)); [.35, .7].forEach(q => line(c, [[-13 + 5.8 * q, -h * q], [13 - 5.8 * q, -h * q]], "#d9b27a", 1.8));
      const n = 3 + Math.round(r * 6); for (let k = 0; k < n; k++) { const yy = -h * (k + .6) / n, x2 = Math.sin(k * 2.1) * 10; circle(c, x2, yy, 6, k % 2 ? "#7dbb63" : "#5fa14c", 4.6, k); }
      if (r >= .6 && !ripe) [[-7, -20], [8, -30]].forEach(([a, b]) => { circle(c, a, b, 3.6, "#fff"); circle(c, a, b + 1, 1.5, "#d9a7d6"); });
      if (ripe) [[-10, -12, .5], [9, -21, -.5], [-6, -34, .4], [11, -7, -.3]].forEach(([a, b, q]) => { circle(c, a, b, 9.5, "#a9dc6b", 3.8, q); [-4.5, 0, 4.5].forEach(e => circle(c, a + e * Math.cos(q), b + e * Math.sin(q), 2.3, "#d8f5a2")); });
    } else {
      const h = 14 + r * 38;
      if (r > .35) line(c, [[1, 2], [1, -h - 6]], "#c89a58", 3.5);
      line(c, [[0, 0], [-2, -h / 2], [1, -h]], "#4d7f2c", 3.5);
      const n = 2 + Math.round(r * 5);
      for (let k = 0; k < n; k++) { const yy = -h * (k + 1) / (n + .3), s = k % 2 ? 1 : -1; leaf(c, 0, yy + 5, 12 + r * 9, 11, s * 1.15, k % 2 ? "#4f8a30" : "#6aa83d"); leaf(c, 0, yy + 3, 9 + r * 7, 9, -s * .8, "#5b9836"); }
      if (r >= .6) [[-11, -14], [10, -23], [-9, -34], [9, -8], [6, -42]].slice(0, ripe ? 5 : 3).forEach(([a, b]) => { const f = ripe ? "#e2402b" : "#b7c44c", q = ripe ? 7 : 4.5; circle(c, a, b, q, f); circle(c, a - 2, b - 2.4, q * .3, "#fff9"); });
    }
    c.restore();
    if (ripe) { const p = (t * .8 + rnd(x)) % 1, s = Math.sin(p * 3.14) * 5; polygon(c, "#fff6c4", [[x + 18, y - 34 - s], [x + 20, y - 32], [x + 18 + s, y - 32], [x + 20, y - 30], [x + 18, y - 30 + s], [x + 16, y - 31], [x + 18 - s, y - 32], [x + 16, y - 33]]); }
  }
  const drop = (c, x, y, s) => { c.fillStyle = "#3f8fce"; c.beginPath(); c.moveTo(x, y - s); c.bezierCurveTo(x + s, y, x + s * .8, y + s, x, y + s); c.bezierCurveTo(x - s * .8, y + s, x - s, y, x, y - s); c.fill(); circle(c, x - s * .25, y + s * .3, s * .2, "#d8f0ff"); };

  /* Kennzeichen für Pflanzen aus der Vorwoche (Saison) */
  const pennant = (c, x, y) => { line(c, [[x, y], [x, y - 17]], "#7a4b26", 2.4); polygon(c, "#fff6dd", [[x, y - 18], [x + 13, y - 14], [x, y - 9]]); line(c, [[x + 3, y - 14.5], [x + 7, y - 13.8]], "#b02c1a", 1.8); };

  /* Dekoration (Saison), Fußpunkt (x,y) wie bei Pflanzen */
  function lawnSpot(c, x, y, an) { c.fillStyle = an ? "#fff6c455" : "#fff6c422"; c.strokeStyle = an ? "#fff6c4" : "#fff6c4aa"; c.lineWidth = an ? 3.5 : 2; c.setLineDash(an ? [] : [5, 5]); c.beginPath(); c.roundRect(x - 25, y - 23, 50, 46, 8); c.fill(); c.stroke(); c.setLineDash([]); }
  function decor(c, kind, x, y) {
    c.save(); c.translate(x, y); circle(c, 4, 0, 23, "#0003", 7);
    if (kind === "pot") {
      polygon(c, "#b5532f", [[-13, -18], [13, -18], [9, 2], [-9, 2]]); polygon(c, "#c9653d", [[-13, -18], [-5, -18], [-4, 2], [-9, 2]]); roundRect(c, -16, -23, 32, 8, 2, "#d16a40");
      [[-10, -31], [0, -35], [10, -31], [-5, -27], [6, -27]].forEach(([a, b], i) => leaf(c, a, b + 8, 13, 11, (i - 2) * .4, i % 2 ? "#4d7a2f" : "#6aa83d"));
      [[-11, -36], [0, -42], [11, -36], [-5, -31], [6, -32]].forEach(([a, b]) => { [0, 1.26, 2.5, 3.8, 5].forEach(w => circle(c, a + Math.cos(w) * 3.4, b + Math.sin(w) * 3.4, 3, "#e65f7e")); circle(c, a, b, 2, "#ffd84a"); });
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
      [[-13, -34], [-3, -42], [8, -38]].forEach(([a, b]) => circle(c, a, b, 4.5, "#6b9f43", 2.6));
      roundRect(c, 1, -18, 19, 9, 1.5, "#fff6dd"); c.fillStyle = "#38220f"; c.font = "700 6px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Lehmann", 10.5, -13);
      circle(c, 14, 5, 8, "#4b8f8c", 3); circle(c, 14, 4, 6, "#bfe0f0", 1.8);
    } else if (kind === "bench") {
      [-21, 17].forEach(q => { roundRect(c, q, -14, 5, 16, 1, "#4a5a50"); roundRect(c, q, -36, 5, 24, 1, "#5f7266"); });
      [-36, -28].forEach(q => { roundRect(c, -27, q, 54, 6, 2, "#b27a42"); roundRect(c, -27, q, 54, 2.4, 1.2, "#d9a566"); });
      roundRect(c, -28, -17, 56, 8, 2, "#c58c4b"); roundRect(c, -28, -17, 56, 3, 1.5, "#eabf80"); roundRect(c, 3, -23, 17, 7, 3, "#a83a52"); circle(c, 8, -20, 1.4, "#fff1cf"); circle(c, 15, -20, 1.4, "#fff1cf");
    }
    c.restore();
  }

  const hedgeTop = cm => M.HEDGE_Y - (30 + (cm - 80) * 1.12);
  function hedge(c, cm, max) {
    const o = hedgeTop(cm), u = M.HEDGE_Y;
    c.fillStyle = "#6f8c37"; c.fillRect(0, u - 4, M.FENCE_X - 8, 14);
    c.fillStyle = "#3f6a2b"; c.fillRect(0, o + 6, M.FENCE_X - 6, u - o - 4);
    for (let i = 0; i < 230; i++) { const x = rnd(i + 11) * 786, y = o + 10 + rnd(i + 333) * (u - o - 14); leaf(c, x, y + 5, 11, 6, rnd(i) * 6, ["#4d7d32", "#5c8e3a", "#355b25"][i % 3]); }
    // Oberkante: je höher, desto struppiger
    const wild = Math.max(0, cm - 108) * .4;
    for (let i = 0; i < 66; i++) { const x = i * 12.2, h = rnd(i + 900) * wild; circle(c, x, o + 9 - h * .5, 10, i % 2 ? "#6b9f43" : "#7bb04c", 8 + h * .5); }
    // Richtschnur
    const y = hedgeTop(max) + 2;
    c.setLineDash([9, 6]); line(c, [[214, y], [750, y]], "#fff1cf", 2.6); c.setLineDash([]);
    [214, 750].forEach(x => { roundRect(c, x - 4, y - 8, 8, u - y + 12, 2, "#c8402c"); roundRect(c, x - 4, y + 8, 8, 12, 0, "#fff1cf"); roundRect(c, x - 4, y + 34, 8, 12, 0, "#fff1cf"); });
    roundRect(c, 640, u - 42, 92, 26, 4, "#fff6dd"); c.fillStyle = cm > max ? "#b02c1a" : "#3d6a1e"; c.font = "700 19px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText((cm / 100).toFixed(2).replace(".", ",") + " m", 686, u - 28);
  }

  function fence(c) {
    c.fillStyle = "#0002"; c.fillRect(M.FENCE_X + 4, 0, 9, M.H);
    c.fillStyle = "#c58c4b"; c.fillRect(M.FENCE_X - 3, 0, 6, M.H);
    for (let y = -4, i = 0; y < M.H; y += 21, i++) {
      const loose = Math.abs(y + 9 - M.GAP_Y) < 11;
      c.save(); c.translate(M.FENCE_X, y + 9); if (loose) { c.translate(-7, 5); c.rotate(.42); }
      polygon(c, "#b57a3c", [[-11, -6], [9, -6], [14, 1], [9, 8], [-11, 8]]); polygon(c, loose ? "#dba866" : "#eabf80", [[-11, -8], [9, -8], [14, -1], [9, 5], [-11, 5]]); circle(c, -5, -1, 1.5, "#8a5a2a"); c.restore();
    }
  }

  function pumpkin(c, x, y, r) {
    circle(c, x + r * .12, y + r * .72, r * 1.25, "#0003", r * .3);
    [[-.8, "#d56a18"], [.8, "#c95f14"], [-.45, "#ec8423"], [.45, "#de7419"], [0, "#f5972f"]].forEach(([d, f]) => circle(c, x + d * r, y, r * .5, f, r * .8));
    circle(c, x - r * .5, y - r * .35, r * .12, "#ffd08a", r * .26, .3);
  }
  function neighbor(c, discovered) {
    // Liegestuhl
    const y = M.LOUNGER_Y; polygon(c, "#0002", [[856, y + 8], [940, y + 8], [940, y + 30], [860, y + 30]]);
    line(c, [[858, y + 22], [936, y - 14]], "#8a5a2a", 5); line(c, [[870, y - 6], [932, y + 24]], "#8a5a2a", 5);
    polygon(c, "#e9ddf0", [[860, y - 2], [936, y - 34], [936, y - 8], [860, y + 18]]); for (let i = 0; i < 4; i++) polygon(c, "#a96fb0", [[864 + i * 19, y - 4 - i * 8], [872 + i * 19, y - 7 - i * 8], [872 + i * 19, y + 13 - i * 8], [864 + i * 19, y + 16 - i * 8]]);
    // drei exakt ausgerichtete Töpfe
    [60, 114, 168].forEach(q => { polygon(c, "#b5532f", [[926, q], [948, q], [944, q + 20], [930, q + 20]]); roundRect(c, 923, q - 4, 28, 7, 2, "#d16a40"); [-8, 0, 8].forEach(d => { line(c, [[937, q - 4], [937 + d, q - 17]], "#4d7a2f", 2); circle(c, 937 + d, q - 19, 5, "#e65f7e"); circle(c, 937 + d, q - 19, 2, "#ffd84a"); }); });
    // Günther
    const gy = M.GAP_Y; pumpkin(c, 888, gy, 40);
    if (!discovered) { c.fillStyle = "#4e7796"; c.beginPath(); c.moveTo(838, gy + 18); c.quadraticCurveTo(848, gy - 44, 892, gy - 46); c.quadraticCurveTo(938, gy - 40, 944, gy + 34); c.quadraticCurveTo(918, gy + 24, 898, gy + 38); c.quadraticCurveTo(872, gy + 14, 838, gy + 18); c.fill();
      line(c, [[866, gy - 30], [872, gy + 10]], "#3e6380", 2.5); line(c, [[912, gy - 34], [920, gy + 18]], "#6b95b3", 3); }
    else cap(c, 888, gy - 30, 1);
  }
  function cap(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#a83a52"; c.beginPath(); c.moveTo(-19, 4); c.quadraticCurveTo(-14, -24, 0, -25); c.quadraticCurveTo(14, -24, 19, 4); c.fill(); roundRect(c, -22, 0, 44, 8, 4, "#fff1cf"); circle(c, 0, -26, 6, "#fff1cf"); for (let i = -1; i < 2; i++) line(c, [[i * 9, -4], [i * 7, -16]], "#c9586f", 2); c.restore(); }

  function hut(c, evening) {
    const { x, y, w, h } = M.HUT, u = y + h;
    polygon(c, "#0003", [[x + 12, u], [x + w + 26, u + 2], [x + w + 26, y + 70], [x + w, y + 50]]);
    c.fillStyle = "#a94c32"; c.fillRect(x + 8, y + 48, w - 16, h - 48);
    for (let i = 0; i < 8; i++) { c.fillStyle = "#8f3d28"; c.fillRect(x + 8, y + 58 + i * 14, w - 16, 2); }
    c.fillStyle = "#7f3523"; c.fillRect(x + 8, y + 48, w - 16, 14);
    // Tür
    roundRect(c, x + 62, y + 78, 48, u - y - 78, 3, "#fff1cf"); roundRect(c, x + 67, y + 83, 38, u - y - 83, 2, "#4d7a2f"); roundRect(c, x + 72, y + 89, 28, 24, 2, evening ? "#ffd766" : "#bfe0e0"); circle(c, x + 98, y + 126, 2.6, "#f6c445");
    // Fenster
    [18, 122].forEach(d => { roundRect(c, x + d, y + 84, 34, 34, 2, "#fff1cf"); roundRect(c, x + d + 4, y + 88, 26, 26, 1, evening ? "#ffd766" : "#a9d3d6"); c.fillStyle = "#fff1cf"; c.fillRect(x + d + 15, y + 88, 3, 26); roundRect(c, x + d - 3, y + 118, 40, 9, 2, "#6b3a20"); for (let k = 0; k < 4; k++) circle(c, x + d + 3 + k * 9, y + 117, 5, k % 2 ? "#f2708a" : "#ffd25a"); });
    // Dach
    polygon(c, "#4b3a35", [[x - 8, y + 56], [x + 18, y - 26], [x + w - 18, y - 26], [x + w + 8, y + 56]]); polygon(c, "#66504a", [[x - 8, y + 50], [x + 18, y - 30], [x + w - 18, y - 30], [x + w + 8, y + 50]]);
    for (let i = 1; i < 5; i++) { const q = y - 30 + i * 16, e = i * 5.2; line(c, [[x + 18 - e, q], [x + w - 18 + e, q]], "#57433e", 2.5); }
    polygon(c, "#7b635c", [[x + 18, y - 30], [x + 50, y - 30], [x + 34, y + 50], [x - 8, y + 50]]);
    // Schild
    roundRect(c, x + 56, y + 8, 60, 30, 4, "#2e4b2c"); c.strokeStyle = "#f6c445"; c.lineWidth = 2; c.strokeRect(x + 60, y + 12, 52, 22); c.fillStyle = "#ffe9b8"; c.font = "700 24px 'Grenze Gotisch',serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("17", x + 86, y + 24);
  }
  function compost(c, full) {
    const { x, y, w, h } = M.COMPOST;
    polygon(c, "#0003", [[x + 6, y + h], [x + w + 16, y + h + 4], [x + w + 14, y + 26], [x + w, y + 16]]);
    c.fillStyle = "#4a2d17"; c.fillRect(x + 4, y + 8, w - 8, h - 14);
    circle(c, x + w / 2, y + 26, w / 2 - 8, "#5f3b1f", 24); circle(c, x + w / 2 - 12, y + 18, 26, "#75492a", 12);
    [["#8fbf4a", 30, 20], ["#e2402b", 62, 14], ["#fff1cf", 82, 28], ["#f0a33a", 48, 32]].forEach(([f, a, d]) => circle(c, x + a, y + d, 5, f, 3.4, a));
    for (let i = 0; i < 4; i++) { roundRect(c, x, y + 32 + i * 13, w, 10, 2, "#8a5a2e"); roundRect(c, x, y + 32 + i * 13, w, 6, 2, "#b27a42"); }
    [0, w - 10].forEach(d => { roundRect(c, x + d, y + 6, 10, h, 2, "#7a4b26"); roundRect(c, x + d, y + 6, 4, h, 2, "#a06d3b"); });
    if (full) { roundRect(c, x + w + 2, y + h - 28, 26, 26, 3, "#7e8b92"); circle(c, x + w + 15, y + h - 28, 14, "#4a2d17", 6); c.strokeStyle = "#a9b6bc"; c.lineWidth = 2.5; c.beginPath(); c.arc(x + w + 15, y + h - 28, 14, 3.14, 6.28); c.stroke(); }
  }

  function tool(c, w) { // Ursprung = Griff, zeigt nach oben
    if (w === "hoe") { line(c, [[0, 14], [0, -20]], "#a8763d", 4); polygon(c, "#8e9aa0", [[-3, -23], [14, -21], [15, -12], [10, -15], [-3, -17]]); }
    if (w === "can") { polygon(c, "#4b8f8c", [[-10, -8], [8, -8], [10, 10], [-12, 10]]); line(c, [[9, 5], [21, -9]], "#3c7976", 4.5); line(c, [[17, -11], [25, -6]], "#6fb3ae", 4); c.strokeStyle = "#3c7976"; c.lineWidth = 3; c.beginPath(); c.arc(-2, -9, 8, 3.14, 6.28); c.stroke(); polygon(c, "#6fb3ae", [[-10, -8], [-4, -8], [-5, 10], [-12, 10]]); }
    if (w === "seed") { roundRect(c, -10, -12, 20, 26, 2, "#fff1cf"); c.fillStyle = "#4d7a2f"; c.fillRect(-10, -12, 20, 7); circle(c, 0, 5, 5.5, "#d8325c"); leaf(c, 0, 1, 8, 4, -.3, "#5c9a34"); leaf(c, 0, 1, 8, 4, .4, "#5c9a34"); }
    if (w === "decor") { c.save(); c.translate(-2, 12); c.scale(.62, .62); decor(c, "pot", 0, 0); c.restore(); }
    if (w === "shears") { line(c, [[-7, 13], [4, -20]], "#9aa7ad", 5); line(c, [[7, 13], [-4, -20]], "#c5d0d4", 5); line(c, [[-8, 15], [-4, 3]], "#c8402c", 6); line(c, [[8, 15], [4, 3]], "#e05c42", 6); circle(c, 0, -5, 2.4, "#6d7a80"); }
  }

  function player(c, s, w, t) {
    const { x, y } = s, g = s.walking ? Math.sin(t * 12) : 0, d = s.facing < 0 ? -1 : 1, hop = s.walking ? Math.abs(g) * 2.5 : 0;
    circle(c, x + 3, y + 1, 16, "#0003", 6);
    c.save(); c.translate(x, y - hop); c.scale(d, 1);
    roundRect(c, -9 + g * 3, -13, 8, 14 + (g > 0 ? 0 : -2), 3, "#c8402c"); roundRect(c, 2 - g * 3, -13, 8, 14 + (g < 0 ? 0 : -2), 3, "#a83220");
    roundRect(c, -11, -34, 23, 24, 7, "#3f6fa0"); roundRect(c, -11, -36, 23, 10, 5, "#f4e2b0"); roundRect(c, -7, -34, 3.5, 11, 1, "#345d87"); roundRect(c, 5, -34, 3.5, 11, 1, "#345d87"); roundRect(c, -11, -28, 7, 18, 5, "#5686b6");
    circle(c, 0, -44, 11, "#e9b48a"); circle(c, 4, -44, 1.6, "#38220f"); circle(c, 9, -44, 1.5, "#38220f"); circle(c, 7, -40, 2.4, "#d98f6a", 1.5);
    circle(c, 0, -51, 19, "#c4902f", 6.5); circle(c, -1, -52, 18, "#eabf55", 5.6); circle(c, 0, -55, 10, "#eabf55", 8); c.fillStyle = "#c8402c"; c.fillRect(-10, -55, 20, 3.4);
    // Arm mit Werkzeug
    const a = s.swing > 0 ? Math.sin((1 - s.swing) * 3.14) * 1.5 : 0;
    c.translate(9, -26); c.rotate(a + .15); line(c, [[-2, -2], [7, 4]], "#f4e2b0", 6); circle(c, 9, 5, 3.6, "#e9b48a"); c.translate(10, 3); c.scale(.85, .85); tool(c, w); c.restore();
  }

  function kowalke(c, k, t) {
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
    circle(c, 0, -54, 7, "#b3adb0"); circle(c, 0, -45, 11.5, "#d3ced0"); circle(c, -1, -42, 9.5, "#eec3a2");
    [-6, 3].forEach(q => { c.strokeStyle = "#7d2f1d"; c.lineWidth = 1.8; c.beginPath(); c.arc(q, -43, 3.6, 0, 7); c.stroke(); circle(c, q - 1, -43, 1.2, "#38220f"); });
    line(c, k.anger ? [[-6, -35], [-1, -37], [4, -35]] : [[-5, -36], [2, -36]], "#8a3a2c", 1.7); c.restore();
  }

  function bubble(c, text, x, y, loud, from = 0, to = M.W) { // from, to: sichtbarer Ausschnitt
    c.font = "700 17px 'Alegreya Sans',sans-serif"; const z = [""]; text.split(" ").forEach(w => { const p = z[z.length - 1]; if (c.measureText(p + " " + w).width > 190) z.push(w); else z[z.length - 1] = p ? p + " " + w : w; });
    const b = Math.max(...z.map(q => c.measureText(q).width)) + 26, h = z.length * 20 + 16, l = Math.max(from + 8, Math.min(x - b + 20, to - b - 8)), o = Math.max(6, y - h - 14); x = Math.min(x, l + b - 6);
    polygon(c, "#0003", [[l + 5, o + h], [l + b, o + 6], [l + b + 3, o + h + 4], [l + 4, o + h + 4]]);
    roundRect(c, l, o, b, h, 9, loud ? "#c8402c" : "#fffdf4"); polygon(c, loud ? "#c8402c" : "#fffdf4", [[x - 22, o + h - 2], [x - 4, o + h - 2], [x - 2, o + h + 12]]);
    c.fillStyle = loud ? "#fff" : "#38220f"; c.textAlign = "left"; c.textBaseline = "middle"; z.forEach((q, i) => c.fillText(q, l + 13, o + 19 + i * 20));
  }

  /* --- große Bilder für Dialoge --- */
  function portrait(c, st) {
    const g = c.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, "#f7cf87"); g.addColorStop(1, "#f0a36b"); c.fillStyle = g; c.fillRect(0, 0, 200, 260);
    circle(c, 158, 48, 24, "#ffe9b0"); for (let i = 0; i < 9; i++) circle(c, i * 27, 196 - rnd(i) * 14, 26, i % 2 ? "#6f9440" : "#7fa54a"); c.fillStyle = "#6f9440"; c.fillRect(0, 200, 200, 60);
    polygon(c, "#7f5c9b", [[26, 260], [40, 200], [76, 180], [124, 180], [162, 200], [176, 260]]); polygon(c, "#9d7bb8", [[26, 260], [40, 200], [76, 180], [84, 182], [62, 260]]);
    for (let i = 0; i < 14; i++) circle(c, 50 + i * 37 % 112, 206 + (i * 23) % 50, 3, "#f0dcf5");
    polygon(c, "#fff6dd", [[78, 180], [100, 204], [122, 180], [112, 170], [88, 170]]); roundRect(c, 88, 156, 24, 30, 8, "#dca887");
    circle(c, 100, 48, 25, "#b3adb0", 22); circle(c, 94, 43, 12, "#d0cacd", 9); circle(c, 100, 104, 53, "#bdb7ba", 56); circle(c, 100, 118, 43, "#eec3a2", 50);
    c.fillStyle = "#c9c3c6"; c.beginPath(); c.moveTo(52, 112); c.quadraticCurveTo(56, 60, 104, 60); c.quadraticCurveTo(146, 62, 148, 112); c.quadraticCurveTo(132, 82, 100, 80); c.quadraticCurveTo(66, 84, 52, 112); c.fill();
    line(c, [[70, 74], [98, 64]], "#e6e1e3", 3); circle(c, 57, 126, 5, "#eec3a2", 9); circle(c, 143, 126, 5, "#dca887", 9); circle(c, 57, 137, 3, "#f6c445"); circle(c, 143, 137, 3, "#f6c445");
    const m = st === "mild", e = st === "outraged", w = st === "caught";
    if (m || w) { circle(c, 72, 137, 9, "#f08c7a88", 6); circle(c, 128, 137, 9, "#f08c7a88", 6); }
    [82, 118].forEach((x, i) => { circle(c, x, 117, 14, "#fffdf6", 12); const s = i ? 1 : -1;
      if (m) { c.strokeStyle = "#38220f"; c.lineWidth = 3; c.beginPath(); c.arc(x, 121, 6.5, 3.5, 5.9); c.stroke(); } else circle(c, x + (w ? 6 : 0), 118, w ? 4 : 4.6, "#38220f");
      if (st === "stern") polygon(c, "#dca887", [[x - 14, 105], [x + 14, 105], [x + 13, 112], [x - 13, 112]]);
      c.strokeStyle = "#7d2f1d"; c.lineWidth = 3.6; c.beginPath(); c.ellipse(x, 117, 15.5, 13.5, 0, 0, 7); c.stroke();
      line(c, e ? [[x + s * 14, 90], [x - s * 10, 100]] : w ? [[x + s * 12, 96], [x - s * 8, 90]] : [[x - 11, 97], [x + 11, m ? 95 : 98]], "#8f888c", 5); });
    line(c, [[97, 115], [103, 115]], "#7d2f1d", 3.6); line(c, [[101, 122], [106, 136], [98, 138]], "#cf9774", 3);
    if (e) circle(c, 100, 153, 11, "#7d2f1d", 6); else line(c, m ? [[87, 150], [94, 155], [106, 155], [114, 149]] : w ? [[90, 153], [97, 150], [104, 154], [111, 151]] : [[88, 154], [112, 153]], "#a34a38", 3.6);
    if (w) drop(c, 146, 92, 6);
    c.save(); c.translate(150, 226); c.rotate(-.12); roundRect(c, -28, -40, 56, 78, 4, "#8a5a2a"); roundRect(c, -23, -32, 46, 68, 2, "#fffdf4"); roundRect(c, -11, -45, 22, 11, 3, "#9aa7ad"); for (let i = 0; i < 4; i++) { line(c, [[-8, -18 + i * 13], [16, -18 + i * 13]], "#b9ac90", 2); line(c, [[-18, -19 + i * 13], [-16, -16 + i * 13], [-12, -22 + i * 13]], "#c8402c", 2); } c.restore();
  }
  function pumpkinImage(c) {
    c.fillStyle = "#a9c763"; c.fillRect(0, 0, 560, 260); for (let i = 0; i < 8; i += 2) { c.fillStyle = "#9cbc56"; c.fillRect(i * 70, 0, 70, 260); }
    polygon(c, "#4e7796", [[60, 260], [96, 40], [210, 4], [360, 0], [470, 60], [510, 260]]); polygon(c, "#3e6380", [[380, 0], [470, 60], [510, 260], [450, 260]]);
    pumpkin(c, 280, 150, 118); cap(c, 280, 62, 2.3);
    [[235, 0], [318, 0]].forEach(([x]) => { circle(c, x, 138, 7, "#5b2a0a", 9); circle(c, x - 2, 134, 2.4, "#fff"); }); c.strokeStyle = "#5b2a0a"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.arc(277, 156, 22, .5, 2.6); c.stroke();
    c.save(); c.translate(400, 212); c.rotate(-.07); roundRect(c, -52, -22, 104, 42, 3, "#fffdf4"); c.fillStyle = "#7d2f1d"; c.font = "700 30px 'Grenze Gotisch',serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Günther", 0, 0); c.restore();
    polygon(c, "#dba866", [[0, 0], [62, 0], [40, 260], [0, 260]]); polygon(c, "#b57a3c", [[62, 0], [74, 0], [52, 260], [40, 260]]); polygon(c, "#eabf80", [[560, 0], [506, 0], [506, 260], [560, 260]]); polygon(c, "#b57a3c", [[498, 0], [506, 0], [506, 260], [498, 260]]);
  }
  return { ground, field, plant, drop, pennant, lawnSpot, decor, hedge, hedgeTop, fence, neighbor, hut, compost, tool, player, kowalke, bubble, portrait, pumpkinImage, circle, rnd };
})();
