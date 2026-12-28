"use strict";
/* Saisonmodus: drei Wochen am Stück mit Neuladen, Freischaltungen, Dekoration, Nachträge, Abmahnungen, Szenen.
   Alle: node tests/season.js   (läuft parallel, etwa 1 bis 2 Minuten)
   Einzeln: node tests/season.js threeWeeks saveSlots
   Die Spieluhr läuft dabei dreimal so schnell. Die Bots versetzen den Spieler direkt an sein Ziel, Werkzeuge und Dialoge bedienen sie mit echten Eingaben. */
const { chromium, ok, finish, newPage, start, reload, image, dialogShown, click, fieldCenter } = require("./helpers");

class SeasonBot {
  constructor(page) { this.page = page; }
  state() { return this.page.evaluate(() => ({ ...parzelle17.state, open: parzelle17.dialogOpen })); }
  title() { return this.page.textContent("#dialog-title"); }
  text() { return this.page.textContent("#dialog-text"); }
  set(changes) { return this.page.evaluate(a => { Object.assign(parzelle17.state, a); parzelle17.render(); }, changes); }
  async option(text) {
    await dialogShown(this.page); await this.page.waitForTimeout(200);
    const list = await this.page.$$eval("#dialog-options button", l => l.map(b => [b.textContent, b.disabled]));
    const i = text ? list.findIndex(([t, disabled]) => t.includes(text) && !disabled) : 0;
    if (i < 0) throw Error(`Option „${text}“ fehlt in „${await this.title()}“: ${JSON.stringify(list)}`);
    await this.page.keyboard.press(String(i + 1)); await this.page.waitForTimeout(60);
  }
  async begin() { await start(this.page, "season"); await this.option("acht Wochen"); if ((await this.state()).open) await this.option("An die Arbeit"); }
  reload(mode = "season") { return reload(this.page, mode); }
  async toStart() { await this.page.keyboard.press("r"); await this.option("Startbildschirm"); }
  /* Wartet, bis das Spiel die nächste Eingabe annimmt: in Bildern statt Millisekunden, damit es auch unter Last stimmt */
  ready() { return this.page.evaluate(() => new Promise(f => { let n = 9; const count = () => n-- ? requestAnimationFrame(count) : f(); count(); })); }
  /* Werkzeug (Taste) auf einem Feld benutzen */
  async use(key, i) {
    if (key) await this.page.keyboard.press(key);
    const [x, y] = fieldCenter(i); await this.set({ x, y: y + 10 }); await this.page.keyboard.press("e"); await this.ready();
  }
  async sow(i, crop) { await this.set({ tool: "seed", selectedCrop: crop }); await this.use("", i); }
  async hut() { await this.set({ x: 114, y: 290 }); await this.page.keyboard.press("e"); await dialogShown(this.page); }
  async kowalke() { await this.page.evaluate(() => { const s = parzelle17.state; s.x = 775; s.y = parzelle17.neighbor.y; }); await this.page.keyboard.press("e"); await dialogShown(this.page); }
  /* Schlafen gehen, unterwegs eine fällige Szene mit der gewünschten Antwort; liefert deren Text */
  async sleep(response) {
    const day = (await this.state()).day, scene = []; await this.hut(); await this.option("Schlafen");
    for (let i = 0; i < 14 && (await this.state()).day === day; i++) {
      await dialogShown(this.page); scene.push(await this.text());
      const present = response && (await this.page.textContent("#dialog-options")).includes(response); await this.option(present ? response : undefined);
    }
    await this.page.waitForTimeout(800); await this.option(); return scene;
  }
  /* Durch die Begehung bis zum Bescheid */
  async inspection() {
    await this.hut(); await this.option("Begehung");
    for (let i = 0; i < 14; i++) { await dialogShown(this.page); const s = await this.state(); if (s.phase === "ended") return s.outcome; await this.option(); }
    throw Error("Begehung endet nicht");
  }
  /* Woche ohne Spielen zu Ende bringen: good = alles erfüllt */
  async shortWeek(good, changes = {}) {
    await this.page.evaluate(([good, a]) => {
      const s = parzelle17.state; s.day = 7; s.hedge = good ? 119 : 140; s.money = Math.min(s.money, 20); s.stock.radish = 4;
      s.fields.forEach((f, i) => { delete f.crop; f.soil = "tilled"; f.old = false; f.harvested = good; if (good && !f.decor && i < 3) Object.assign(f, { crop: ["radish", "tomato", "lettuce"][i], growth: 0 }); if (good && i === 9) Object.assign(f, { crop: "tomato", growth: 0 }); });
      Object.assign(s, a); parzelle17.render();
    }, [good, changes]);
    return this.inspection();
  }
  async untilWeek(n, good = true) { for (let s; (s = await this.state()).season.week < n;) { await this.shortWeek(good); await this.option(); if (good) await this.option(); await this.option("beginnen"); } }
}
const isPlanted = s => s.fields.filter(f => (f.crop || f.harvested) && !f.old).length;

/* Drei Wochen wirklich spielen, mit Neuladen mitten in der Woche, auf dem Bescheid, zwischen zwei Wochen und in der Pause */
async function threeWeeks(b) {
  await b.begin(); const talks = [], crops = { radish: 2, lettuce: 3, tomato: 5, carrot: 4, zucchini: 4 };
  const answers = { 1: "hereinkommen", 2: "sammeln", 3: "Plane" }, scenes = {};
  for (let week = 1; week <= 3; week++) {
    let s = await b.state();
    ok(`Woche ${week}: ${week - 1} Nachträge, Zähler auf null`, s.season.week === week && s.extraRules.length === week - 1 && s.disturbances === 0 && s.stats.gifts === 0 && isPlanted(s) === 0);
    await b.set({ extraRules: ["showBasket", "privacy"].slice(0, week - 1) }); // feste statt zufällige Nachträge
    for (let day = 1; day <= 7; day++) {
      await b.kowalke(); talks.push(await b.text()); await b.option(); await b.option(); if ((await b.state()).open) await b.option(await b.page.textContent("#dialog-options").then(t => t.includes("geordneten") ? "geordneten" : "Später"));
      s = await b.state();
      for (let i = 0; i < 48; i++) if (s.fields[i].crop && s.fields[i].growth >= crops[s.fields[i].crop]) await b.use("1", i);
      for (let i = 0; i < 48; i++) { s = await b.state(); if (s.energy < 1) break; if (s.fields[i].crop && !s.fields[i].wet) await b.use("2", i); }
      s = await b.state(); if (s.hedge + (7 - day) * 4 > 125 && s.energy && s.hedge >= 115) { await b.set({ x: 500, y: 138 }); await b.page.keyboard.press("4"); await b.page.keyboard.press("e"); await b.ready(); }
      if (week === 2 && day === 1) { // Dekoration per Taste auf ein Feld und per Mausklick auf den Rasen
        await b.set({ money: 60 }); await b.page.evaluate(() => { Object.assign(parzelle17.state.fields[20], { soil: "tilled", crop: undefined }); });
        await b.use("5", 20); await b.set({ decorKind: "gnome", x: 460, y: 530 }); await click(b.page, 460, 562); await b.page.waitForTimeout(400);
        s = await b.state(); ok("Dekoration auf Feld und Rasen, bezahlt", s.fields[20].decor === "pot" && s.season.lawn[3] === "gnome" && s.money === 32); await image(b.page, "season_decor");
      }
      const plan = week === 3 ? ["zucchini", "lettuce", "tomato"] : ["radish", "lettuce", "radish"];
      for (let i = 0; i < 48; i++) {
        s = await b.state(); if (s.energy < 4 || isPlanted(s) >= 18 || (s.clock > 760 && s.clock < 900)) break;
        const f = s.fields[i]; if (f.crop || f.decor || f.soil === "thorns" || (f.harvested && !f.old)) continue;
        const crop = [plan[i % 3], "radish"].find(a => ({ radish: 1, lettuce: 2, tomato: 3, zucchini: 4 })[a] <= s.money); if (!crop) break;
        if (f.soil === "wild") await b.use("1", i); await b.sow(i, crop); await b.use("2", i);
      }
      s = await b.state(); if (day < 6 && Object.values(s.stock).some(Boolean)) { await b.hut(); await b.option("Ernte verkaufen"); await b.option("verkaufen"); await b.option("hinaus"); }
      if (week === 2 && day === 3) { // mitten in der Woche
        const before = await b.state(); await b.reload(); const afterwards = await b.state();
        ok("Neuladen mitten in der Woche", !afterwards.open && afterwards.season.week === 2 && afterwards.day === 3 && ["money", "hedge", "relationship", "extraRules", "fields", "season"].every(k => JSON.stringify(before[k]) === JSON.stringify(afterwards[k])));
      }
      if (day < 7) { const t = await b.sleep(answers[week]); if (t.length) scenes[week] = t; }
    }
    if (week > 1) await b.set({ stock: { ...(await b.state()).stock, lettuce: 4 } });
    if ((await b.state()).hedge > 125) throw Error("Heckenplan reicht nicht: " + (await b.state()).hedge);
    const before = await b.state(), outcome = await b.inspection(); ok(`Woche ${week} ohne Abmahnung (${outcome}, ${isPlanted(before)} Felder, ${before.money} €, Beziehung ${before.relationship})`, outcome !== "warning");
    await image(b.page, `season_verdict${week}`); await b.reload();
    s = await b.state(); ok(`Woche ${week}: Neuladen auf dem Bescheid zählt nicht doppelt`, s.phase === "ended" && s.season.chronicle.length === week);
    await b.option("Vergünstigung"); await image(b.page, `season_choice${week}`);
    const choice = { 1: "zwerg", 2: "Zucchini", 3: "Gartenbank" }[week], id = { 1: "gnome", 2: "zucchini", 3: "bench" }[week];
    ok(`Woche ${week}: genau zwei Freischaltungen zur Wahl`, await b.page.locator("#dialog-options button").count() === 2); await b.option(choice);
    const earlier = s; await b.reload(); s = await b.state(); ok(`Woche ${week}: Freischaltung übersteht Neuladen`, s.season.unlocked[week - 1] === id && s.season.unlocked.length === week);
    if (week < 3) {
      ok(`Übergang nach Woche ${week}: Garten, Korb, Geld, Hecke und Kürbis bleiben`, s.phase === "transition" && s.season.week === week + 1 && s.hedge === earlier.hedge + 4 && s.money === Math.max(10, earlier.money) && s.pumpkin === earlier.pumpkin
        && Object.keys(earlier.stock).every(k => s.stock[k] === earlier.stock[k]) && s.fields.every((f, i) => f.crop === earlier.fields[i].crop && (!f.crop || f.old) && f.decor === earlier.fields[i].decor));
      await image(b.page, `season_change${week}`); await b.option("beginnen");
    }
  }
  const s = await b.state(); ok("nach Woche 3 ruht die Saison", s.phase === "paused" && await b.title() === "Zwischenbescheid"); await image(b.page, "season_pause");
  ok("21 verschiedene Gespräche", new Set(talks).size === 21);
  ok("je Woche eine Szene, die auf frühere Antworten eingeht", [1, 2, 3].every(w => scenes[w]?.length >= 4) && scenes[2][0].includes("Wasserwaage") && s.season.scenes[1] === "invited");
  ok("keine Platzhalter im Text", ![...talks, ...Object.values(scenes).flat()].some(t => /undefined|NaN|\{/.test(t)));
}

/* Beide Modi haben getrennte Spielstände, ein vorhandener Stand samt Ordner bleibt unberührt */
async function saveSlots(b) {
  await start(b.page); await b.option(); await b.option(); await b.set({ day: 4, money: 77 }); await b.toStart(); await start(b.page, "season"); await b.option("acht Wochen"); if ((await b.state()).open) await b.option();
  await b.set({ day: 2, money: 33 }); await b.page.reload();
  const cards = await b.page.textContent("#start-choices"); ok("Startbildschirm zeigt beide Stände", cards.includes("Tag 4 von 7") && cards.includes("Woche 1, Tag 2 von 7")); await image(b.page, "start");
  await start(b.page, "season"); let s = await b.state(); ok("Saison geht direkt weiter", !!s.season && !s.open && s.money === 33);
  await b.toStart(); await start(b.page); s = await b.state(); ok("Einzelwoche liegt daneben unverändert", !s.season && s.day === 4 && s.money === 77 && !s.open);
  await b.toStart(); await start(b.page, "season"); s = await b.state(); ok("und zurück in die Saison", !!s.season && s.money === 33);
  const a = await b.page.evaluate(() => parzelle17.records); ok("Ordner zählt Wochen und Saisons getrennt", a.started === 1 && a.season.started === 1);
  await b.toStart(); await b.page.getByRole("button", { name: "Woche neu beginnen" }).click(); await b.option("Ja"); await b.option("Zurück"); // Übergabe nicht angenommen
  ok("nicht angenommene Einzelwoche zählt nicht", await b.page.evaluate(() => parzelle17.records.started === 1 && JSON.parse(localStorage.getItem("parzelle17.week.v2")).money === 77));
  // Ordner aus der Zeit vor der Saison
  await b.page.evaluate(() => { addEventListener("pagehide", () => { const w = { outcome: "exemplary", rules: [["red", true]], violations: 0, harvest: 5, money: 9 }; localStorage.clear(); localStorage.setItem("parzelle17.records.v2", JSON.stringify({ started: 2, seen: { red: 1 }, texts: {}, weeks: [w, w] })); }); });
  await b.reload("week"); await b.option("nehme die Parzelle an"); await b.page.keyboard.press("f"); await dialogShown(b.page);
  ok("alter Aktenordner funktioniert weiter", (await b.text()).includes("abgeschlossen: 2")); await b.option();
}

/* Dritte Abmahnung: Parzelle weg. Vorher keine Freischaltung, aber es geht weiter */
async function warnings(b) {
  await b.begin();
  for (let week = 1; week <= 3; week++) {
    ok(`Abmahnung ${week}`, await b.shortWeek(false) === "warning" && (await b.title()).includes(["Erste", "Zweite", "Dritte"][week - 1]));
    if (week < 3) { await b.option("aufhängen"); const s = await b.state(); ok(`nach Abmahnung ${week} geht es ohne Freischaltung weiter`, s.phase === "transition" && !s.season.unlocked.length); await b.option("beginnen"); }
  }
  await image(b.page, "season_warning3"); await b.option("Schlüssel"); await dialogShown(b.page);
  ok("Parzelle weg", await b.title() === "Neuvergabe der Parzelle 17"); await image(b.page, "season_lost");
  await b.page.reload(); ok("auch nach Neuladen", (await b.page.textContent("#start-season")).includes("Die letzte Parzelle ist weg")); await start(b.page, "season"); await b.option("acht Wochen"); const s = await b.state(); ok("neue Saison beginnt bei null", s.season.week === 1 && s.season.warnings === 0 && s.season.number === 2);
}

/* Nachträge über alle acht Wochen und der Beweis, dass jede Kombination erfüllbar ist */
async function amendments(b) {
  await b.begin(); await b.page.evaluate(() => { BALANCE.SEASON.PLAYABLE = 8; }); const history = [];
  for (let week = 1; week <= 8; week++) {
    const s = await b.state(); history.push(s.extraRules); if (week === 8) break;
    await b.shortWeek(true); await b.option("Vergünstigung"); if ((await b.state()).phase === "ended") await b.option(); await b.option("beginnen");
  }
  ok("0, 1, 2, 3, 3, 3, 3, 3 Nachträge", history.map(z => z.length).join() === "0,1,2,3,3,3,3,3");
  ok("der älteste läuft aus, einer kommt dazu", history.slice(4).every((z, i) => z.slice(0, 2).join() === history[3 + i].slice(1).join() && !history[3 + i].includes(z[2])));
  ok("sieben verschiedene Nachträge", new Set(history.flat()).size === 7);
  // Ein Garten, der alle zehn zugleich erfüllt, erfüllt auch jede Auswahl daraus
  const r = await b.page.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.state)), ids = Object.keys(BALANCE.EXTRA_RULES);
    s.hedge = 119; s.money = 20; s.disturbances = 0; s.counters = { red: 0, watering: 0 }; s.stats.gifts = 0; Object.keys(s.stock).forEach(k => s.stock[k] = k === "radish" ? 4 : 0);
    s.fields = s.fields.map((_, i) => ({ soil: "tilled", ...(i % 8 === 7 ? { crop: "tomato", growth: 0 } : i < 5 ? { crop: "lettuce", growth: 0 } : i >= 40 && i < 45 ? { crop: "radish", growth: 0 } : {}) }));
    let wrong = 0, count = 0; const check = z => { count++; if (parzelle17.evaluateGarden({ ...s, extraRules: z }).count) wrong++; };
    ids.forEach((a, i) => { check([a]); ids.slice(i + 1).forEach((c, j) => { check([a, c]); ids.slice(i + j + 2).forEach(d => check([a, c, d])); }); });
    const W = BALANCE; return { wrong, count, hedge: W.SEASON.MONDAY_HEDGE_MIN + (W.DAYS - 1) * W.HEDGE_GROWTH >= W.EXTRA_RULES.privacy.min, seed: W.SEASON.MONDAY_MONEY_MIN >= W.CROPS.radish.seed, max: W.RULE_HEDGE_MAX - W.HEDGE_CUT >= W.EXTRA_RULES.privacy.min };
  });
  ok(`alle ${r.count} Kombinationen aus einem bis drei Nachträgen erfüllbar`, r.count === 175 && !r.wrong);
  ok("Mindestsichtschutz auch nach tiefstem Schnitt erreichbar, Fenster trifft jeder Schnitt", r.hedge && r.max); ok("montags reicht das Geld immer für Saatgut", r.seed);
}

/* Kürbis wirkt einmal, Duldung kostet Wohlwollen, Beziehung hat eine Obergrenze */
async function goodwill(b) {
  await b.begin(); await b.set({ pumpkin: "leverage" });
  const violate = async () => b.shortWeek(true, { disturbances: 5 });
  ok("Kürbis deckt den ersten Verstoß", await violate() === "standoff"); await b.option(); await b.option(); await b.option("beginnen");
  ok("den zweiten nicht mehr", await violate() === "warning"); await b.option(); await b.option("beginnen");
  await b.set({ relationship: 70 }); ok("Wohlwollen deckt einen Verstoß", await violate() === "tolerated"); const after = (await b.state()).relationship; ok("und ist danach verbraucht", after < 60);
  await b.option(); await b.option(); await b.page.reload(); await b.page.getByRole("button", { name: "Saison neu beginnen" }).click(); await b.option("Ja"); await b.option("acht Wochen"); if ((await b.state()).open) await b.option();
  await b.set({ relationship: 53 }); await b.kowalke(); await b.option(); await b.option(); let s = await b.state(); ok("Obergrenze der Woche hält", s.relationship === await b.page.evaluate(() => BALANCE.SEASON.RELATIONSHIP_CAPS[0]));
}

/* Neue Sorten, Vorwochenpflanzen, Zwerg, Bank, Spendendose, Umgraben */
async function cropsAndDecor(b) {
  await b.begin(); await b.untilWeek(3); let s = await b.state(); ok("gewählte Sorten stehen in der Leiste", s.season.unlocked.join() === "carrot,zucchini" && await b.page.locator("#seeds button.seed:visible").count() === 5);
  await b.page.evaluate(() => {
    const s = parzelle17.state; s.fields.forEach(f => { delete f.crop; f.harvested = false; f.soil = "tilled"; }); s.season.unlocked.push("pea", "bench", "gnome"); s.money = 200; s.extraRules = []; Object.keys(s.stock).forEach(k => s.stock[k] = 0); s.stock.pea = s.stock.zucchini = 0;
    Object.assign(s.fields[0], { crop: "lettuce", growth: 3, old: true }); Object.assign(s.fields[1], { crop: "zucchini", growth: 4, old: false }); Object.assign(s.fields[2], { crop: "tomato", growth: 1, old: true });
  }); await b.use("1", 0); s = await b.state(); ok("Ernte aus der Vorwoche zählt nicht als bestellt", s.stock.lettuce === 1 && isPlanted(s) === 1);
  await b.sow(0, "lettuce"); ok("neu gesät zählt das Feld", isPlanted(await b.state()) === 2);
  await b.use("1", 1); s = await b.state(); ok("Zucchini bleibt nach der Ernte stehen", s.stock.zucchini === 1 && s.fields[1].crop === "zucchini" && s.fields[1].growth === 2);
  await b.use("1", 2); await b.option("Umgraben"); ok("Umgraben räumt das Feld", !(await b.state()).fields[2].crop);
  await b.page.evaluate(() => { const s = parzelle17.state; s.season.unlocked.push("carrot"); Object.assign(s.fields[3], { crop: "pea", growth: 3, old: false }); }); await b.use("1", 3); await b.sow(3, "tomato");
  s = await b.state(); ok("nach Erbsen wächst die nächste Aussaat schneller", s.fields[3].crop === "tomato" && s.fields[3].growth === 1 && !s.fields[3].goodSoil);
  await b.sow(4, "carrot"); await b.use("2", 4); await b.sleep(); await b.sleep(); s = await b.state(); ok("einmal gießen reicht der Möhre zwei Nächte", s.fields[4].growth === 2 && !s.fields[4].wet);
  await b.set({ tool: "decor", decorKind: "bench", money: 100, energy: 5 }); await b.use("", 30); await b.set({ tool: "hoe" }); await b.use("", 30); s = await b.state(); ok("Bank gibt einmal Energie zurück", s.energy === 8 && s.money === 60); await b.use("", 30); ok("aber nur einmal am Tag", (await b.state()).energy === 8);
  await b.set({ tool: "decor" }); await b.use("", 30); s = await b.state(); ok("einpacken legt sie in den Schuppen", !s.fields[30].decor && s.season.decorStorage.bench === 1); await b.use("", 30); ok("erneut aufstellen ist kostenlos", (await b.state()).money === 60);
  await b.hut(); await b.option("Spendendose"); await image(b.page, "season_donation"); await b.option("danach bleiben 20"); await b.option("Zurück"); await b.option("hinaus"); s = await b.state(); ok("Spende bringt die Kasse auf die erlaubten 20 €", s.money === 20 && s.season.fund === 40);
  await b.set({ decorKind: "gnome" }); await b.use("", 18); await b.page.evaluate(() => { BALANCE.SEASON.PLAYABLE = 8; BALANCE.SEASON.WEEDS = 1; });
  await b.page.evaluate(() => { const s = parzelle17.state; s.day = 7; s.hedge = 140; }); await b.inspection(); await b.option("aufhängen"); s = await b.state();
  ok("rund um den Zwerg verwildert nichts", [9, 10, 11, 17, 19, 25, 26, 27].every(i => s.fields[i].soil === "tilled") && s.fields[46].soil === "wild");
}

/* Jede Lage ergibt in jeder Szene eine lesbare Folge mit mindestens zwei Antworten; Listen sind vollständig */
async function texts(b) {
  const errors = await b.page.evaluate(() => {
    const T = SEASON_TEXTS, A = BALANCE.SEASON, f = [], matches = (w, l) => !w || w.split(" ").every(x => x[0] === "!" ? !l.has(x.slice(1)) : l.has(x));
    const remember = n => T.scenes[n].answers.map(a => a.remember), keywords = new Set(["warm", "cold", "unknown", "discovered", "friend", "leverage", "donated", "tableSaved", "warned", ...Object.keys(A.DECOR), ...Object.keys(T.scenes).flatMap(remember)]);
    for (const [n, z] of Object.entries(T.scenes)) {
      [...z.pages, ...z.answers, ...z.after].forEach(x => (x.when || "").split(" ").filter(Boolean).forEach(w => keywords.has(w.replace("!", "")) || f.push(`Szene ${n}: unbekanntes Stichwort ${w}`)));
      for (const warmth of ["warm", "cold"]) for (const k of ["unknown", "discovered", "friend", "leverage"]) for (const m1 of remember(1)) for (const m2 of remember(2)) for (const money of [[], ["donated"], ["donated", "tableSaved"]]) {
        const l = new Set([warmth, k, ...(n > 1 ? [m1] : []), ...(n > 2 ? [m2, ...money] : [])]), s = z.pages.filter(x => matches(x.when, l)).length, a = z.answers.filter(x => matches(x.when, l)).length;
        if (s < 2 || a < 2 || a > 4) f.push(`Szene ${n} (${[...l]}): ${s} Seiten, ${a} Antworten`);
        z.answers.forEach(x => z.after.some(y => matches(y.when, new Set([...l, x.remember]))) || f.push(`Szene ${n}: kein Nachsatz nach ${x.remember}`));
      }
    }
    Object.keys(A.CROPS).forEach(s => T.gift[s] && T.unlock[s] || f.push("Text fehlt: " + s)); Object.keys(A.DECOR).forEach(d => T.decor[d]?.shout && T.decor[d].look || f.push("Text fehlt: " + d));
    Object.keys(TEXTS.outcomes).forEach(e => T.verdicts[e]?.length || f.push("Bescheid fehlt: " + e)); for (let w = 1; w <= A.PLAYABLE; w++) if (!T.outlook[w] || !T.scenes[w] || (w > 1 && !T.weekChange[w])) f.push("Texte fehlen für Woche " + w);
    Object.values(T.monday).flat().forEach(g => g.answers.length === 3 || f.push(g.says)); return f;
  });
  ok("Szenen und Texte vollständig" + (errors.length ? ": " + errors.slice(0, 5).join("; ") : ""), !errors.length);
}

const RUNS = { threeWeeks, saveSlots, warnings, amendments, goodwill, cropsAndDecor, texts };
(async () => {
  const requested = process.argv.slice(2), unknown = requested.filter(n => !RUNS[n]);
  if (unknown.length) { console.log(`Unbekannt: ${unknown}. Möglich: ${Object.keys(RUNS).join(", ")}`); process.exitCode = 1; return; }
  const browser = await chromium.launch();
  await Promise.all((requested.length ? requested : Object.keys(RUNS)).map(async name => {
    const page = await newPage(browser, name, null);
    await page.addInitScript(() => { const realRaf = window.requestAnimationFrame.bind(window); let t = 0; window.requestAnimationFrame = f => realRaf(() => f(t += 48)); });
    await page.evaluate(() => localStorage.clear()); await page.reload();
    try { await RUNS[name](new SeasonBot(page)); } catch (e) { ok(`${name}: ${e.message}`, false); await image(page, name + "_error"); }
    await page.context().close();
  }));
  await browser.close(); finish();
})();
