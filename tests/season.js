"use strict";
/* Saisonmodus: alle acht Wochen gespielt, mit Neuladen, Freischaltungen, Dekoration, Nachträgen, Abmahnungen, Szenen und allen Ausgängen.
   Alle: node tests/season.js   (läuft parallel, etwa 3 bis 5 Minuten)
   Einzeln: node tests/season.js weeks4to8 endings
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
  async inspection(texts = []) {
    await this.hut(); await this.option("Begehung");
    for (let i = 0; i < 14; i++) { await dialogShown(this.page); const s = await this.state(); if (s.phase === "ended") return s.outcome; if (!(await this.title()).startsWith("Nachtrag")) texts.push(await this.page.textContent("#dialog-text .speech")); await this.option(); }
    throw Error("Begehung endet nicht");
  }
  /* Woche ohne Spielen zu Ende bringen: good = alles erfüllt */
  async shortWeek(good, changes = {}) {
    await this.page.evaluate(([good, a]) => {
      const s = parzelle17.state; s.day = 7; s.hedge = good ? 119 : 140; s.money = Math.min(s.money, 20); s.stock.radish = 4; if (good) s.counters = { red: 0, watering: 0, greeting: 7, afterHours: 0 };
      s.fields.forEach((f, i) => { delete f.crop; f.soil = "tilled"; f.old = false; f.harvested = good; if (good && !f.decor && i < 8 && i % 5 < 3 && i !== 4) Object.assign(f, { crop: ["radish", "tomato", "lettuce"][Math.min(i, 7 - i)], growth: 0 }); }); // spiegelbildlich
      Object.assign(s, a); parzelle17.render();
    }, [good, changes]);
    return this.inspection();
  }
  async untilWeek(n, good = true) { for (let s; (s = await this.state()).season.week < n;) { await this.shortWeek(good); await this.option(); if (good) await this.option(); await this.option("beginnen"); } }
  /* In Woche n springen, ohne die Wochen davor zu spielen. scenes = Antworten der bisherigen Szenen */
  jumpTo(week, { season = {}, ...changes } = {}) {
    return this.page.evaluate(([week, season, a]) => {
      const s = parzelle17.state, q = s.season; q.week = week; Object.assign(s, a);
      q.chronicle = Array.from({ length: week - 1 }, (_, i) => ({ number: q.number, week: i + 1, outcome: "exemplary", rules: [], violations: 0, harvest: 10, money: 20, relationship: 50 })); Object.assign(q, season); parzelle17.render();
    }, [week, season, changes]);
  }
}
const isPlanted = s => s.fields.filter(f => (f.crop || f.harvested) && !f.old).length;

/* Wochen wirklich spielen, mit Neuladen mitten in der Woche, auf dem Bescheid und zwischen zwei Wochen. Liefert Gespräche, Aushänge und Szenen */
const ANSWERS = { 1: "hereinkommen", 2: "sammeln", 3: "Plane", 4: "Lampe", 5: "Nebengebäude", 6: "rechten Platz", 7: "Zentimeter", 8: "mich hinein" };
const CHOICES = { 1: ["zwerg", "gnome"], 2: ["Zucchini", "zucchini"], 3: ["Gartenbank", "bench"], 4: ["Regentonne", "rainBarrel"], 5: ["Erdbeeren", "strawberry"], 6: ["Vogeltränke", "birdBath"], 7: ["Kresse", "cress"] };
const PLAN = { 3: ["zucchini", "lettuce", "tomato"], 6: ["strawberry", "lettuce", "tomato"], 7: ["strawberry", "lettuce", "radish"] };
async function playWeeks(b, from, to) {
  const talks = [], inspections = [], scenes = {}, C = await b.page.evaluate(() => ({ ...BALANCE.CROPS, ...BALANCE.SEASON.CROPS }));
  for (let week = from; week <= to; week++) {
    let s = await b.state();
    ok(`Woche ${week}: ${Math.min(3, week - 1)} Nachträge, Zähler auf null`, s.season.week === week && s.extraRules.length === Math.min(3, week - 1) && s.disturbances === 0 && s.stats.gifts === 0 && isPlanted(s) === 0);
    ok(`Woche ${week}: ${week < 4 ? 20 : week < 7 ? 22 : 24} Energie am Morgen`, s.energy === (week < 4 ? 20 : week < 7 ? 22 : 24));
    await b.set({ extraRules: ["showBasket", "privacy", "cash"].slice(0, week - 1) }); // feste statt zufällige Nachträge
    for (let day = 1; day <= 7; day++) {
      await b.kowalke(); talks.push(await b.text()); await b.option(); await b.option(); if ((await b.state()).open) await b.option(await b.page.textContent("#dialog-options").then(t => t.includes("geordneten") ? "geordneten" : "Später"));
      s = await b.state();
      for (let i = 0; i < 48; i++) if (s.fields[i].crop && s.fields[i].growth >= C[s.fields[i].crop].days) await b.use("1", i);
      for (let i = 0; i < 48; i++) { s = await b.state(); if (s.energy < 1) break; if (s.fields[i].crop && !s.fields[i].wet) await b.use("2", i); }
      s = await b.state(); if (s.hedge + (7 - day) * 4 > 125 && s.energy && s.hedge >= 115) { await b.set({ x: 500, y: 138 }); await b.page.keyboard.press("4"); await b.page.keyboard.press("e"); await b.ready(); }
      if (week === 2 && day === 1) { // Dekoration per Taste auf ein Feld und per Mausklick auf den Rasen
        await b.set({ money: 60 }); await b.page.evaluate(() => { Object.assign(parzelle17.state.fields[20], { soil: "tilled", crop: undefined }); });
        await b.use("5", 20); await b.set({ decorKind: "gnome", x: 460, y: 530 }); await click(b.page, 460, 562); await b.page.waitForTimeout(400);
        s = await b.state(); ok("Dekoration auf Feld und Rasen, bezahlt", s.fields[20].decor === "pot" && s.season.lawn[3] === "gnome" && s.money === 32); await image(b.page, "season_decor");
      }
      for (let i = 0; i < 48; i++) {
        s = await b.state(); if (s.energy < 4 || isPlanted(s) >= 18 || (s.clock > 760 && s.clock < 900)) break;
        const f = s.fields[i]; if (f.crop || f.decor || f.soil === "thorns" || (f.harvested && !f.old)) continue;
        const crop = [(PLAN[week] || ["radish", "lettuce", "radish"])[i % 3], "radish"].find(a => C[a].seed <= s.money); if (!crop) break;
        if (f.soil === "wild") await b.use("1", i); await b.sow(i, crop); await b.use("2", i);
      }
      s = await b.state(); if (day < 6 && Object.values(s.stock).some(Boolean)) { await b.hut(); await b.option("Ernte verkaufen"); await b.option("verkaufen"); await b.option("hinaus"); }
      if (day === 3 && (week === 2 || week === 6)) { // mitten in der Woche
        const before = await b.state(); await b.reload(); const afterwards = await b.state();
        ok(`Woche ${week}: Neuladen mitten in der Woche`, !afterwards.open && afterwards.season.week === week && afterwards.day === 3 && ["money", "hedge", "relationship", "extraRules", "fields", "season"].every(k => JSON.stringify(before[k]) === JSON.stringify(afterwards[k])));
      }
      if (day < 7) { const t = await b.sleep(ANSWERS[week]); if (t.length) scenes[week] = t; }
    }
    if (week > 1) await b.set({ stock: { ...(await b.state()).stock, lettuce: 4 } });
    for (let i = 0; week > 3 && i < 12 && (s = await b.state()).money > 20; i++) { // Überschuss spenden, erst für den Tisch, dann für Günther
      const box = (s.season.fund || 0) < 60 || !s.season.scenes[5] ? "Tischfonds" : "Günthers Dose";
      await b.hut(); await b.option("Spendendose"); if (await b.title() === "Die Spendendosen") await b.option(box);
      await b.option("bleiben 20").catch(() => b.option("einwerfen")); await b.option("Zurück"); await b.option("hinaus");
    }
    if ((await b.state()).hedge > 125) throw Error("Heckenplan reicht nicht: " + (await b.state()).hedge);
    const before = await b.state(), outcome = await b.inspection(inspections); ok(`Woche ${week} ohne Abmahnung (${outcome}, ${isPlanted(before)} Felder, ${before.money} €, Beziehung ${before.relationship})`, outcome !== "warning");
    await image(b.page, `season_verdict${week}`); await b.reload();
    s = await b.state(); ok(`Woche ${week}: Neuladen auf dem Bescheid zählt nicht doppelt`, s.phase === "ended" && s.season.chronicle.length === week);
    if (week === 8) break;
    await b.option("Vergünstigung"); await image(b.page, `season_choice${week}`);
    ok(`Woche ${week}: genau zwei Freischaltungen zur Wahl`, await b.page.locator("#dialog-options button").count() === 2); await b.option(CHOICES[week][0]);
    const earlier = s; await b.reload(); s = await b.state(); ok(`Woche ${week}: Freischaltung übersteht Neuladen`, s.season.unlocked[week - 1] === CHOICES[week][1] && s.season.unlocked.length === week);
    ok(`Übergang nach Woche ${week}: Garten, Korb, Geld, Hecke und Kürbis bleiben`, s.phase === "transition" && s.season.week === week + 1 && s.hedge === Math.max(95, earlier.hedge + 4) && s.money === Math.max(10, earlier.money) && s.pumpkin === earlier.pumpkin
      && Object.keys(earlier.stock).every(k => s.stock[k] === earlier.stock[k]) && s.fields.every((f, i) => f.crop === earlier.fields[i].crop && (!f.crop || f.old) && f.decor === earlier.fields[i].decor));
    await image(b.page, `season_change${week}`); await b.option("beginnen");
    if (week === 4 || week === 6) { // neue Dekoration kaufen
      const kind = CHOICES[week][1]; await b.set({ money: 80, tool: "decor", decorKind: kind });
      await b.set({ x: week === 4 ? 340 : 400, y: 540 }); await click(b.page, week === 4 ? 340 : 400, 562); await b.page.waitForTimeout(400); s = await b.state(); ok(`${CHOICES[week][0]} aufgestellt`, Object.values(s.season.lawn).includes(kind)); await b.set({ money: 25, energy: week === 4 ? 22 : 24, tool: "hoe" });
    }
  }
  ok(`${(to - from + 1) * 7} verschiedene Gespräche`, new Set(talks).size === talks.length && talks.length === (to - from + 1) * 7);
  const repeated = inspections.filter((t, i) => inspections.indexOf(t) < i); ok("Kommentare der Begehung wiederholen sich nicht" + (repeated.length ? ": " + repeated.join(" | ") : ""), !repeated.length);
  ok("keine Platzhalter im Text", ![...talks, ...inspections, ...Object.values(scenes).flat()].some(t => /undefined|NaN|\{/.test(t)));
  return scenes;
}
async function weeks1to3(b) {
  await b.begin(); const scenes = await playWeeks(b, 1, 3), s = await b.state();
  ok("je Woche eine Szene, die auf frühere Antworten eingeht", [1, 2, 3].every(w => scenes[w]?.length >= 4) && scenes[2][0].includes("Wasserwaage") && s.season.scenes[1] === "invited");
  ok("nach Woche 3 geht es gleich in Woche 4", s.phase === "playing" && s.season.week === 4);
}
/* Beginnt mit einem Stand aus der Zeit, als nach Woche 3 Schluss war, und spielt bis zum Ausgang der Saison */
async function weeks4to8(b) {
  await b.begin(); await b.untilWeek(3); await b.shortWeek(true);
  await b.page.evaluate(() => { // so sah der Stand in der Pause aus
    const s = JSON.parse(JSON.stringify(parzelle17.state)), q = s.season; s.phase = "paused"; s.relationship = 62; s.money = 45; q.scenes = { 1: "invited", 2: "collect", 3: "curious" }; q.unlocked = ["gnome", "zucchini", "bench"]; q.chosen = 3; delete q.pumpkinFund; delete q.ending;
    addEventListener("pagehide", () => localStorage.setItem("parzelle17.season.v2", JSON.stringify(s)));
  });
  await b.page.reload(); ok("Pausenstand: Woche 4 wartet", (await b.page.textContent("#start-season")).includes("Woche 4 wartet"));
  await start(b.page, "season"); await dialogShown(b.page); ok("Pausenstand geht in Woche 4 weiter", await b.title() === "Woche 4 von 8" && (await b.text()).includes("Übung")); await b.option("beginnen");
  const scenes = await playWeeks(b, 4, 8); ok("je Woche eine Szene", [4, 5, 6, 7, 8].every(w => scenes[w]?.length >= 4));
  let s = await b.state(); console.log(`        Ende: Beziehung ${s.relationship}, Tisch ${s.season.fund} €, Günther ${s.season.pumpkinFund} €`);
  await b.option("Rückblick"); const pages = []; await b.reload(); // Neuladen mitten im Rückblick
  for (let i = 0; i < 14 && (await b.state()).phase === "finale"; i++) { await dialogShown(b.page); pages.push(await b.text()); await image(b.page, `season_finale${i + 1}`); await b.option(); }
  s = await b.state(); ok(`Finale: ${pages.length} Seiten, Ausgang ${s.season.ending}`, s.phase === "finished" && s.season.ending === "friendship" && pages.length >= 8);
  ok("Rückblick nennt alle acht Entscheidungen", (pages[1].match(/Woche \d:/g) || []).length === 8); ok("Finale ohne Platzhalter", ![...pages, await b.text()].some(t => /undefined|NaN|\{/.test(t))); await image(b.page, "season_ending");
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

/* Einspruch: rettet selbst nach der dritten Abmahnung die Parzelle, aber nur einmal je Saison */
async function appeal(b) {
  const sources = ["notices.middle.2", "notices.middle.17", "notices.middle.18", "talks.middle.4"], button = () => b.page.locator("#dialog-options button", { hasText: "Einspruch einlegen" });
  await b.begin(); await b.jumpTo(3, { season: { warnings: 2 } }); ok("dritte Abmahnung", await b.shortWeek(false, { sources }) === "warning" && (await b.page.textContent("#dialog-options")).includes("Schlüssel"));
  const before = (await b.state()).relationship; await b.option("Einspruch"); let s = await b.state(); await b.option(await b.page.evaluate(() => TEXTS.appeal.citations[parzelle17.state.appeal.choices.find(x => x[1])[0]][0])); await b.option("neuen Bescheid"); s = await b.state();
  ok("Einspruch nimmt die Abmahnung zurück, ohne Wohlwollen zu kosten", s.outcome === "tolerated" && s.season.warnings === 2 && s.relationship === before && s.season.chronicle.at(-1).outcome === "tolerated" && await b.page.evaluate(() => parzelle17.records.season.weeks.at(-1).outcome) === "tolerated"); await image(b.page, "season_appeal");
  await b.page.reload(); await start(b.page, "season"); s = await b.state(); ok("auch nach dem Neuladen", s.outcome === "tolerated" && s.season.warnings === 2 && s.season.chronicle.length === 3 && (await b.title()).includes("nach Einspruch"));
  await b.option("Vergünstigung"); await b.option(); await b.option("beginnen"); s = await b.state(); ok("die nächste Woche beginnt ohne alte Quellen", s.season.week === 4 && !s.appeal && !s.sources.length);
  await b.kowalke(); ok("Frau Kowalke kommt am Montag darauf zurück", (await b.text()).includes("Ihren Einspruch")); await b.option("Später"); ok("das Montagsgespräch ist keine Quelle", !(await b.state()).sources.length);
  await b.shortWeek(false, { sources }); ok("ein zweites Mal gibt es das in dieser Saison nicht", await button().isDisabled()); await b.option("Schlüssel"); ok("dann ist die Parzelle weg", (await b.state()).phase === "lost");
}

/* Nachträge über alle acht Wochen und der Beweis, dass jede Kombination erfüllbar ist */
async function amendments(b) {
  await b.begin(); const history = [];
  for (let week = 1; week <= 8; week++) {
    const s = await b.state(); history.push(s.extraRules); if (week === 8) break;
    await b.shortWeek(true); await b.option("Vergünstigung"); if ((await b.state()).phase === "ended") await b.option(); await b.option("beginnen");
  }
  ok("0, 1, 2, 3, 3, 3, 3, 3 Nachträge", history.map(z => z.length).join() === "0,1,2,3,3,3,3,3");
  ok("der älteste läuft aus, einer kommt dazu", history.slice(4).every((z, i) => z.slice(0, 2).join() === history[3 + i].slice(1).join() && !history[3 + i].includes(z[2])));
  ok("sieben verschiedene Nachträge", new Set(history.flat()).size === 7);
  // Ein Garten, der alle dreizehn zugleich erfüllt, erfüllt auch jede Auswahl daraus
  const r = await b.page.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.state)), ids = Object.keys(BALANCE.EXTRA_RULES);
    s.hedge = 119; s.money = 20; s.disturbances = 0; s.day = 7; s.counters = { red: 0, watering: 0, greeting: 7, afterHours: 0 }; s.stats.gifts = 0; Object.keys(s.stock).forEach(k => s.stock[k] = k === "radish" ? 4 : 0);
    s.fields = s.fields.map((_, i) => ({ soil: "tilled", ...(i % 8 % 7 === 0 ? { crop: "tomato", growth: 0 } : i > 1 && i < 6 ? { crop: "lettuce", growth: 0 } : i > 41 && i < 46 ? { crop: "radish", growth: 0 } : {}) }));
    let wrong = 0, count = 0; const check = z => { count++; if (parzelle17.evaluateGarden({ ...s, extraRules: z }).count) wrong++; };
    ids.forEach((a, i) => { check([a]); ids.slice(i + 1).forEach((c, j) => { check([a, c]); ids.slice(i + j + 2).forEach(d => check([a, c, d])); }); });
    const W = BALANCE; return { wrong, count, hedge: W.SEASON.MONDAY_HEDGE_MIN + (W.DAYS - 1) * W.SEASON.HEDGE_GROWTH >= W.EXTRA_RULES.privacy.min, seed: W.SEASON.MONDAY_MONEY_MIN >= W.CROPS.radish.seed, max: W.RULE_HEDGE_MAX - W.HEDGE_CUT >= W.EXTRA_RULES.privacy.min };
  });
  ok(`alle ${r.count} Kombinationen aus einem bis drei Nachträgen erfüllbar`, r.count === 377 && !r.wrong);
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

/* Anträge: Gebühr steigt je Woche, die Ausnahme endet mit der Woche */
async function applications(b) {
  await b.begin(); await b.untilWeek(3); await b.set({ money: 60 }); await b.hut(); await b.option("Antrag stellen"); await b.option("Landschaft");
  let s = await b.state(); ok("Woche 3: Antrag kostet 18 €", s.money === 42 && s.application.requested === "squares"); await b.option(); await b.option("hinaus");
  await b.set({ application: { requested: "squares", granted: "squares" } });
  ok("Ausnahme deckt vier fehlende Felder", await b.page.evaluate(() => { const s = JSON.parse(JSON.stringify(parzelle17.state)); s.extraRules = []; s.hedge = 119; s.fields.forEach((f, i) => { f.old = false; delete f.crop; f.harvested = i < 12; }); return parzelle17.evaluateGarden(s).count === 0 && parzelle17.evaluateGarden({ ...s, application: null }).count === 1; }));
  await b.set({ games: { hedge: 2, day: 6 } }); await b.untilWeek(4); s = await b.state(); ok("neue Woche, neuer Antrag", !s.application); ok("neue Woche, neue Mini-Games", !s.games); await b.set({ money: 60 }); await b.hut(); ok("Woche 4 kostet 22 €", (await b.page.textContent("#dialog-options")).includes("Gebühr 22 €"));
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
  await b.set({ decorKind: "gnome" }); await b.use("", 18); await b.page.evaluate(() => { BALANCE.SEASON.WEEDS = 1; });
  await b.page.evaluate(() => { const s = parzelle17.state; s.day = 7; s.hedge = 140; }); await b.inspection(); await b.option("aufhängen"); s = await b.state();
  ok("rund um den Zwerg verwildert nichts", [9, 10, 11, 17, 19, 25, 26, 27].every(i => s.fields[i].soil === "tilled") && s.fields[46].soil === "wild");
}

/* Freischaltungen der Wochen 4 bis 7: Mehrfachernte, Kresse, Regentonne, Laterne, Vogeltränke, Rosenbogen */
async function lateUnlocks(b) {
  await b.begin(); await b.jumpTo(7, { money: 200, season: { unlocked: ["squash", "strawberry", "kohlrabi", "cress", "rainBarrel", "lantern", "birdBath", "roseArch", "carrot", "zucchini", "pea"], scenes: { 2: "collect" } } });
  await b.page.evaluate(() => parzelle17.state.fields.forEach(f => f.soil = "tilled")); await b.reload(); // Sorten nach dem Laden
  await b.page.evaluate(() => { const s = parzelle17.state; Object.assign(s.fields[0], { crop: "kohlrabi", growth: 3 }); Object.assign(s.fields[1], { crop: "strawberry", growth: 4 }); Object.assign(s.fields[2], { crop: "squash", growth: 5 }); });
  for (const i of [0, 1, 2]) await b.use("1", i); let s = await b.state(); ok("Kohlrabi zwei Stück, Erdbeere trägt weiter", s.stock.kohlrabi === 2 && s.stock.strawberry === 1 && s.fields[1].crop === "strawberry" && s.stock.squash === 1 && !s.fields[2].crop);
  await b.sow(19, "cress"); await b.sow(5, "cress"); await b.set({ tool: "decor", decorKind: "rainBarrel" }); await b.use("", 27); s = await b.state();
  ok("Regentonne gießt nur die vier Felder daneben", [19, 26, 28, 35].every(i => s.fields[i].wet) && ![18, 20, 34, 36, 5].some(i => s.fields[i].wet) && s.money === 200 - 45 - 2);
  await b.sleep(); s = await b.state(); ok("Kresse über Nacht reif, Nachbarfelder wieder feucht", s.fields[19].growth === 1 && s.fields[5].growth === 0 && s.fields[26].wet);
  await b.set({ tool: "decor", decorKind: "lantern" }); await b.use("", 40); await b.set({ decorKind: "birdBath" }); await b.use("", 41); await b.set({ tool: "decor", decorKind: "roseArch" }); await b.use("", 42); await image(b.page, "season_late");
  await b.set({ clock: 20 * 60 + 10 }); await b.page.waitForTimeout(500); s = await b.state(); ok("mit Laterne geht der Tag nach 20 Uhr weiter", s.day === 2 && !s.open);
  await b.set({ clock: 21 * 60 - 1 }); await b.page.waitForFunction(() => parzelle17.state.day === 3); await b.page.waitForTimeout(800); await b.option(); s = await b.state(); ok("bis 21 Uhr, danach 24 Energie dank Übung und Vogeltränke", s.energy === 24);
  await b.shortWeek(true, { relationship: 40 }); s = await b.state(); ok("Rosenbogen zählt doppelt", s.relationship === 40 + 2 * 4);
  for (const w of [1280, 390]) { await b.page.setViewportSize({ width: w, height: 800 }); await b.page.waitForTimeout(200); await image(b.page, "season_verdict_" + w); }
}

/* Alle sechs Ausgänge der Saison, jeweils in Woche 8 mit passender Vorgeschichte */
async function endings(b) {
  const kind = { 1: "asked", 2: "horst", 3: "promised", 4: "searched", 5: "building", 6: "satDown", 7: "honest", 8: "contact" }, cold = { 1: "turnedAway", 2: "tableIndifferent", 3: "soup", 4: "shrugged", 5: "noHelp", 6: "excused", 7: "strict", 8: "blank" };
  const past = n => Array.from({ length: 7 }, (_, i) => ({ number: 1, week: i + 1, outcome: "tolerated", rules: [], violations: i < n ? 0 : 1, harvest: 9, money: 20, relationship: 50 })), one = { disturbances: 2 };
  const cases = [
    ["friendship", "Duzbescheid", { relationship: 80, pumpkin: "friend", season: { scenes: kind, fund: 60, pumpkinFund: 100 } }],
    ["friendship", "Duzbescheid", { relationship: 80, pumpkin: "friend", season: { scenes: kind, fund: 0, pumpkinFund: 0, warnings: 2 } }],
    ["deputy", "Ernennung zum Zweiten Vorsitz", { relationship: 20, pumpkin: "discovered", season: { scenes: cold, pumpkinFund: 100 } }],
    ["neighborly", "Verlängerung der Pacht", { relationship: 50, pumpkin: "friend", season: { scenes: { ...cold, 5: "moving" }, pumpkinFund: 100, fund: 60, chronicle: past(3) } }],
    ["standoff", "Stillhalteabkommen", { relationship: 40, pumpkin: "leverage", season: { scenes: cold, leverageUsed: true, warnings: 1 } }],
    ["probation", "Verlängerung auf Probe", { relationship: 50, pumpkin: "friend", season: { scenes: kind, warnings: 2 } }],
    ["probation", "Verlängerung auf Probe", { relationship: 10, pumpkin: "discovered", season: { scenes: cold, chronicle: past(2) } }],
    ["lost", "Neuvergabe der Parzelle 17", { relationship: 30, pumpkin: "friend", season: { scenes: kind, warnings: 2 } }, one],
  ];
  for (const [i, [id, title, past, changes]] of cases.entries()) {
    if (i) { await b.option("neue Saison"); if (await b.title() === "Welches Pachtjahr?") await b.option("erste Jahr"); await b.option("acht Wochen"); } else await b.begin();
    await b.jumpTo(8, past); await b.shortWeek(true, changes); if (id !== "lost") ok("Woche 8 führt zum Rückblick statt zu einer Freischaltung", (await b.page.textContent("#dialog-options")).includes("Rückblick"));
    const pages = []; do { await b.option(); await dialogShown(b.page); pages.push(await b.text()); } while ((await b.state()).phase === "finale" && pages.length < 15);
    ok(`Ausgang ${id}: ${title}`, await b.title() === title && !pages.some(t => /undefined|NaN|\{/.test(t))); await image(b.page, `ending_${i}_${id}`);
    if (id === "standoff") { await b.page.reload(); ok("Startbildschirm zeigt den Ausgang", (await b.page.textContent("#start-season")).includes("Zuletzt: Stillhalteabkommen")); await b.page.getByRole("button", { name: "Letzter Saisonbescheid" }).click(); ok("und öffnet ihn wieder", await b.title() === title); }
  }
  const a = await b.page.evaluate(() => parzelle17.records.season.endings); ok("Aktenordner zählt jeden Ausgang einmal", a.length === cases.length && new Set(a).size === 6);
  await b.option("Aktenordner"); ok("und zeigt sechs von sechs", (await b.text()).includes("Ausgänge der Saison: 6 von 6")); await image(b.page, "records_endings");
}

/* Zwei Dosen ab der Szene in Woche 5; eine Versöhnung aus einem älteren Stand macht aus dem Druckmittel eine Freundschaft */
async function donations(b) {
  await b.begin(); await b.jumpTo(5, { money: 200, pumpkin: "friend", season: { scenes: { 2: "collect", 5: "moving" } } });
  await b.hut(); await b.option("Spendendose"); ok("zwei Dosen zur Wahl", await b.title() === "Die Spendendosen"); await image(b.page, "season_boxes"); await b.option("Günthers Dose"); await b.option("25 €"); await b.option("25 €"); await b.option("25 €"); await b.option("25 €");
  let s = await b.state(); ok("Günthers Dose ist voll, der Tischfonds leer", s.season.pumpkinFund === 100 && s.season.fund === 0 && s.money === 100 && (await b.text()).includes("Danke. G."));
  await b.option("Zurück"); await b.option("Spendendose"); ok("danach geht es gleich zum Tischfonds", (await b.text()).includes("Tischfonds")); await b.option("Zurück"); await b.option("hinaus");
  await b.jumpTo(3, { pumpkin: "leverage", season: { scenes: { 3: "reconciled" }, leverageUsed: true } }); await b.shortWeek(true); await b.option(); await b.option(); s = await b.state(); ok("Versöhnung aus einem älteren Stand gilt als Freundschaft", s.season.week === 4 && s.pumpkin === "friend");
}

/* Günther vorlesen: Der Roman geht jede Woche weiter, übersteht das Neuladen und steht im Rückblick */
async function reading(b) {
  await b.begin(); await b.set({ pumpkin: "friend" }); await b.sleep(); // Stand ohne das Feld books, wie vor dieser Funktion
  const readAloud = async book => { await b.set({ day: 2, clock: 16 * 60 + 5, x: 776, y: 520 }); await b.page.keyboard.press("e"); await b.option(book); const t = await b.title(); await b.option(); return t; };
  const titles = [];
  for (let week = 1; week <= 6; week++) {
    titles.push(await readAloud("Spur im Spinat")); if (week === 2) { await b.reload(); ok("Nach dem Neuladen wird nicht noch einmal vorgelesen", (await b.state()).read === true); }
    if (week < 6) { await b.shortWeek(true); await b.option("Vergünstigung"); await b.option(); await b.option("beginnen"); }
  }
  ok("Fünf Kapitel in fünf Wochen, danach von vorn", titles.map(t => t.slice(-1)).join() === "1,2,3,4,5,1");
  await b.jumpTo(8, { season: { scenes: { 1: "asked" } }, read: false }); ok("Jedes Buch hat ein eigenes Lesezeichen", (await readAloud("Samenkatalog")).endsWith("Kapitel 1"));
  await b.shortWeek(true); await b.option("Rückblick"); await b.option(); ok("Der Rückblick erinnert an die letzte Seite", (await b.text()).includes("Dienstags:") && (await b.text()).includes("Handschrift")); await image(b.page, "season_reading_memory");
}

/* Jede Lage ergibt in jeder Szene eine lesbare Folge mit mindestens zwei Antworten; Listen sind vollständig */
async function texts(b) {
  const errors = await b.page.evaluate(() => {
    const T = SEASON_TEXTS, A = BALANCE.SEASON, f = [], matches = (w, l) => !w || w.split(" ").every(x => x[0] === "!" ? !l.has(x.slice(1)) : l.has(x));
    const remember = n => [...new Set(T.scenes[n].answers.map(a => a.remember))], keywords = new Set(["warm", "cold", "unknown", "discovered", "friend", "leverage", "donated", "tableSaved", "pumpkinSaved", "warned", ...Object.keys(A.DECOR), ...Object.keys(T.scenes).flatMap(remember)]);
    const known = (where, x) => (x.when || "").split(" ").filter(Boolean).forEach(w => keywords.has(w.replace("!", "")) || f.push(`${where}: unbekanntes Stichwort ${w}`));
    const product = lists => lists.reduce((a, l) => a.flatMap(x => l.map(y => [...x, ...y])), [[]]);
    for (const [n, z] of Object.entries(T.scenes)) {
      const all = [...z.pages, ...z.answers, ...z.after], used = new Set(all.flatMap(x => (x.when || "").split(" ").map(w => w.replace("!", "")))); all.forEach(x => known("Szene " + n, x));
      const earlier = Object.keys(T.scenes).filter(m => +m < +n && remember(m).some(x => used.has(x))).map(m => remember(m).map(x => [x])), decor = Object.keys(A.DECOR).filter(d => used.has(d)).map(d => [[], [d]]);
      for (const l0 of product([[["warm"], ["cold"]], (n > 5 ? ["discovered", "friend", "leverage"] : ["unknown", "discovered", "friend", "leverage"]).map(k => [k]), n > 2 ? [[], ["donated"], ["donated", "tableSaved"]] : [[]], n > 5 ? [[], ["pumpkinSaved"]] : [[]], ...earlier, ...decor])) {
        const l = new Set(l0), s = z.pages.filter(x => matches(x.when, l)).length, a = z.answers.filter(x => matches(x.when, l)).length;
        if (s < 2 || a < 2 || a > 4) f.push(`Szene ${n} (${l0}): ${s} Seiten, ${a} Antworten`);
        z.answers.forEach(x => z.after.some(y => matches(y.when, new Set([...l, x.remember]))) || f.push(`Szene ${n}: kein Nachsatz nach ${x.remember}`));
      }
      remember(n).forEach(x => T.memories[x] || f.push("Rückblick fehlt: " + x));
    }
    for (const l of product([[[], ["tableSaved"]], [[], ["pumpkinSaved"]], remember(5).map(x => [x])])) if (T.finale.neighbor.filter(x => matches(x.when, new Set(l))).length !== 3) f.push(`Finale (${l}): nicht genau Auftakt, Günther und Tisch`);
    T.finale.neighbor.forEach(x => known("Finale", x)); Object.entries(T.endings).forEach(([e, x]) => { (x.farewell || []).forEach(y => known(e, y)); x.title && x.stamp && x.text && x.pages.length || f.push("Ausgang unvollständig: " + e); });
    Object.keys(BALANCE.EXTRA_RULES).forEach(id => T.amendmentsAgain[id]?.length === 2 && (!TEXTS.extraRules[id].loophole || T.amendmentsAgain.loophole[id]?.length === 2) || f.push("Wiederholungskommentar fehlt: " + id)); if (A.UNLOCKS.length !== A.WEEKS - 1 || !A.UNLOCKS.every(([c, d]) => A.CROPS[c] && A.DECOR[d])) f.push("Freischaltungen unvollständig");
    Object.keys(A.CROPS).forEach(s => T.gift[s] && T.unlock[s] || f.push("Text fehlt: " + s)); Object.keys(A.DECOR).forEach(d => T.decor[d]?.shout && T.decor[d].look || f.push("Text fehlt: " + d));
    Object.keys(TEXTS.outcomes).forEach(e => T.verdicts[e]?.length || f.push("Bescheid fehlt: " + e)); for (let w = 1; w <= A.WEEKS; w++) if ((w < A.WEEKS && !T.outlook[w]) || !T.scenes[w] || (w > 1 && !T.weekChange[w])) f.push("Texte fehlen für Woche " + w);
    Object.values(T.monday).flat().forEach(g => g.answers.length === 3 || f.push(g.says)); return f;
  });
  ok("Szenen und Texte vollständig" + (errors.length ? ": " + errors.slice(0, 5).join("; ") : ""), !errors.length);
}

const RUNS = { weeks1to3, weeks4to8, saveSlots, warnings, appeal, amendments, goodwill, applications, cropsAndDecor, lateUnlocks, endings, donations, reading, texts };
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
