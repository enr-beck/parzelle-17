"use strict";
/* Bots spielen ganze Wochen mit echten Tastatur- und Mauseingaben und prüfen den Ausgang.
   Alle: node tests/weeks.js   (läuft parallel, etwa 4 bis 5 Minuten)
   Einzeln: node tests/weeks.js lazy pumpkinFriend */
const { chromium, ok, finish, newPage, reload, image, dialogShown, click, fieldCenter, TIMEOUT } = require("./helpers");
const RIPE_DAYS = { radish: 2, lettuce: 3, tomato: 5 };

class Bot {
  constructor(page, name) { this.page = page; this.name = name; }
  state() { return this.page.evaluate(() => ({ ...parzelle17.state, open: parzelle17.dialogOpen, kowalkeY: parzelle17.neighbor.y })); }
  wait(ms) { return this.page.waitForTimeout(ms); }
  async press(t) { await this.page.keyboard.press(t); await this.think(); }
  /* Die Uhr läuft nur beim Gehen. Was der Bot sonst an Zeit verbraucht, hängt davon ab, wie ausgelastet der Rechner ist, und zählt deshalb nicht.
     Damit die Woche nicht leichter wird, kostet jeder Handgriff statt dessen fest 0,3 Sekunden Bedenkzeit */
  steadyClock() { return this.page.evaluate(() => { const pace = BALANCE.MINUTES_PER_SECOND; window.think = () => { if (!parzelle17.dialogOpen) parzelle17.state.clock += pace * .3; }; Object.defineProperty(BALANCE, "MINUTES_PER_SECOND", { get: () => parzelle17.state.walking ? pace : 0 }); }); }
  think() { return this.page.evaluate(() => window.think?.()); }

  /* Dialogoption nach Text wählen, ohne Text die erste */
  async option(text) {
    await dialogShown(this.page); await this.wait(200);
    const list = await this.page.$$eval("#dialog-options button", l => l.map(b => [b.textContent, b.disabled]));
    const i = text ? list.findIndex(([t, disabled]) => t.includes(text) && !disabled) : 0;
    if (i < 0) throw Error(`Option „${text}“ fehlt: ${JSON.stringify(list)}`);
    await this.page.keyboard.press(String(i + 1)); await this.wait(60);
  }
  /* Neue Partie annehmen, mit festen statt zufälligen Zusatzregeln */
  async begin(extraRules = [], steady = true) {
    if (steady) await this.steadyClock();
    await this.page.evaluate(z => { parzelle17.state.extraRules = z; parzelle17.render(); }, extraRules);
    await this.option(); await this.option();
  }
  /* Mit gehaltenen Lauftasten zu einem Punkt */
  async walk(x, y) {
    for (const [axis, goal, minus, plus] of [["x", x, "a", "d"], ["y", y, "w", "s"]]) {
      let previous = null, stuck = 0;
      for (let i = 0; i < 300; i++) {
        const s = await this.state(), d = goal - s[axis];
        if (s.open || Math.abs(d) < 10) break;
        if (previous !== null && Math.abs(previous - s[axis]) < .5 && ++stuck > 4) break;
        previous = s[axis];
        const t = d < 0 ? minus : plus;
        await this.page.keyboard.down(t); await this.wait(Math.min(120, Math.abs(d) * 4)); await this.page.keyboard.up(t);
      }
    }
  }
  async toField(i) { const [x, y] = fieldCenter(i); await this.walk(x, y + 10); }
  async enterHut() { await this.walk(218, 320); await this.walk(114, 290); await this.press("e"); }
  async sleep() { await this.enterHut(); await this.option("Schlafen"); await this.wait(900); await this.option(); }
  async cutHedge(n = 1) { await this.walk(500, 138); await this.press("4"); for (let i = 0; i < n; i++) await this.cut(); }
  /* Ein Schnitt. Unter Last kommt ein Tastendruck manchmal zu früh, dann noch einmal */
  async cut() {
    const { hedge } = await this.state();
    for (let i = 0; i < 3; i++) { await this.press("e"); if (await this.page.waitForFunction(h => parzelle17.state.hedge < h, hedge, { timeout: 1500 }).then(() => true, () => false)) return; }
    throw Error(`Hecke lässt sich nicht schneiden, ${hedge} cm`);
  }
  /* Tagesgespräch mit der jeweils freundlichsten Antwort */
  async speech() {
    await this.walk(775, Math.max(200, Math.min(430, (await this.state()).kowalkeY)));
    await this.walk(775, (await this.state()).kowalkeY); await this.press("e"); await dialogShown(this.page);
    const i = await this.page.evaluate(() => {
      const plain = t => t.replace(/[„“‚‘]/g, ""), text = plain(document.querySelector("#dialog-text").textContent), g = Object.values(TEXT_POOL.talks).flat().find(x => text.includes(plain(x.says))); // Zitate im Zitat erscheinen mit halben Anführungszeichen
      return g.answers.map((a, k) => [a.p, k]).sort((a, b) => b[0] - a[0])[0][1];
    });
    await this.wait(200); await this.page.keyboard.press(String(i + 1)); await this.wait(100); await this.option("Weiter");
    await this.wait(100); if ((await this.state()).open) await this.option("geordneten");
  }
  /* Durch die Begehung bis zum Bescheid; „objection“ wird in der Anhörung gewählt */
  async untilVerdict(objection) {
    for (let i = 0; i < 30; i++) {
      await dialogShown(this.page); await this.wait(200);
      const s = await this.state(); if (s.phase === "ended") { await image(this.page, this.name + "_end"); return s.outcome; }
      const present = objection && (await this.page.textContent("#dialog-options")).includes(objection);
      await this.option(present ? objection : undefined);
    }
    throw Error("Begehung endet nicht");
  }
  async inspection(objection) { await this.enterHut(); await this.option("Begehung"); return this.untilVerdict(objection); }
}
const isPlanted = s => s.fields.filter(f => f.crop || f.harvested).length;
const nearQuiet = s => s.clock >= 770 && s.clock < 900;

/* Sorgfältig, nur Tastatur: 16 Felder, drei Heckenschnitte, kein Lärm */
async function exemplary(b) {
  await b.begin();
  // Brombeeren liegen jede Partie anders: 16 Felder ohne sie wählen, sonst reicht die Energie nicht sicher
  const plan = (await b.state()).fields.map((f, i) => f.soil === "wild" ? i : -1).filter(i => i >= 0).slice(0, 16);
  const crop = i => plan.indexOf(i) < 8 ? "radish" : "lettuce";
  for (let day = 1; day <= 7; day++) {
    let s; await b.speech(); if (day === 3 || day === 5 || day === 6) await b.cutHedge();
    for (const i of plan) { const f = (await b.state()).fields[i]; if (f.crop && f.growth >= RIPE_DAYS[f.crop]) { await b.toField(i); await b.press("e"); } }
    for (const i of plan) { s = await b.state(); if (s.energy < 1) break; if (s.fields[i].crop && !s.fields[i].wet) { await b.toField(i); await b.press("2"); await b.press("e"); } }
    s = await b.state();
    if (Object.values(s.stock).some(Boolean)) { await b.enterHut(); await b.option("verkaufen"); await b.option("verkaufen"); await b.wait(150); await b.option("hinaus"); }
    const openFirst = (await b.state()).fields, order = [...plan].sort((x, y) => !!openFirst[x].harvested - !!openFirst[y].harvested);
    for (const i of order) {
      s = await b.state(); if (s.energy < 2) break;
      if (s.fields[i].crop || (s.fields[i].harvested && day > 5)) continue;
      for (let k = 0; k < 3; k++) { s = await b.state(); if (s.energy < 1 || s.fields[i].soil === "tilled" || nearQuiet(s)) break; await b.toField(i); await b.press("1"); await b.press("e"); }
      s = await b.state(); if (s.fields[i].soil !== "tilled" || s.energy < 1 || s.money < (crop(i) === "lettuce" ? 2 : 1)) continue;
      await b.toField(i); if (s.tool !== "seed") await b.press("3");
      while ((await b.state()).selectedCrop !== crop(i)) await b.press("3");
      await b.press("e"); if (s.energy > 1) { await b.press("2"); await b.press("e"); }
    }
    if (day < 7) await b.sleep();
  }
  return b.inspection();
}
/* Schläft die ganze Woche */
async function lazy(b) { await b.begin(); for (let t = 1; t < 7; t++) await b.sleep(); return b.inspection(); }

/* Zu wenige Felder und einmal Lärm, dafür jeden Tag ein gutes Gespräch */
async function tolerated(b) {
  await b.begin();
  for (let day = 1; day <= 7; day++) {
    await b.speech();
    if (day <= 2) for (let i = 0; i < 16; i++) {
      const s = await b.state(); if (s.energy < 3 || s.money < 1) break; if (s.fields[i].crop || s.fields[i].soil === "thorns") continue;
      await b.toField(i); for (const t of ["1", "e", "3", "e", "2", "e"]) await b.press(t);
    }
    if (day === 2) {
      while ((await b.state()).clock < 780) { await b.enterHut(); await b.option("Kaffee"); }
      await b.toField((await b.state()).fields.findIndex((f, i) => i > 15 && f.soil !== "tilled")); await b.press("1"); await b.press("e");
      if ((await b.state()).disturbances !== 1) throw Error("Lärm in der Mittagsruhe wurde nicht gezählt");
      await image(b.page, "noise");
    }
    if (day === 5) await b.cutHedge(3);
    if (day < 7) await b.sleep();
  }
  return b.inspection();
}
/* Nur Maus. Findet in der Mittagsruhe den Kürbis und bestellt 16 Felder. kind: friend, leverage oder late */
async function pumpkin(b, kind, hedge, extraRules) {
  await b.begin(extraRules); const p = b.page;
  const hut = async () => { await click(p, 114, 200); await dialogShown(p); }, gap = async () => { await click(p, 790, 520); await dialogShown(p); };
  const use = async (tool, i) => {
    await p.click(`#tools>button:has-text("${tool}")`);
    const before = await b.state(), basketTotal = l => Object.values(l).reduce((x, y) => x + y);
    await click(p, ...fieldCenter(i));
    await p.waitForFunction(([e, k]) => parzelle17.state.energy < e || Object.values(parzelle17.state.stock).reduce((x, y) => x + y) > k, [before.energy, basketTotal(before.stock)], { timeout: TIMEOUT });
    await b.think();
  };
  await gap(); if ((await b.state()).pumpkin !== "unknown") throw Error("Kürbis schon entdeckt, obwohl Frau Kowalke wach ist"); await b.option();
  await click(p, 110, 460); await p.waitForFunction(() => parzelle17.state.compost, null, { timeout: TIMEOUT });
  while ((await b.state()).clock < 780) { await hut(); await b.option("Kaffee"); }
  await gap(); await b.wait(200); await image(p, "pumpkin"); await b.option();
  for (let day = 1; day <= 7; day++) {
    let s;
    if (day === 2 && kind !== "late") { s = await b.state(); await click(p, 840, s.kowalkeY - 25); await b.option("Riesenkürbis"); await b.option(kind === "friend" ? "wunderschön" : "14 b"); await b.option(); }
    if (day === 3) {
      for (let i = 0; i < 48; i++) { const f = (await b.state()).fields[i]; if (f.crop && f.growth >= RIPE_DAYS[f.crop]) await use("Hacke", i); }
      await hut(); await b.option("verkaufen"); await b.option("verkaufen"); await b.wait(150); await b.option("hinaus");
    }
    if (day >= 2 && day <= 5) for (let i = 0, added = 0; i < 48; i++) {
      s = await b.state(); if (s.energy < 3 || s.clock > 765 || isPlanted(s) >= 16 || (day === 2 && added >= 3)) break;
      if (s.fields[i].soil !== "wild") continue;
      added++; await use("Hacke", i); await use("Saatgut", i); if (day === 2) await use("Gießkanne", i);
    }
    if (hedge && day === 6) {
      await p.click('#tools>button:has-text("Heckenschere")');
      for (let k = 0; k < 3; k++) { const h = (await b.state()).hedge; await click(p, 500, 70); await p.waitForFunction(x => parzelle17.state.hedge < x, h); await b.wait(400); }
    }
    await hut(); if (day < 7) { await b.option("Schlafen"); await b.wait(900); await b.option(); } else await b.option("Begehung");
  }
  return b.untilVerdict(kind === "late" ? "Riesenkürbis" : undefined);
}
/* Symmetriegebot, Grußpflicht und Feierabendgebot zugleich: acht spiegelbildliche Feldpaare mit Radieschen, jeden Tag ein Gespräch, abends ruht das Werkzeug */
async function newAmendments(b) {
  await b.begin(["symmetry", "greeting", "afterHours"]); const s0 = await b.state(), hits = i => s0.fields[i].soil === "thorns" ? 2 : 1, twin = i => i + 7 - 2 * (i % 8);
  const pairs = s0.fields.map((_, i) => i).filter(i => i % 8 < 4).sort((x, y) => hits(x) + hits(twin(x)) - hits(y) - hits(twin(y))).slice(0, 8), plan = pairs.flatMap(i => [i, twin(i)]), watered = plan.slice(0, 4);
  for (let day = 1; day <= 7; day++) {
    let s; await b.speech(); if (day === 3 || day === 4 || day === 6) await b.cutHedge();
    if (day <= 2) for (const i of watered) if ((await b.state()).fields[i].crop) { await b.toField(i); await b.press("2"); await b.press("e"); } // die vier ersten bringen das Geld für den Rest
    if (day === 3) { for (const i of watered) { await b.toField(i); await b.press("e"); } await b.enterHut(); await b.option("verkaufen"); await b.option("verkaufen"); await b.wait(150); await b.option("hinaus"); }
    for (const i of plan) {
      for (let k = 0; k < 3; k++) { s = await b.state(); if (s.energy < 1 || s.fields[i].soil === "tilled" || nearQuiet(s) || s.clock > 1060) break; await b.toField(i); await b.press("1"); await b.press("e"); }
      s = await b.state(); if (s.fields[i].soil !== "tilled" || s.fields[i].crop || s.fields[i].harvested || s.energy < 1 || s.money < 1 || s.clock > 1060) continue;
      await b.toField(i); if (s.tool !== "seed") await b.press("3"); await b.press("e"); if (day === 1 && watered.includes(i)) { await b.press("2"); await b.press("e"); }
    }
    if (day < 7) await b.sleep();
  }
  return b.inspection();
}
/* Alle dreizehn Nachträge zugleich, in einer einzigen Woche mit Startgeld und üblicher Energie. Gelingt das, gelingt auch jede Auswahl von vieren.
   Die Reihen 1 bis 3 tragen Radieschen, Reihe 4 Tomaten als Abstand, die Reihen 5 und 6 Salat, alles spiegelbildlich und am Zaun entlang */
async function allAmendments(b) {
  await b.begin(await b.page.evaluate(() => Object.keys(BALANCE.EXTRA_RULES)));
  const sale = [0, 7, 1, 6], basket = sale.map(i => i + 8), plan = [...sale, ...basket, 16, 23, 24, 31, 32, 39, 40, 47], crop = i => i < 24 ? "radish" : i < 32 ? "tomato" : "lettuce";
  const isMorning = s => s.clock < 760, water = async i => { await b.toField(i); await b.press("2"); await b.press("e"); };
  for (let day = 1; day <= 7; day++) {
    let s; await b.speech(); if (day === 3 || day === 4 || day === 6) await b.cutHedge();
    for (const i of [...sale, ...basket]) { s = await b.state(); const f = s.fields[i]; if (f.crop && !f.wet && f.growth < 2 && s.energy && isMorning(s)) await water(i); }
    if (day !== 4) for (const i of [...sale, ...basket]) { const f = (await b.state()).fields[i]; if (f.crop && f.growth >= 2) { await b.toField(i); await b.press("e"); } } // donnerstags nichts Rotes
    s = await b.state(); if (s.money < 12 && s.stock.radish && sale.every(i => s.fields[i].harvested) && basket.every(i => !s.fields[i].harvested)) { await b.enterHut(); await b.option("verkaufen"); await b.option("verkaufen"); await b.wait(150); await b.option("hinaus"); }
    for (const i of plan) {
      for (let k = 0; k < 2; k++) { s = await b.state(); if (s.energy < 1 || s.fields[i].soil === "tilled" || nearQuiet(s) || s.clock > 1040) break; await b.toField(i); await b.press("1"); await b.press("e"); }
      s = await b.state(); if (s.fields[i].soil !== "tilled" || s.fields[i].crop || s.fields[i].harvested || s.energy < 1 || s.clock > 1040 || s.money < { radish: 1, lettuce: 2, tomato: 3 }[crop(i)]) continue;
      await b.toField(i); if (s.tool !== "seed") await b.press("3"); while ((await b.state()).selectedCrop !== crop(i)) await b.press("3");
      await b.press("e"); s = await b.state(); if (i < 16 && s.energy && isMorning(s)) await water(i);
    }
    if (day < 7) await b.sleep();
  }
  return b.inspection();
}
/* Mehrfach Lärm, danach kommt Frau Kowalke um 18 Uhr von selbst */
async function loud(b) {
  await b.begin([], false); await b.page.evaluate(() => { parzelle17.state.day = 7; parzelle17.state.clock = 13 * 60 + 1; });
  for (let i = 16; (await b.state()).disturbances < 3; i++) { await b.toField(i); await b.press("1"); await b.press("e"); }
  await b.page.evaluate(() => parzelle17.state.clock = 17 * 60 + 55); return b.untilVerdict();
}
/* Geschenke über Laube und Zaun, höchstens zwei am Tag */
async function gifts(b) {
  await b.begin(); await b.page.evaluate(() => parzelle17.state.stock = { radish: 1, lettuce: 1, tomato: 2 });
  await click(b.page, 114, 200); await b.option("Geschenkkorb"); await b.option("1 Tomate"); await b.option(); await b.option("hinaus");
  await click(b.page, 840, (await b.state()).kowalkeY - 25); await b.option("Gemüse"); await b.option("Salat"); await b.option();
  await b.wait(100); if ((await b.state()).open) await b.option("Später");
  await click(b.page, 840, (await b.state()).kowalkeY - 25); await dialogShown(b.page);
  const lockedOptions = await b.page.$$eval("#dialog-options button:disabled", l => l.map(x => x.textContent).join()), s = await b.state();
  return s.gifts === 2 && s.stock.tomato === 1 && lockedOptions.includes("Gemüse") ? "zwei, dann gesperrt" : JSON.stringify([s.gifts, s.stock, lockedOptions]);
}
/* Ein Tag ganz ohne Eingabe endet von selbst und übersteht das Neuladen */
async function clock(b) {
  await b.begin([], false); await b.page.waitForFunction(() => parzelle17.state.day === 2, null, { timeout: 200000 });
  await b.option(); await reload(b.page); const s = await b.state(); return s.open ? await b.page.textContent("#dialog-title") : `spielt an Tag ${s.day} weiter`;
}

// Name: [Bot, erwartetes Ergebnis]
const RUNS = {
  exemplary: [exemplary, "exemplary"],
  tolerated: [tolerated, "tolerated"],
  lazy: [lazy, "warning"],
  loud: [loud, "warning"],
  pumpkinFriend: [b => pumpkin(b, "friend", true), "pumpkinGodparent"],
  pumpkinLeverage: [b => pumpkin(b, "leverage", false), "standoff"],
  pumpkinLate: [b => pumpkin(b, "late", false), "standoff"],
  withAmendments: [b => pumpkin(b, "friend", true, ["cash", "privacy"]), "pumpkinGodparent"],
  newAmendments: [newAmendments, "exemplary"],
  allAmendments: [allAmendments, "exemplary"],
  gifts: [gifts, "zwei, dann gesperrt"],
  clock: [clock, "spielt an Tag 2 weiter"],
};
(async () => {
  const requested = process.argv.slice(2), unknown = requested.filter(n => !RUNS[n]);
  if (unknown.length) { console.log(`Unbekannt: ${unknown}. Möglich: ${Object.keys(RUNS).join(", ")}`); process.exitCode = 1; return; }
  const browser = await chromium.launch(), queue = requested.length ? requested : Object.keys(RUNS);
  const worker = async () => { // höchstens fünf Partien gleichzeitig
    for (let name; name = queue.shift();) {
      const [play, expected] = RUNS[name], start = Date.now(), page = await newPage(browser, name);
      try { const actual = await play(new Bot(page, name)); ok(`${name}: ${actual} (${Math.round((Date.now() - start) / 1000)} s)${actual === expected ? "" : `, erwartet: ${expected}`}`, actual === expected); }
      catch (e) { ok(`${name}: ${e.message}`, false); await image(page, name + "_error"); }
      await page.context().close();
    }
  };
  await Promise.all(Array.from({ length: 5 }, worker));
  await browser.close(); finish();
})();
