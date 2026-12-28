/* Zeichnen: alles Vektor, Licht von links oben. Logische Kartengröße 960 × 600. */
export const KARTE = {
  B: 960, H: 600, T: 60, SP: 8, ZE: 6, GX: 250, GY: 156,
  ZAUN_X: 800, HECKE_Y: 108, LUECKE_Y: 520, LIEGE_Y: 270,
  LAUBE: { x: 28, y: 96, b: 172, h: 160, tx: 114, ty: 282 },
  KOMPOST: { x: 52, y: 412, b: 116, h: 84, tx: 110, ty: 522 },
  // Plätze für Dekoration auf dem Rasen (nur Saison): Reihe unter dem Beet, dann links
  RASEN: [280, 340, 400, 460, 520, 580, 640, 700].map(x => [x, 562]).concat([[40, 320], [40, 380], [214, 432], [214, 492], [90, 562], [150, 562]]),
};
export const Zeichne = (() => {
  const K = KARTE;
  // fester Zufall, damit der Garten nicht flackert
  const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const kreis = (c, x, y, r, f, ry = r, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, ry, rot, 0, 7); c.fill(); };
  const rund = (c, x, y, b, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, b, h, r); c.fill(); };
  const linie = (c, pts, f, w) => { c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); };
  const form = (c, f, pts) => { c.fillStyle = f; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
  const blatt = (c, x, y, l, b, rot, f) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(b, -l / 2, 0, -l); c.quadraticCurveTo(-b, -l / 2, 0, 0); c.fill(); c.restore(); };

  function boden(c) {
    c.fillStyle = "#93b34c"; c.fillRect(0, 0, K.B, K.H);
    for (let i = 0; i < 40; i++) kreis(c, rnd(i) * 800, 110 + rnd(i + 50) * 490, 26 + rnd(i + 90) * 46, i % 2 ? "#9dbd54" : "#89aa46", 14 + rnd(i + 9) * 16);
    for (let i = 0; i < 190; i++) { const x = rnd(i + 200) * 790, y = 118 + rnd(i + 500) * 478; linie(c, [[x - 3, y - 6], [x, y], [x + 3, y - 7]], "#779a3b", 1.6); }
    for (let i = 0; i < 34; i++) { const x = rnd(i + 700) * 790, y = 520 + rnd(i + 800) * 75; kreis(c, x, y, 3.4, i % 3 ? "#fff3d6" : "#f6c445"); kreis(c, x, y, 1.4, "#e08a2e"); }
    // Nachbargrundstück: penibel gestreifter Rasen
    for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#a9c763" : "#9cbc56"; c.fillRect(K.ZAUN_X, i * 50, 170, 50); }
    // Trittplatten
    [[114, 290], [140, 322], [178, 346], [218, 362], [110, 350], [104, 384], [230, 322]].forEach(([x, y], i) => { kreis(c, x + 2, y + 4, 19, "#6f8c37", 11); kreis(c, x, y, 19, i % 2 ? "#d9c39a" : "#cfb78b", 11); kreis(c, x - 4, y - 3, 9, "#e6d4b0", 4); });
    // Beetrahmen
    rund(c, K.GX - 10, K.GY - 8, K.SP * K.T + 20, K.ZE * K.T + 20, 8, "#7c9c3c");
    rund(c, K.GX - 8, K.GY - 8, K.SP * K.T + 16, K.ZE * K.T + 16, 8, "#a9793f");
  }

  function feld(c, f, i) {
    const x = K.GX + i % K.SP * K.T, y = K.GY + (i / K.SP | 0) * K.T, T = K.T;
    if (f.b === "wild" || f.b === "dornen") {
      c.fillStyle = (i + (i / K.SP | 0)) % 2 ? "#7f9f3f" : "#87a845"; c.fillRect(x, y, T, T);
      for (let k = 0; k < 6; k++) { const a = x + 8 + rnd(i * 9 + k) * 44, b = y + 16 + rnd(i * 7 + k + 40) * 40; linie(c, [[a - 5, b - 9], [a, b], [a + 1, b - 13], [a, b], [a + 6, b - 8]], k % 2 ? "#5f8230" : "#a8c25a", 2); }
      if (rnd(i + 70) > .72) { kreis(c, x + 42, y + 18, 4.5, "#f8d54e"); kreis(c, x + 42, y + 18, 2, "#e29b28"); }
      if (f.b === "dornen") {
        kreis(c, x + 31, y + 44, 23, "#56702c", 9); 
        linie(c, [[x + 10, y + 46], [x + 17, y + 22], [x + 33, y + 15], [x + 49, y + 32], [x + 53, y + 46]], "#7c4a36", 3.5);
        linie(c, [[x + 18, y + 48], [x + 30, y + 28], [x + 44, y + 20]], "#94573d", 3);
        [[16, 25], [26, 16], [39, 21], [49, 33], [29, 32], [20, 40], [42, 41]].forEach(([a, b], k) => { blatt(c, x + a, y + b + 6, 14, 8, k * .9, k % 2 ? "#4c6e2a" : "#648a35"); });
        [[24, 28], [41, 30], [33, 40]].forEach(([a, b]) => { kreis(c, x + a, y + b, 3.6, "#4a2347"); kreis(c, x + a - 1, y + b - 1, 1.2, "#a57ba0"); });
      }
      return;
    }
    const nass = f.nass;
    c.fillStyle = nass ? "#6b4124" : "#a8703d"; c.fillRect(x, y, T, T);
    for (let k = 0; k < 4; k++) { rund(c, x + 4, y + 6 + k * 14, T - 8, 7, 3.5, nass ? "#7d4f2e" : "#bd8550"); rund(c, x + 4, y + 11 + k * 14, T - 8, 3, 1.5, nass ? "#52301a" : "#8b5a2e"); }
    c.strokeStyle = nass ? "#57331b" : "#946034"; c.lineWidth = 1.5; c.strokeRect(x + .7, y + .7, T - 1.4, T - 1.4);
    if (f.duenger) for (let k = 0; k < 7; k++) kreis(c, x + 8 + rnd(i + k * 5) * 44, y + 8 + rnd(i * 3 + k) * 44, 2.4, "#3a2412");
  }

  // Pflanze, Fußpunkt (x,y), reife 0..1
  function pflanze(c, art, r, x, y, t = 0) {
    r = Math.min(r, 1); const w = Math.sin(t * 1.6 + x) * .05, reif = r >= 1;
    if (r <= 0) { [-12, 0, 12].forEach(d => { kreis(c, x + d, y - 6, 3.4, "#7a4b26", 2.4); kreis(c, x + d, y - 7.5, 2, "#f0dca4", 1.4); }); return; }
    kreis(c, x + 4, y + 1, 10 + r * 12, "#3b200f55", 4 + r * 3);
    c.save(); c.translate(x, y); c.rotate(w);
    if (art === "radieschen") {
      const n = reif ? [-15, 0, 15] : [-12, 0, 12];
      n.forEach((d, k) => { const h = 9 + r * 15, o = k === 1 ? 5 : 0;
        if (reif) { kreis(c, d, -5 + o, 8, "#d8325c", 7.5); kreis(c, d - 2.5, -8 + o, 2.6, "#ff93ab"); }
        [-.5, 0, .5].forEach(a => blatt(c, d, -8 + o, h, 7, a, a ? "#5c9a34" : "#79b843")); });
    } else if (art === "salat") {
      const R = 8 + r * 15;
      for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28; kreis(c, Math.cos(a) * R * .68, -R * .62 + Math.sin(a) * R * .42, R * .52, k % 2 ? "#6fae3c" : "#82c14a", R * .42, a); }
      for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + .4; kreis(c, Math.cos(a) * R * .33, -R * .74 + Math.sin(a) * R * .2, R * .38, k % 2 ? "#a4d765" : "#b9e47c", R * .32, a); }
      if (reif) kreis(c, -3, -R * .85, R * .3, "#e0f5ac", R * .22);
    } else if (art === "moehre") {
      (reif ? [-14, 1, 15] : [-11, 0, 11]).forEach((d, k) => { const h = 12 + r * 20, o = k === 1 ? 4 : 0;
        if (reif) { form(c, "#e8812a", [[d - 7, -12 + o], [d + 7, -12 + o], [d + 1.5, 6 + o], [d - 1.5, 6 + o]]); kreis(c, d, -12 + o, 7.2, "#f29a45", 4.2); }
        [-.5, 0, .5].forEach((a, i) => { const gruen = i % 2 ? "#4f8f35" : "#6aa83d", p = q => [d + Math.sin(a) * h * q, -13 + o - Math.cos(a) * h * q]; linie(c, [p(0), p(1)], gruen, 2); [.45, .7, .95].forEach(q => { const [u, v] = p(q), l = 6 * (1.3 - q); linie(c, [[u - l, v - l * .8], [u, v], [u + l, v - l * .8]], gruen, 1.8); }); }); });
    } else if (art === "zucchini") {
      const R = 9 + r * 14;
      [[-1, -.5], [1, -.45], [-.6, -1.25], [.65, -1.2], [0, -.8]].forEach(([a, b], k) => { linie(c, [[0, -2], [a * R * .8, b * R]], "#5b8a34", 3); kreis(c, a * R * .85, b * R, R * .5, k % 2 ? "#4b8232" : "#5f9a3d", R * .38, a * .4); kreis(c, a * R * .85 - 1, b * R - 2, R * .2, "#8fbe62", R * .12, a * .4); });
      if (r >= .5) { kreis(c, 7, -R * 1.45, 5.5, "#f7b92e", 4.5); kreis(c, 7, -R * 1.45, 2, "#d98316"); }
      if (reif) [[-9, -3, -.2], [10, 0, .25]].forEach(([a, b, q]) => { kreis(c, a, b, 13, "#2f6b2a", 5.2, q); kreis(c, a - 2, b - 1.8, 8, "#5d9a45", 1.3, q); kreis(c, a + 12 * Math.cos(q), b + 12 * Math.sin(q), 2.6, "#c9d98a"); });
    } else if (art === "erbse") {
      const h = 16 + r * 34;
      [-13, 0, 13].forEach(d => linie(c, [[d, 2], [d * .55, -h - 5]], "#c89a58", 2.6)); [.35, .7].forEach(q => linie(c, [[-13 + 5.8 * q, -h * q], [13 - 5.8 * q, -h * q]], "#d9b27a", 1.8));
      const n = 3 + Math.round(r * 6); for (let k = 0; k < n; k++) { const yy = -h * (k + .6) / n, x2 = Math.sin(k * 2.1) * 10; kreis(c, x2, yy, 6, k % 2 ? "#7dbb63" : "#5fa14c", 4.6, k); }
      if (r >= .6 && !reif) [[-7, -20], [8, -30]].forEach(([a, b]) => { kreis(c, a, b, 3.6, "#fff"); kreis(c, a, b + 1, 1.5, "#d9a7d6"); });
      if (reif) [[-10, -12, .5], [9, -21, -.5], [-6, -34, .4], [11, -7, -.3]].forEach(([a, b, q]) => { kreis(c, a, b, 9.5, "#a9dc6b", 3.8, q); [-4.5, 0, 4.5].forEach(e => kreis(c, a + e * Math.cos(q), b + e * Math.sin(q), 2.3, "#d8f5a2")); });
    } else {
      const h = 14 + r * 38;
      if (r > .35) linie(c, [[1, 2], [1, -h - 6]], "#c89a58", 3.5);
      linie(c, [[0, 0], [-2, -h / 2], [1, -h]], "#4d7f2c", 3.5);
      const n = 2 + Math.round(r * 5);
      for (let k = 0; k < n; k++) { const yy = -h * (k + 1) / (n + .3), s = k % 2 ? 1 : -1; blatt(c, 0, yy + 5, 12 + r * 9, 11, s * 1.15, k % 2 ? "#4f8a30" : "#6aa83d"); blatt(c, 0, yy + 3, 9 + r * 7, 9, -s * .8, "#5b9836"); }
      if (r >= .6) [[-11, -14], [10, -23], [-9, -34], [9, -8], [6, -42]].slice(0, reif ? 5 : 3).forEach(([a, b]) => { const f = reif ? "#e2402b" : "#b7c44c", q = reif ? 7 : 4.5; kreis(c, a, b, q, f); kreis(c, a - 2, b - 2.4, q * .3, "#fff9"); });
    }
    c.restore();
    if (reif) { const p = (t * .8 + rnd(x)) % 1, s = Math.sin(p * 3.14) * 5; form(c, "#fff6c4", [[x + 18, y - 34 - s], [x + 20, y - 32], [x + 18 + s, y - 32], [x + 20, y - 30], [x + 18, y - 30 + s], [x + 16, y - 31], [x + 18 - s, y - 32], [x + 16, y - 33]]); }
  }
  const tropfen = (c, x, y, s) => { c.fillStyle = "#3f8fce"; c.beginPath(); c.moveTo(x, y - s); c.bezierCurveTo(x + s, y, x + s * .8, y + s, x, y + s); c.bezierCurveTo(x - s * .8, y + s, x - s, y, x, y - s); c.fill(); kreis(c, x - s * .25, y + s * .3, s * .2, "#d8f0ff"); };

  /* Kennzeichen für Pflanzen aus der Vorwoche (Saison) */
  const faehnchen = (c, x, y) => { linie(c, [[x, y], [x, y - 17]], "#7a4b26", 2.4); form(c, "#fff6dd", [[x, y - 18], [x + 13, y - 14], [x, y - 9]]); linie(c, [[x + 3, y - 14.5], [x + 7, y - 13.8]], "#b02c1a", 1.8); };

  /* Dekoration (Saison), Fußpunkt (x,y) wie bei Pflanzen */
  function rasenplatz(c, x, y, an) { c.fillStyle = an ? "#fff6c455" : "#fff6c422"; c.strokeStyle = an ? "#fff6c4" : "#fff6c4aa"; c.lineWidth = an ? 3.5 : 2; c.setLineDash(an ? [] : [5, 5]); c.beginPath(); c.roundRect(x - 25, y - 23, 50, 46, 8); c.fill(); c.stroke(); c.setLineDash([]); }
  function deko(c, art, x, y) {
    c.save(); c.translate(x, y); kreis(c, 4, 0, 23, "#0003", 7);
    if (art === "topf") {
      form(c, "#b5532f", [[-13, -18], [13, -18], [9, 2], [-9, 2]]); form(c, "#c9653d", [[-13, -18], [-5, -18], [-4, 2], [-9, 2]]); rund(c, -16, -23, 32, 8, 2, "#d16a40");
      [[-10, -31], [0, -35], [10, -31], [-5, -27], [6, -27]].forEach(([a, b], i) => blatt(c, a, b + 8, 13, 11, (i - 2) * .4, i % 2 ? "#4d7a2f" : "#6aa83d"));
      [[-11, -36], [0, -42], [11, -36], [-5, -31], [6, -32]].forEach(([a, b]) => { [0, 1.26, 2.5, 3.8, 5].forEach(w => kreis(c, a + Math.cos(w) * 3.4, b + Math.sin(w) * 3.4, 3, "#e65f7e")); kreis(c, a, b, 2, "#ffd84a"); });
    } else if (art === "zwerg") { // nur die obere Hälfte, der Rest ist nicht genehmigt
      kreis(c, 0, -1, 19, "#7a4b26", 6); kreis(c, 0, -3, 17, "#94603b", 5);
      rund(c, -14, -22, 28, 20, 8, "#3f6fa0"); rund(c, -14, -22, 9, 20, 6, "#5686b6"); c.fillStyle = "#5b3420"; c.fillRect(-14, -8, 28, 5); rund(c, -4, -9, 8, 7, 1, "#f6c445");
      kreis(c, -16, -13, 4.5, "#e9b48a"); kreis(c, 16, -13, 4.5, "#e9b48a");
      kreis(c, 0, -31, 11, "#e9b48a"); form(c, "#fffdf4", [[-11, -31], [11, -31], [7, -18], [0, -12], [-7, -18]]); kreis(c, 0, -30, 3.6, "#d98f6a", 3);
      kreis(c, -5, -34, 1.7, "#38220f"); kreis(c, 5, -34, 1.7, "#38220f"); linie(c, [[-8, -38], [-3, -37]], "#fffdf4", 2.4); linie(c, [[8, -38], [3, -37]], "#fffdf4", 2.4);
      form(c, "#c8402c", [[-13, -38], [13, -38], [3, -63], [-1, -64]]); form(c, "#e05c42", [[-13, -38], [-4, -38], [-1, -64]]); rund(c, -14, -41, 28, 5, 2.5, "#a83220");
    } else if (art === "igelhaus") {
      c.fillStyle = "#a9793f"; c.fillRect(-21, -24, 42, 25); [-17, -10].forEach(q => { c.fillStyle = "#946034"; c.fillRect(-21, q + 1, 42, 1.8); });
      c.fillStyle = "#2c190c"; c.beginPath(); c.ellipse(-6, 1, 9, 15, 0, Math.PI, 0); c.fill();
      form(c, "#7f3523", [[-27, -22], [0, -43], [27, -22]]); form(c, "#a94c32", [[-27, -25], [0, -46], [27, -25], [21, -22], [0, -38], [-21, -22]]);
      [[-13, -34], [-3, -42], [8, -38]].forEach(([a, b]) => kreis(c, a, b, 4.5, "#6b9f43", 2.6));
      rund(c, 1, -18, 19, 9, 1.5, "#fff6dd"); c.fillStyle = "#38220f"; c.font = "700 6px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Lehmann", 10.5, -13);
      kreis(c, 14, 5, 8, "#4b8f8c", 3); kreis(c, 14, 4, 6, "#bfe0f0", 1.8);
    } else if (art === "bank") {
      [-21, 17].forEach(q => { rund(c, q, -14, 5, 16, 1, "#4a5a50"); rund(c, q, -36, 5, 24, 1, "#5f7266"); });
      [-36, -28].forEach(q => { rund(c, -27, q, 54, 6, 2, "#b27a42"); rund(c, -27, q, 54, 2.4, 1.2, "#d9a566"); });
      rund(c, -28, -17, 56, 8, 2, "#c58c4b"); rund(c, -28, -17, 56, 3, 1.5, "#eabf80"); rund(c, 3, -23, 17, 7, 3, "#a83a52"); kreis(c, 8, -20, 1.4, "#fff1cf"); kreis(c, 15, -20, 1.4, "#fff1cf");
    }
    c.restore();
  }

  const heckenOberkante = cm => K.HECKE_Y - (30 + (cm - 80) * 1.12);
  function hecke(c, cm, max) {
    const o = heckenOberkante(cm), u = K.HECKE_Y;
    c.fillStyle = "#6f8c37"; c.fillRect(0, u - 4, K.ZAUN_X - 8, 14);
    c.fillStyle = "#3f6a2b"; c.fillRect(0, o + 6, K.ZAUN_X - 6, u - o - 4);
    for (let i = 0; i < 230; i++) { const x = rnd(i + 11) * 786, y = o + 10 + rnd(i + 333) * (u - o - 14); blatt(c, x, y + 5, 11, 6, rnd(i) * 6, ["#4d7d32", "#5c8e3a", "#355b25"][i % 3]); }
    // Oberkante: je höher, desto struppiger
    const wild = Math.max(0, cm - 108) * .4;
    for (let i = 0; i < 66; i++) { const x = i * 12.2, h = rnd(i + 900) * wild; kreis(c, x, o + 9 - h * .5, 10, i % 2 ? "#6b9f43" : "#7bb04c", 8 + h * .5); }
    // Richtschnur
    const y = heckenOberkante(max) + 2;
    c.setLineDash([9, 6]); linie(c, [[214, y], [750, y]], "#fff1cf", 2.6); c.setLineDash([]);
    [214, 750].forEach(x => { rund(c, x - 4, y - 8, 8, u - y + 12, 2, "#c8402c"); rund(c, x - 4, y + 8, 8, 12, 0, "#fff1cf"); rund(c, x - 4, y + 34, 8, 12, 0, "#fff1cf"); });
    rund(c, 640, u - 42, 92, 26, 4, "#fff6dd"); c.fillStyle = cm > max ? "#b02c1a" : "#3d6a1e"; c.font = "700 19px 'Alegreya Sans',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText((cm / 100).toFixed(2).replace(".", ",") + " m", 686, u - 28);
  }

  function zaun(c) {
    c.fillStyle = "#0002"; c.fillRect(K.ZAUN_X + 4, 0, 9, K.H);
    c.fillStyle = "#c58c4b"; c.fillRect(K.ZAUN_X - 3, 0, 6, K.H);
    for (let y = -4, i = 0; y < K.H; y += 21, i++) {
      const lose = Math.abs(y + 9 - K.LUECKE_Y) < 11;
      c.save(); c.translate(K.ZAUN_X, y + 9); if (lose) { c.translate(-7, 5); c.rotate(.42); }
      form(c, "#b57a3c", [[-11, -6], [9, -6], [14, 1], [9, 8], [-11, 8]]); form(c, lose ? "#dba866" : "#eabf80", [[-11, -8], [9, -8], [14, -1], [9, 5], [-11, 5]]); kreis(c, -5, -1, 1.5, "#8a5a2a"); c.restore();
    }
  }

  function kuerbis(c, x, y, r) {
    kreis(c, x + r * .12, y + r * .72, r * 1.25, "#0003", r * .3);
    [[-.8, "#d56a18"], [.8, "#c95f14"], [-.45, "#ec8423"], [.45, "#de7419"], [0, "#f5972f"]].forEach(([d, f]) => kreis(c, x + d * r, y, r * .5, f, r * .8));
    kreis(c, x - r * .5, y - r * .35, r * .12, "#ffd08a", r * .26, .3);
  }
  function nachbarin(c, entdeckt) {
    // Liegestuhl
    const y = K.LIEGE_Y; form(c, "#0002", [[856, y + 8], [940, y + 8], [940, y + 30], [860, y + 30]]);
    linie(c, [[858, y + 22], [936, y - 14]], "#8a5a2a", 5); linie(c, [[870, y - 6], [932, y + 24]], "#8a5a2a", 5);
    form(c, "#e9ddf0", [[860, y - 2], [936, y - 34], [936, y - 8], [860, y + 18]]); for (let i = 0; i < 4; i++) form(c, "#a96fb0", [[864 + i * 19, y - 4 - i * 8], [872 + i * 19, y - 7 - i * 8], [872 + i * 19, y + 13 - i * 8], [864 + i * 19, y + 16 - i * 8]]);
    // drei exakt ausgerichtete Töpfe
    [60, 114, 168].forEach(q => { form(c, "#b5532f", [[926, q], [948, q], [944, q + 20], [930, q + 20]]); rund(c, 923, q - 4, 28, 7, 2, "#d16a40"); [-8, 0, 8].forEach(d => { linie(c, [[937, q - 4], [937 + d, q - 17]], "#4d7a2f", 2); kreis(c, 937 + d, q - 19, 5, "#e65f7e"); kreis(c, 937 + d, q - 19, 2, "#ffd84a"); }); });
    // Günther
    const gy = K.LUECKE_Y; kuerbis(c, 888, gy, 40);
    if (!entdeckt) { c.fillStyle = "#4e7796"; c.beginPath(); c.moveTo(838, gy + 18); c.quadraticCurveTo(848, gy - 44, 892, gy - 46); c.quadraticCurveTo(938, gy - 40, 944, gy + 34); c.quadraticCurveTo(918, gy + 24, 898, gy + 38); c.quadraticCurveTo(872, gy + 14, 838, gy + 18); c.fill();
      linie(c, [[866, gy - 30], [872, gy + 10]], "#3e6380", 2.5); linie(c, [[912, gy - 34], [920, gy + 18]], "#6b95b3", 3); }
    else muetze(c, 888, gy - 30, 1);
  }
  function muetze(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#a83a52"; c.beginPath(); c.moveTo(-19, 4); c.quadraticCurveTo(-14, -24, 0, -25); c.quadraticCurveTo(14, -24, 19, 4); c.fill(); rund(c, -22, 0, 44, 8, 4, "#fff1cf"); kreis(c, 0, -26, 6, "#fff1cf"); for (let i = -1; i < 2; i++) linie(c, [[i * 9, -4], [i * 7, -16]], "#c9586f", 2); c.restore(); }

  function laube(c, abend) {
    const { x, y, b, h } = K.LAUBE, u = y + h;
    form(c, "#0003", [[x + 12, u], [x + b + 26, u + 2], [x + b + 26, y + 70], [x + b, y + 50]]);
    c.fillStyle = "#a94c32"; c.fillRect(x + 8, y + 48, b - 16, h - 48);
    for (let i = 0; i < 8; i++) { c.fillStyle = "#8f3d28"; c.fillRect(x + 8, y + 58 + i * 14, b - 16, 2); }
    c.fillStyle = "#7f3523"; c.fillRect(x + 8, y + 48, b - 16, 14);
    // Tür
    rund(c, x + 62, y + 78, 48, u - y - 78, 3, "#fff1cf"); rund(c, x + 67, y + 83, 38, u - y - 83, 2, "#4d7a2f"); rund(c, x + 72, y + 89, 28, 24, 2, abend ? "#ffd766" : "#bfe0e0"); kreis(c, x + 98, y + 126, 2.6, "#f6c445");
    // Fenster
    [18, 122].forEach(d => { rund(c, x + d, y + 84, 34, 34, 2, "#fff1cf"); rund(c, x + d + 4, y + 88, 26, 26, 1, abend ? "#ffd766" : "#a9d3d6"); c.fillStyle = "#fff1cf"; c.fillRect(x + d + 15, y + 88, 3, 26); rund(c, x + d - 3, y + 118, 40, 9, 2, "#6b3a20"); for (let k = 0; k < 4; k++) kreis(c, x + d + 3 + k * 9, y + 117, 5, k % 2 ? "#f2708a" : "#ffd25a"); });
    // Dach
    form(c, "#4b3a35", [[x - 8, y + 56], [x + 18, y - 26], [x + b - 18, y - 26], [x + b + 8, y + 56]]); form(c, "#66504a", [[x - 8, y + 50], [x + 18, y - 30], [x + b - 18, y - 30], [x + b + 8, y + 50]]);
    for (let i = 1; i < 5; i++) { const q = y - 30 + i * 16, e = i * 5.2; linie(c, [[x + 18 - e, q], [x + b - 18 + e, q]], "#57433e", 2.5); }
    form(c, "#7b635c", [[x + 18, y - 30], [x + 50, y - 30], [x + 34, y + 50], [x - 8, y + 50]]);
    // Schild
    rund(c, x + 56, y + 8, 60, 30, 4, "#2e4b2c"); c.strokeStyle = "#f6c445"; c.lineWidth = 2; c.strokeRect(x + 60, y + 12, 52, 22); c.fillStyle = "#ffe9b8"; c.font = "700 24px 'Grenze Gotisch',serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("17", x + 86, y + 24);
  }
  function kompost(c, voll) {
    const { x, y, b, h } = K.KOMPOST;
    form(c, "#0003", [[x + 6, y + h], [x + b + 16, y + h + 4], [x + b + 14, y + 26], [x + b, y + 16]]);
    c.fillStyle = "#4a2d17"; c.fillRect(x + 4, y + 8, b - 8, h - 14);
    kreis(c, x + b / 2, y + 26, b / 2 - 8, "#5f3b1f", 24); kreis(c, x + b / 2 - 12, y + 18, 26, "#75492a", 12);
    [["#8fbf4a", 30, 20], ["#e2402b", 62, 14], ["#fff1cf", 82, 28], ["#f0a33a", 48, 32]].forEach(([f, a, d]) => kreis(c, x + a, y + d, 5, f, 3.4, a));
    for (let i = 0; i < 4; i++) { rund(c, x, y + 32 + i * 13, b, 10, 2, "#8a5a2e"); rund(c, x, y + 32 + i * 13, b, 6, 2, "#b27a42"); }
    [0, b - 10].forEach(d => { rund(c, x + d, y + 6, 10, h, 2, "#7a4b26"); rund(c, x + d, y + 6, 4, h, 2, "#a06d3b"); });
    if (voll) { rund(c, x + b + 2, y + h - 28, 26, 26, 3, "#7e8b92"); kreis(c, x + b + 15, y + h - 28, 14, "#4a2d17", 6); c.strokeStyle = "#a9b6bc"; c.lineWidth = 2.5; c.beginPath(); c.arc(x + b + 15, y + h - 28, 14, 3.14, 6.28); c.stroke(); }
  }

  function werkzeug(c, w) { // Ursprung = Griff, zeigt nach oben
    if (w === "hacke") { linie(c, [[0, 14], [0, -20]], "#a8763d", 4); form(c, "#8e9aa0", [[-3, -23], [14, -21], [15, -12], [10, -15], [-3, -17]]); }
    if (w === "kanne") { form(c, "#4b8f8c", [[-10, -8], [8, -8], [10, 10], [-12, 10]]); linie(c, [[9, 5], [21, -9]], "#3c7976", 4.5); linie(c, [[17, -11], [25, -6]], "#6fb3ae", 4); c.strokeStyle = "#3c7976"; c.lineWidth = 3; c.beginPath(); c.arc(-2, -9, 8, 3.14, 6.28); c.stroke(); form(c, "#6fb3ae", [[-10, -8], [-4, -8], [-5, 10], [-12, 10]]); }
    if (w === "saat") { rund(c, -10, -12, 20, 26, 2, "#fff1cf"); c.fillStyle = "#4d7a2f"; c.fillRect(-10, -12, 20, 7); kreis(c, 0, 5, 5.5, "#d8325c"); blatt(c, 0, 1, 8, 4, -.3, "#5c9a34"); blatt(c, 0, 1, 8, 4, .4, "#5c9a34"); }
    if (w === "deko") { c.save(); c.translate(-2, 12); c.scale(.62, .62); deko(c, "topf", 0, 0); c.restore(); }
    if (w === "schere") { linie(c, [[-7, 13], [4, -20]], "#9aa7ad", 5); linie(c, [[7, 13], [-4, -20]], "#c5d0d4", 5); linie(c, [[-8, 15], [-4, 3]], "#c8402c", 6); linie(c, [[8, 15], [4, 3]], "#e05c42", 6); kreis(c, 0, -5, 2.4, "#6d7a80"); }
  }

  function spieler(c, s, w, t) {
    const { x, y } = s, g = s.laeuft ? Math.sin(t * 12) : 0, d = s.blick < 0 ? -1 : 1, hop = s.laeuft ? Math.abs(g) * 2.5 : 0;
    kreis(c, x + 3, y + 1, 16, "#0003", 6);
    c.save(); c.translate(x, y - hop); c.scale(d, 1);
    rund(c, -9 + g * 3, -13, 8, 14 + (g > 0 ? 0 : -2), 3, "#c8402c"); rund(c, 2 - g * 3, -13, 8, 14 + (g < 0 ? 0 : -2), 3, "#a83220");
    rund(c, -11, -34, 23, 24, 7, "#3f6fa0"); rund(c, -11, -36, 23, 10, 5, "#f4e2b0"); rund(c, -7, -34, 3.5, 11, 1, "#345d87"); rund(c, 5, -34, 3.5, 11, 1, "#345d87"); rund(c, -11, -28, 7, 18, 5, "#5686b6");
    kreis(c, 0, -44, 11, "#e9b48a"); kreis(c, 4, -44, 1.6, "#38220f"); kreis(c, 9, -44, 1.5, "#38220f"); kreis(c, 7, -40, 2.4, "#d98f6a", 1.5);
    kreis(c, 0, -51, 19, "#c4902f", 6.5); kreis(c, -1, -52, 18, "#eabf55", 5.6); kreis(c, 0, -55, 10, "#eabf55", 8); c.fillStyle = "#c8402c"; c.fillRect(-10, -55, 20, 3.4);
    // Arm mit Werkzeug
    const a = s.schwung > 0 ? Math.sin((1 - s.schwung) * 3.14) * 1.5 : 0;
    c.translate(9, -26); c.rotate(a + .15); linie(c, [[-2, -2], [7, 4]], "#f4e2b0", 6); kreis(c, 9, 5, 3.6, "#e9b48a"); c.translate(10, 3); c.scale(.85, .85); werkzeug(c, w); c.restore();
  }

  function kowalke(c, k, t) {
    const { x, y } = k;
    if (k.ruht) { // im Liegestuhl
      c.save(); c.translate(896, K.LIEGE_Y - 12); c.rotate(-.4);
      rund(c, -30, -6, 48, 18, 8, "#8d6aa8"); rund(c, -44, -2, 18, 10, 4, "#6b4a3a"); kreis(c, 26, 0, 11, "#eec3a2"); kreis(c, 33, -3, 9, "#c9c4c6"); linie(c, [[23, -2], [28, -2]], "#38220f", 1.8); c.restore();
      if (!k.wut) { c.fillStyle = "#fff6dd"; c.font = "700 20px 'Alegreya Sans'"; for (let i = 0; i < 3; i++) { const p = (t * .35 + i / 3) % 1; c.globalAlpha = Math.sin(p * 3.14); c.fillText("z", 908 + p * 16 + i * 3, K.LIEGE_Y - 48 - p * 34); } c.globalAlpha = 1; }
      return;
    }
    const g = k.laeuft ? Math.sin(t * 8) : 0;
    kreis(c, x + 3, y + 1, 16, "#0003", 6);
    c.save(); c.translate(x, y); if (k.wut) c.translate(Math.sin(t * 60) * 1.6, 0);
    rund(c, -8 + g * 2, -9, 7, 10, 3, "#6b4a3a"); rund(c, 2 - g * 2, -9, 7, 10, 3, "#573a2c");
    form(c, "#7f5c9b", [[-10, -36], [10, -36], [15, -6], [-15, -6]]); form(c, "#9d7bb8", [[-10, -36], [-3, -36], [-6, -6], [-15, -6]]);
    for (let i = 0; i < 8; i++) kreis(c, -9 + i % 3 * 8, -30 + (i / 3 | 0) * 9, 1.5, "#f0dcf5");
    rund(c, -17, -28, 13, 17, 2, "#8a5a2a"); rund(c, -15, -25, 9, 13, 1, "#fffdf4"); linie(c, [[-13, -21], [-8, -21]], "#999", 1.2); linie(c, [[-13, -17], [-8, -17]], "#999", 1.2);
    kreis(c, 0, -54, 7, "#b3adb0"); kreis(c, 0, -45, 11.5, "#d3ced0"); kreis(c, -1, -42, 9.5, "#eec3a2");
    [-6, 3].forEach(q => { c.strokeStyle = "#7d2f1d"; c.lineWidth = 1.8; c.beginPath(); c.arc(q, -43, 3.6, 0, 7); c.stroke(); kreis(c, q - 1, -43, 1.2, "#38220f"); });
    linie(c, k.wut ? [[-6, -35], [-1, -37], [4, -35]] : [[-5, -36], [2, -36]], "#8a3a2c", 1.7); c.restore();
  }

  function blase(c, text, x, y, laut, von = 0, bis = K.B) { // von, bis: sichtbarer Ausschnitt
    c.font = "700 17px 'Alegreya Sans',sans-serif"; const z = [""]; text.split(" ").forEach(w => { const p = z[z.length - 1]; if (c.measureText(p + " " + w).width > 190) z.push(w); else z[z.length - 1] = p ? p + " " + w : w; });
    const b = Math.max(...z.map(q => c.measureText(q).width)) + 26, h = z.length * 20 + 16, l = Math.max(von + 8, Math.min(x - b + 20, bis - b - 8)), o = Math.max(6, y - h - 14); x = Math.min(x, l + b - 6);
    form(c, "#0003", [[l + 5, o + h], [l + b, o + 6], [l + b + 3, o + h + 4], [l + 4, o + h + 4]]);
    rund(c, l, o, b, h, 9, laut ? "#c8402c" : "#fffdf4"); form(c, laut ? "#c8402c" : "#fffdf4", [[x - 22, o + h - 2], [x - 4, o + h - 2], [x - 2, o + h + 12]]);
    c.fillStyle = laut ? "#fff" : "#38220f"; c.textAlign = "left"; c.textBaseline = "middle"; z.forEach((q, i) => c.fillText(q, l + 13, o + 19 + i * 20));
  }

  /* --- große Bilder für Dialoge --- */
  function portrait(c, st) {
    const g = c.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, "#f7cf87"); g.addColorStop(1, "#f0a36b"); c.fillStyle = g; c.fillRect(0, 0, 200, 260);
    kreis(c, 158, 48, 24, "#ffe9b0"); for (let i = 0; i < 9; i++) kreis(c, i * 27, 196 - rnd(i) * 14, 26, i % 2 ? "#6f9440" : "#7fa54a"); c.fillStyle = "#6f9440"; c.fillRect(0, 200, 200, 60);
    form(c, "#7f5c9b", [[26, 260], [40, 200], [76, 180], [124, 180], [162, 200], [176, 260]]); form(c, "#9d7bb8", [[26, 260], [40, 200], [76, 180], [84, 182], [62, 260]]);
    for (let i = 0; i < 14; i++) kreis(c, 50 + i * 37 % 112, 206 + (i * 23) % 50, 3, "#f0dcf5");
    form(c, "#fff6dd", [[78, 180], [100, 204], [122, 180], [112, 170], [88, 170]]); rund(c, 88, 156, 24, 30, 8, "#dca887");
    kreis(c, 100, 48, 25, "#b3adb0", 22); kreis(c, 94, 43, 12, "#d0cacd", 9); kreis(c, 100, 104, 53, "#bdb7ba", 56); kreis(c, 100, 118, 43, "#eec3a2", 50);
    c.fillStyle = "#c9c3c6"; c.beginPath(); c.moveTo(52, 112); c.quadraticCurveTo(56, 60, 104, 60); c.quadraticCurveTo(146, 62, 148, 112); c.quadraticCurveTo(132, 82, 100, 80); c.quadraticCurveTo(66, 84, 52, 112); c.fill();
    linie(c, [[70, 74], [98, 64]], "#e6e1e3", 3); kreis(c, 57, 126, 5, "#eec3a2", 9); kreis(c, 143, 126, 5, "#dca887", 9); kreis(c, 57, 137, 3, "#f6c445"); kreis(c, 143, 137, 3, "#f6c445");
    const m = st === "milde", e = st === "empoert", w = st === "ertappt";
    if (m || w) { kreis(c, 72, 137, 9, "#f08c7a88", 6); kreis(c, 128, 137, 9, "#f08c7a88", 6); }
    [82, 118].forEach((x, i) => { kreis(c, x, 117, 14, "#fffdf6", 12); const s = i ? 1 : -1;
      if (m) { c.strokeStyle = "#38220f"; c.lineWidth = 3; c.beginPath(); c.arc(x, 121, 6.5, 3.5, 5.9); c.stroke(); } else kreis(c, x + (w ? 6 : 0), 118, w ? 4 : 4.6, "#38220f");
      if (st === "streng") form(c, "#dca887", [[x - 14, 105], [x + 14, 105], [x + 13, 112], [x - 13, 112]]);
      c.strokeStyle = "#7d2f1d"; c.lineWidth = 3.6; c.beginPath(); c.ellipse(x, 117, 15.5, 13.5, 0, 0, 7); c.stroke();
      linie(c, e ? [[x + s * 14, 90], [x - s * 10, 100]] : w ? [[x + s * 12, 96], [x - s * 8, 90]] : [[x - 11, 97], [x + 11, m ? 95 : 98]], "#8f888c", 5); });
    linie(c, [[97, 115], [103, 115]], "#7d2f1d", 3.6); linie(c, [[101, 122], [106, 136], [98, 138]], "#cf9774", 3);
    if (e) kreis(c, 100, 153, 11, "#7d2f1d", 6); else linie(c, m ? [[87, 150], [94, 155], [106, 155], [114, 149]] : w ? [[90, 153], [97, 150], [104, 154], [111, 151]] : [[88, 154], [112, 153]], "#a34a38", 3.6);
    if (w) tropfen(c, 146, 92, 6);
    c.save(); c.translate(150, 226); c.rotate(-.12); rund(c, -28, -40, 56, 78, 4, "#8a5a2a"); rund(c, -23, -32, 46, 68, 2, "#fffdf4"); rund(c, -11, -45, 22, 11, 3, "#9aa7ad"); for (let i = 0; i < 4; i++) { linie(c, [[-8, -18 + i * 13], [16, -18 + i * 13]], "#b9ac90", 2); linie(c, [[-18, -19 + i * 13], [-16, -16 + i * 13], [-12, -22 + i * 13]], "#c8402c", 2); } c.restore();
  }
  function kuerbisbild(c) {
    c.fillStyle = "#a9c763"; c.fillRect(0, 0, 560, 260); for (let i = 0; i < 8; i += 2) { c.fillStyle = "#9cbc56"; c.fillRect(i * 70, 0, 70, 260); }
    form(c, "#4e7796", [[60, 260], [96, 40], [210, 4], [360, 0], [470, 60], [510, 260]]); form(c, "#3e6380", [[380, 0], [470, 60], [510, 260], [450, 260]]);
    kuerbis(c, 280, 150, 118); muetze(c, 280, 62, 2.3);
    [[235, 0], [318, 0]].forEach(([x]) => { kreis(c, x, 138, 7, "#5b2a0a", 9); kreis(c, x - 2, 134, 2.4, "#fff"); }); c.strokeStyle = "#5b2a0a"; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.arc(277, 156, 22, .5, 2.6); c.stroke();
    c.save(); c.translate(400, 212); c.rotate(-.07); rund(c, -52, -22, 104, 42, 3, "#fffdf4"); c.fillStyle = "#7d2f1d"; c.font = "700 30px 'Grenze Gotisch',serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Günther", 0, 0); c.restore();
    form(c, "#dba866", [[0, 0], [62, 0], [40, 260], [0, 260]]); form(c, "#b57a3c", [[62, 0], [74, 0], [52, 260], [40, 260]]); form(c, "#eabf80", [[560, 0], [506, 0], [506, 260], [560, 260]]); form(c, "#b57a3c", [[498, 0], [506, 0], [506, 260], [498, 260]]);
  }
  return { boden, feld, pflanze, tropfen, faehnchen, rasenplatz, deko, hecke, heckenOberkante, zaun, nachbarin, laube, kompost, werkzeug, spieler, kowalke, blase, portrait, kuerbisbild, kreis, rnd };
})();
