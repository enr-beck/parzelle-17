"use strict";
/* Zweites Pachtjahr: Freischaltung, Entwürfe, Hauptweg mit Nachbarn, Szenen, Finale und alle fünf Ausgänge.
   Alle: node tests/second-year.js   (läuft parallel, 1 bis 2 Minuten)
   Einzeln: node tests/second-year.js path endings */
const { chromium, ok, finish, newPage, start, reload, image, dialogShown, ready, reaches, press, click } = require("./helpers");

const LAST = { ending: "deputy", pumpkin: "building", table: true, decor: ["gnome", "bench"] };
const NO_PLACEHOLDERS = t => !/undefined|NaN|\{|null/.test(t);

class Bot {
  constructor(page) { this.page = page; }
  state() { return this.page.evaluate(() => ({ ...parzelle17.state, open: parzelle17.dialogOpen })); }
  title() { return this.page.textContent("#dialog-title"); }
  text() { return this.page.textContent("#dialog-text"); }
  options() { return this.page.textContent("#dialog-options"); }
  toasts() { return this.page.textContent("#toasts"); }
  set(changes, season = {}) { return this.page.evaluate(([a, q]) => { Object.assign(parzelle17.state, a); if (parzelle17.state.season) Object.assign(parzelle17.state.season, q); parzelle17.render(); }, [changes, season]); }
  async option(text) {
    await dialogShown(this.page); await this.page.waitForTimeout(200);
    const list = await this.page.$$eval("#dialog-options button", l => l.map(b => [b.textContent, b.disabled])), i = text ? list.findIndex(([t, disabled]) => t.includes(text) && !disabled) : list.findIndex(x => !x[1]);
    if (i < 0) throw Error(`Option „${text}“ fehlt in „${await this.title()}“: ${JSON.stringify(list)}`);
    await this.page.locator("#dialog-options button").nth(i).click(); await this.page.waitForTimeout(60);
  }
  /* Aktenordner mit abgeschlossenem ersten Jahr hinterlegen */
  async records(season) {
    await this.page.evaluate(() => localStorage.clear()); await this.page.reload(); // beim Verlassen speichert ein laufendes Spiel noch einmal
    await this.page.evaluate(season => { localStorage.clear(); localStorage.setItem("parzelle17.language", "de"); localStorage.setItem("parzelle17.records.v2", JSON.stringify({ started: 0, seen: {}, texts: {}, finds: {}, weeks: [], season: { started: 1, weeks: [], ...season } })); }, season);
    await this.page.reload();
  }
  async begin(last = LAST, memento = "Ohne Andenken") {
    await this.records({ endings: [last.ending], last }); await start(this.page, "season"); await this.option("zweite Pachtjahr");
    if (last.decor.length) await this.option(memento); await this.option("trete das Amt an");
  }
  async use(x, y, tool) { await ready(this.page); await this.set({ x, y, ...(tool && { tool }) }); await this.page.keyboard.press("e"); await this.page.waitForTimeout(100); }
  hut() { return this.use(114, 290); }
  gate() { return this.use(214, 574); }
  neighbor(i) { return this.use([260, 540, 820][i], 392); }
  async sleep(answer) {
    const day = (await this.state()).day, scene = []; await this.hut(); await this.option("Schlafen");
    for (let i = 0; i < 20 && (await this.state()).day === day; i++) { await dialogShown(this.page); scene.push(await this.text()); await this.option(answer && (await this.options()).includes(answer) ? answer : undefined); }
    await dialogShown(this.page); const morning = await this.text(); await this.option(); return { scene, morning };
  }
  /* Den Rest der Woche überspringen: good = alle Regeln erfüllt */
  async inspect(good = true, changes = {}, option = "Begehung") {
    await this.page.evaluate(([good, a]) => {
      const s = parzelle17.state; s.place = "garden"; s.day = 7; s.hedge = good ? 119 : 145; s.money = Math.min(s.money, 20); if (good) s.counters = { red: 0, watering: 0, greeting: 7, afterHours: 0 };
      s.fields.forEach((f, i) => { delete f.crop; f.soil = "tilled"; f.old = false; f.harvested = good; }); Object.assign(s, a); parzelle17.render();
    }, [good, changes]);
    await this.hut(); await this.option(option); for (let i = 0; i < 14; i++) { const s = await this.state(); if (s.phase === "ended") return s.outcome; await this.option(); } throw Error("Begehung endet nicht");
  }
  /* Vom Bescheid bis zum nächsten Montag; liefert die Entwürfe */
  async monday(draft) {
    await this.option(); if ((await this.state()).phase === "ended") await this.option();
    const { drafts } = (await this.state()).season; await this.option(draft); await this.option("beginnen"); return drafts;
  }
  jumpTo(week, season = {}, changes = {}) {
    return this.page.evaluate(([week, season, a]) => { const s = parzelle17.state, q = s.season; q.week = week; q.chronicle = Array.from({ length: week - 1 }, (_, i) => ({ number: q.number, week: i + 1, outcome: "exemplary", rules: [], violations: 0, harvest: 10, money: 20, relationship: 50 })); Object.assign(q, season); Object.assign(s, a); parzelle17.render(); }, [week, season, changes]);
  }
}

/* Wann das zweite Jahr offensteht und was es aus dem ersten übernimmt */
async function unlocking(b) {
  await b.records({ endings: ["lost"] }); await start(b.page, "season"); ok("nach einer verlorenen Parzelle bleibt es beim ersten Jahr", (await b.title()).includes("Übergabebescheid für eine Saison"));
  await b.option("Zurück"); await b.page.keyboard.press("f"); await b.records({ endings: ["neighborly"] }); await start(b.page, "season"); ok("nach einem Ausgang gibt es die Wahl", await b.title() === "Welches Pachtjahr?"); await image(b.page, "year2_choice");
  await b.option("zweite Pachtjahr"); ok("ohne Einzelheiten fragt Frau Kowalke nach", (await b.title()).includes("unvollständig")); await b.option("Suppe"); await b.option("abgeschliffen");
  ok("Eröffnung passt zum Ausgang", (await b.text()).includes("Für wen, ist noch offen")); ok("noch ist nichts gespeichert", await b.page.evaluate(() => !localStorage.getItem("parzelle17.season.v2")));
  await b.option("trete das Amt an"); let s = await b.state(); ok("Angaben übernommen, Beziehung 40, Kürbis bekannt", s.season.year === 2 && s.season.past.pumpkin === "soup" && !s.season.past.table && s.relationship === 40 && s.pumpkin === "friend"); await image(b.page, "year2_soup");
  await b.begin(LAST, "zwerg"); s = await b.state(); ok("Erinnerungsstück liegt im Schuppen", s.season.unlocked.join() === "gnome" && s.season.decorStorage.gnome === 1 && !s.open);
  await b.use(220, 330, "decor"); ok("Dekoration gibt es ab Woche 1", await b.page.locator("#seeds button.decor:visible").count() === 2);
  await b.page.reload(); ok("Startbildschirm nennt das Jahr", (await b.page.textContent("#start-season")).includes("Zweites Jahr, Woche 1"));
  // Aus dem laufenden ersten Jahr: Der Ausgang schreibt die Einzelheiten in den Ordner
  await b.records({}); await start(b.page, "season"); await b.option("acht Wochen"); if ((await b.state()).open) await b.option();
  await b.jumpTo(8, { scenes: { 5: "moving" }, pumpkinFund: 100, fund: 60, unlocked: ["lantern"], lawn: { 1: "lantern" } }, { pumpkin: "friend", relationship: 50 }); await b.inspect(); for (let i = 0; i < 14 && (await b.state()).phase !== "finished"; i++) await b.option();
  const last = await b.page.evaluate(() => parzelle17.records.season.last); ok("Ausgang des ersten Jahres mit Einzelheiten abgelegt", last.ending && last.pumpkin === "moving" && last.table && last.decor.join() === "lantern");
  await b.option("zweite Pachtjahr antreten"); await b.option("Laterne"); await b.option("trete"); s = await b.state(); ok("und das zweite Jahr schließt direkt an", s.season.year === 2 && s.season.week === 1);
  await b.use(776, 520); ok("Günther wohnt auf der Wiese", (await b.toasts()).includes("Vereinswiese")); await b.set({ day: 2, clock: 970 }); await b.page.waitForTimeout(200); await image(b.page, "year2_trolley");
  await b.use(776, 520); ok("dienstags wird aus dem Fortsetzungsband gelesen", (await b.options()).includes("Morgenruh") && !(await b.options()).includes("Spinat")); await b.option("Morgenruh"); ok("Kapitel 1", (await b.title()).endsWith("Kapitel 1"));
}

/* Entwürfe: Auswahl, Laufzeit, Pause, Neuladen, Gegenleistungen, Erfüllbarkeit */
async function drafts(b) {
  await b.begin(); let s = await b.state(); ok("Woche 1 ohne Nachtrag", !s.extraRules.length); const chosen = [], offered = [];
  await b.inspect(); await b.option(); await b.option(); s = await b.state(); ok("drei verschiedene Entwürfe", new Set(s.season.drafts).size === 3 && s.phase === "transition"); await image(b.page, "year2_drafts");
  await reload(b.page, "season"); ok("Entwürfe überstehen das Neuladen", (await b.state()).season.drafts?.join() === s.season.drafts.join() && (await b.title()).includes("Drei Entwürfe"));
  offered.push(s.season.drafts); await b.option(); await b.option("beginnen");
  for (let week = 2; week <= 8; week++) { s = await b.state(); chosen.push(s.season.issued.at(-1)[0]); ok(`Woche ${week}: ${Math.min(2, week - 1)} Nachträge in Kraft (${s.extraRules})`, s.extraRules.length === Math.min(2, week - 1) && s.extraRules.at(-1) === chosen.at(-1)); if (week === 8) break; ok(`Woche ${week} ohne Abmahnung`, await b.inspect() !== "warning"); offered.push(await b.monday()); }
  ok("Ausgelaufenes ruht eine Woche", offered.every((l, i) => l.length === 3 && !l.includes(chosen[i - 1]) && !l.includes(chosen[i - 2])));
  const r = await b.page.evaluate(() => { // jede Gegenleistung einzeln und jedes Paar
    const s = parzelle17.state, K = Object.keys(BALANCE.YEARS[2].DRAFTS.KINDS), f = []; s.season.week = 2; s.application = null;
    const shown = () => { parzelle17.render(); return { energy: document.querySelector("#energy").textContent, seeds: document.querySelector("#seeds .seed small").textContent }; };
    s.extraRules = []; const plain = shown(); s.extraRules = ["afterHours"]; if (shown().energy.split("/ ")[1] - plain.energy.split("/ ")[1] !== 2) f.push("Energie"); s.extraRules = ["cash"]; s.tool = "seed"; const cheap = shown(); if (cheap.seeds !== plain.seeds) f.push("Radieschen kosten weiter mindestens 1 €"); if (!document.querySelectorAll("#seeds .seed small")[2].textContent.includes("1 €")) f.push("Saatgut");
    const garden = JSON.parse(JSON.stringify(s)); Object.assign(garden, { hedge: 119, money: 20, disturbances: 0, day: 7, counters: { red: 0, watering: 0, greeting: 7, afterHours: 0 } }); garden.stats.gifts = 0; garden.fields = garden.fields.map((_, i) => ({ soil: "tilled", ...(i < 16 ? { crop: "radish", growth: 0 } : {}) }));
    K.forEach((a, i) => K.slice(i + 1).forEach(c => { if (parzelle17.evaluateGarden({ ...garden, extraRules: [a, c] }).count) f.push(a + c); }));
    if (parzelle17.evaluateGarden({ ...garden, hedge: 130, extraRules: ["privacy"] }).count || !parzelle17.evaluateGarden({ ...garden, hedge: 131, extraRules: ["privacy"] }).count || !parzelle17.evaluateGarden({ ...garden, hedge: 130, extraRules: [] }).count) f.push("Hecke"); return f;
  });
  ok("alle Paare erfüllbar, Gegenleistungen wirken " + r, !r.length);
  await b.set({ extraRules: ["gifts"], stock: { ...(await b.state()).stock, radish: 4 }, money: 0, clock: 600, day: 3 }); await b.hut(); await b.option("Ernte verkaufen"); await b.option(); s = await b.state(); ok("Gemüse bringt ein Viertel mehr", s.money === 16); await b.option("hinaus");
  await b.set({ extraRules: ["greeting"], compost: false, portions: 0 }); await b.use(110, 466); ok("eine Portion Kompost mehr", (await b.state()).portions === 4);
}

/* Hauptweg: Tor, Uhr, Besuche, Gefälligkeiten, Dienstgang, Neuladen */
async function path(b) {
  await b.begin(); await b.gate(); let s = await b.state(); ok("Tor führt auf den Hauptweg", s.place === "path"); const clock = s.clock; await b.page.waitForTimeout(500); await image(b.page, "year2_path"); ok("die Uhr steht", (await b.state()).clock === clock);
  await b.page.keyboard.down("d"); ok("man kann gehen", await reaches(b.page, () => parzelle17.state.x > 90)); await b.page.keyboard.up("d");
  await b.neighbor(1); ok("die Vier ist in Woche 1 noch nicht da", !(await b.state()).open && (await b.toasts()).includes("noch nicht zu sprechen"));
  await click(b.page, 260, 330); await dialogShown(b.page); ok("Antippen führt zum Zaun der Neun", await b.title() === "Parzelle 9, im Dickicht" && !(await b.options()).includes("Dienstgang")); await image(b.page, "year2_nine");
  await b.set({ stock: { ...(await b.state()).stock, radish: 1, tomato: 2 } }); await b.option("Privat"); await b.option(); await b.option(); await b.option("tauschen"); ok("Tausch: drei Aussaaten", (await b.text()).includes("3 Aussaaten")); await b.option();
  s = await b.state(); ok("danach zurück im Garten, eine Stunde später", s.place === "garden" && s.clock >= clock + 60 && s.clock < clock + 75 && s.freeSeeds === 3 && s.stock.radish === 0 && s.stock.tomato === 1 && s.season.trust.nine === 1); await b.page.waitForTimeout(150); await image(b.page, "year2_gossip");
  await b.page.evaluate(() => { parzelle17.state.fields[0].soil = "tilled"; }); await b.set({ money: 5, selectedCrop: "tomato" }); await b.use(280, 196, "seed"); s = await b.state(); ok("die Aussaat ist kostenlos", s.fields[0].crop === "tomato" && s.money === 5 && s.freeSeeds === 2);
  await b.gate(); ok("ein Besuch am Tag", (await b.state()).place !== "path" && (await b.toasts()).includes("genügt"));
  const before = (await b.state()).relationship, { morning } = await b.sleep(); s = await b.state(); ok("Frau Kowalke merkt, dass man nur drüben war", s.relationship === before - 4 && morning.includes("nicht am Zaun") && !s.visited);
  await b.set({ clock: 13 * 60 + 5 }); await b.gate(); ok("Mittagsruhe: Tor zu", (await b.state()).place !== "path"); await b.set({ clock: 18 * 60 + 5 }); await b.gate(); ok("abends: Tor zu", (await b.state()).place !== "path"); await b.set({ day: 7, clock: 600 }); await b.gate(); ok("Tag der Begehung: Tor zu", (await b.state()).place !== "path");
  await b.set({ day: 3, clock: 600 }); await b.gate(); await b.set({ x: 500 }); await reload(b.page, "season"); s = await b.state(); ok("Neuladen auf dem Weg: weiter am Gartentor", s.place === "garden" && s.x === 214 && !s.open);

  // Die Vier (Antrag) und die Zwölf (Hecke)
  await b.jumpTo(3, { dutyWeek: 0 }, { day: 3, clock: 540, relationship: 50 }); await b.gate(); await b.neighbor(1); await b.option("Privat"); await b.option(); await b.option(); await b.option(); s = await b.state(); ok("Besuch bei der Vier dauert zwei Stunden", s.clock >= 660 && s.clock < 675 && s.loophole);
  const never = await b.page.evaluate(() => { const random = Math.random; Math.random = () => .7; parzelle17.state.relationship = 0; parzelle17.state.money = 100; return !!(window.restoreRandom = () => { Math.random = random; }); });
  await b.hut(); await b.option("Antrag stellen"); await image(b.page, "year2_loophole"); await b.option(); await b.page.evaluate(() => restoreRandom()); s = await b.state(); ok("mit dem Wort der Vier wird nicht abgelehnt", never && !!s.application.granted); await b.option(); await b.option("hinaus");
  await b.set({ visited: false, clock: 600, hedge: 133, relationship: 50 }); await b.gate(); await b.neighbor(2); ok("ab Woche 3 gibt es den Dienstgang", (await b.options()).includes("Dienstgang")); await image(b.page, "year2_twelve"); await b.option("Privat"); await b.option(); await b.option(); await b.option("1,20 m"); await b.option(); s = await b.state(); ok("die Zwölf schneidet auf 1,20 m", s.hedge === 120 && s.relationship === 47);

  const duty = async (i, choice, energy = 20) => { await b.set({ visited: false, clock: 600, energy, relationship: 50, day: 3 }, { dutyWeek: 0 }); await b.gate(); await b.neighbor(i); await b.option("Dienstgang"); if (choice === "Notieren") await image(b.page, "year2_duty"); await b.option(choice); await b.option(); return b.state(); };
  await b.set({}, { trust: { nine: 3, four: 3, twelve: 3 } }); s = await duty(0, "anpacken"); ok("Mit anpacken: beide zufrieden, 4 Energie", s.season.trust.nine === 4 && s.relationship === 53 && s.energy === 16);
  s = await duty(1, "Husten"); ok("Husten: Vertrauen gewonnen, Wohlwollen verloren", s.season.trust.four === 4 && s.relationship === 47);
  s = await duty(2, "Notieren"); ok("Notieren: Wohlwollen gewonnen, Vertrauen verloren", s.season.trust.twelve === 1 && s.relationship === 55 && s.season.notes === 1);
  await b.set({ visited: false, clock: 600 }); await b.gate(); await b.neighbor(2); ok("wer notiert wurde, hat keine Zeit", (await b.text()).includes("nicht zu sprechen")); await b.option(); await b.neighbor(0); ok("ein Dienstgang je Woche", await b.page.locator("#dialog-options button", { hasText: "Dienstgang" }).isDisabled()); await b.option("Weitergehen"); await b.use(64, 392); ok("zurück durchs Tor ohne Besuch", (await b.state()).place === "garden" && !(await b.state()).visited);
  await b.set({}, { fund: 60 }); await b.gate(); await b.use(400, 412); ok("die gespendete Bank steht am Weg", (await b.toasts()).includes("zwei Plätze")); await b.page.waitForTimeout(100); await image(b.page, "year2_bench");
  // Handy: Weg im Ausschnitt, der mitläuft
  await b.page.setViewportSize({ width: 390, height: 844 }); await b.page.waitForTimeout(500); await b.set({ x: 820 }); ok("Handy: Ausschnitt folgt der Figur", await reaches(b.page, () => parzelle17.camera.w < 960 && parzelle17.camera.x > 960 - parzelle17.camera.w - 2)); await image(b.page, "year2_mobile"); await b.page.setViewportSize({ width: 1280, height: 800 });

  // Im ersten Jahr und in der Einzelwoche klemmt das Tor
  await b.page.evaluate(() => localStorage.clear()); await b.page.reload(); await start(b.page); await b.option(); await b.option(); await b.gate(); ok("in der Einzelwoche klemmt das Tor", (await b.state()).place !== "path" && (await b.toasts()).includes("klemmt"));
}

/* Alle Gespräche und Befunde eines Nachbarn nacheinander, ohne Lücken */
async function talks(b) {
  await b.begin(); await b.jumpTo(4); const counts = await b.page.evaluate(() => Object.values(SECOND_YEAR.neighbors).map(n => n.talks.filter(t => t.when !== "gnomeFound").length));
  for (let i = 0; i < 3; i++) { const heard = []; for (let k = 0; k <= counts[i]; k++) { await b.set({ visited: false, clock: 540, day: 3, benefits: ["nine", "four", "twelve"] }); await b.gate(); await b.neighbor(i); await b.option("Privat"); heard.push(await b.text()); while ((await b.state()).place === "path") await b.option(); }
    ok(`Nachbar ${i + 1}: ${counts[i]} verschiedene Gespräche, danach schweigt man gut`, new Set(heard).size === counts[i] + 1 && heard.at(-1).includes("Es ist alles gesagt") && heard.every(NO_PLACEHOLDERS)); }
  const s = await b.state(); ok("Gespräche am Zaun taugen für den Einspruch", s.sources.some(k => k.startsWith("neighbors.")));
  await b.inspect(false, { sources: s.sources.filter(k => k.startsWith("neighbors.")) }); await b.option("Einspruch"); const right = await b.page.evaluate(() => SECOND_YEAR.citations[parzelle17.state.appeal.choices.find(x => x[1])[0]][0]); await b.option(right); ok("auch erfolgreich", (await b.text()).includes(right) || (await b.state()).appeal.upheld);
}

/* Ganze acht Wochen mit allen Szenen, ohne je durchs Tor zu gehen */
async function season(b) {
  await b.begin({ ...LAST, ending: "standoff", decor: ["lantern"] }, "Laterne"); let s = await b.state(); ok("nach dem Stillhalteabkommen ist das Druckmittel schon verbraucht", s.pumpkin === "leverage" && s.season.leverageUsed); const texts = [];
  await b.page.evaluate(() => { parzelle17.state.x = 775; parzelle17.state.y = parzelle17.neighbor.y; }); await b.page.keyboard.press("e"); await dialogShown(b.page); ok("Montagsgespräch zum neuen Amt", (await b.text()).includes("Zweiter Vorsitz")); await b.option(); await b.option(); if ((await b.state()).open) await b.option();
  const answers = { 1: "Ohne Bedingungen", 2: "Ich mache mit", 3: "Was möchten Sie", 4: "Genehmigt", 5: "wiederholen", 6: "Feierabend", 7: "Das Kreuz", 8: "Nebeneinander" };
  for (let week = 1; week <= 8; week++) {
    await b.set({ day: 4 }); const { scene } = await b.sleep(answers[week]); texts.push(...scene); s = await b.state(); ok(`Woche ${week}: Szene mit ${scene.length} Seiten`, scene.length >= 4 && !!s.season.scenes[week]);
    if (week === 1) ok("Versöhnung in Woche 1", s.pumpkin === "friend"); if (week === 4) ok("Szene 4 greift den Wunsch auf", scene.join().includes("ich reiche es nach"));
    ok(`Woche ${week} ohne Abmahnung`, await b.inspect() !== "warning"); texts.push(await b.text()); await image(b.page, `year2_verdict${week}`); if (week === 8) break;
    await b.option(); ok(`Woche ${week}: Freischaltung`, await b.title() === await b.page.evaluate(() => SEASON_TEXTS.unlock.title)); await b.option(); ok(`Woche ${week}: nichts doppelt freigeschaltet`, (l => new Set(l).size === l.length && !l.includes(undefined))((await b.state()).season.unlocked)); texts.push(await b.text()); await b.option(); texts.push(await b.text()); if (week > 2) ok("versäumter Dienstgang ist nur ein Satz", texts.at(-1).includes("Gedenkminute")); await b.option("beginnen");
  }
  for (let i = 0; i < 20 && (await b.state()).phase !== "finished"; i++) { await b.option((await b.options()).includes("schief") ? "schief" : (await b.options()).includes("Hineinsetzen") ? "hineinsetzen" : undefined); texts.push(await b.text()); }
  s = await b.state(); ok(`Finale erreicht: ${s.season.ending} bei Beziehung ${s.relationship}, Falle erkannt`, s.phase === "finished" && s.season.counter.trap === true); ok("keine Platzhalter", texts.every(NO_PLACEHOLDERS));
}

/* Acht Wochen wirklich gärtnern: Der eine Bot geht nie durchs Tor, der andere nimmt jeden Tag einen Besuch und jede Gefälligkeit mit.
   Beide müssen ohne Abmahnung auskommen, und der Besucher darf es nicht wesentlich leichter haben. */
async function garden(b, visits) {
  await b.begin(LAST, "Ohne");
  const report = await b.page.evaluate(async visits => { // läuft ganz im Spiel, die Bilder werden von Hand weitergedreht: So dauern acht Wochen keine Minute
    const P = parzelle17, wait = window.setTimeout.bind(window), pause = ms => new Promise(f => wait(f, ms)), lines = []; let picture = null, time;
    window.setTimeout = (f, ms) => wait(f, Math.min(ms, 5)); window.requestAnimationFrame = f => { picture = f; return 1; }; BALANCE.MINUTES_PER_SECOND = 0;
    ["fill", "stroke", "fillRect", "drawImage", "fillText", "strokeText"].forEach(k => { CanvasRenderingContext2D.prototype[k] = () => {}; }); // niemand sieht zu, und Zeichnen wäre die meiste Arbeit
    while (!picture) await pause(5); time = performance.now(); // Die Zeit läuft dort weiter, wo das letzte echte Bild war. Spränge sie zurück, wären alle Handgriffe so lange gesperrt, wie die Seite schon offen ist
    const tick = n => { for (; n--;) { const f = picture; picture = null; f?.(time += 50); } }, S = () => P.state, days = Object.fromEntries(Object.entries({ ...BALANCE.CROPS, ...BALANCE.SEASON.CROPS }).map(([k, x]) => [k, x.days]));
    const buttons = () => [...document.querySelectorAll("#dialog-options button")].filter(k => !k.disabled), offers = t => buttons().find(k => k.textContent.includes(t));
    const choose = t => { const k = t ? offers(t) : buttons()[0]; if (!k) throw Error(`„${t}“ fehlt: ${document.querySelector("#dialog").innerText}`); k.click(); };
    const use = (x, y, tool) => { Object.assign(S(), { x, y, ...(tool && { tool }) }); tick(7); dispatchEvent(new KeyboardEvent("keydown", { code: "KeyE" })); dispatchEvent(new KeyboardEvent("keyup", { code: "KeyE" })); };
    const work = (tool, x, y) => { const { energy } = S(); use(x, y, tool); if (S().energy < energy) S().clock += 6; }, field = (tool, i) => work(tool, 280 + i % 8 * 60, 196 + Math.floor(i / 8) * 60); // 6 Minuten Weg je Handgriff
    const pairs = Array.from({ length: 24 }, (_, n) => [Math.floor(n / 4) * 8 + n % 4, Math.floor(n / 4) * 8 + 7 - n % 4]), F = i => S().fields[i], fresh = i => (F(i).crop || F(i).harvested) && !F(i).old, planted = () => S().fields.filter((_, i) => fresh(i)).length;
    const awake = () => { if (S().clock > 12.6 * 60 && S().clock < 15 * 60) S().clock = 15 * 60; return S().energy > 0 && S().clock < 17.6 * 60; };
    for (let week = 1; week <= 8; week++) {
      for (let day = 1; day <= 7; day++) {
        use(775, P.neighbor.y); while (P.dialogOpen) choose();
        S().fields.forEach((f, i) => { if (f.crop && f.growth >= days[f.crop] && awake()) field("hoe", i); });
        while (S().hedge + (7 - day) * 4 > 125 && S().hedge >= 125 && awake()) { const h = S().hedge; work("shears", 500, 138); if (S().hedge === h) break; }
        S().fields.forEach((f, i) => { if (f.crop && !f.wet && awake()) field("can", i); });
        S().selectedCrop = "radish";
        for (const pair of pairs) {
          if (planted() >= 18 || S().energy < 6 || !awake()) break;
          if (pair.some(i => F(i).soil === "thorns" || F(i).decor || F(i).crop) || pair.every(fresh) || S().money < 2) continue;
          for (const i of pair) { awake(); if (F(i).soil === "wild") field("hoe", i); field("seed", i); field("can", i); }
        }
        if (day === 7 && S().hedge > 125 && awake()) work("shears", 500, 138); awake();
        if (visits && day < 7 && S().clock < 17.5 * 60) { // reihum, je Woche ein Dienstgang
          const open = Object.keys(BALANCE.YEARS[2].PATH.NEIGHBORS).slice(0, week), i = Object.keys(BALANCE.YEARS[2].PATH.NEIGHBORS).indexOf(open[(day - 1) % open.length]); use(214, 574);
          if (S().place === "path") { use([260, 540, 820][i], 392); if (offers("Dienstgang")) { choose("Dienstgang"); choose("Husten"); } for (let n = 0; n < 12 && P.dialogOpen; n++) choose(); if (S().place === "path") use(64, 392); }
        }
        if (Object.values(S().stock).some(Boolean)) { use(114, 290); choose("Ernte verkaufen"); choose("verkaufen"); choose("hinaus"); }
        if (day === 7 && S().extraRules.includes("cash") && S().money > 20) { use(114, 290); choose("Spendendose"); choose(offers("bleiben 20") ? "bleiben 20" : "einwerfen"); choose("Zurück"); choose("hinaus"); }
        if (day < 7) { use(114, 290); choose("Schlafen"); for (let n = 0; n < 20 && S().day === day; n++) choose(); await pause(20); choose(); }
      }
      const s = JSON.parse(JSON.stringify(S())), n = planted(); use(114, 290); choose("Begehung"); for (let i = 0; i < 14 && S().phase !== "ended"; i++) choose();
      lines.push({ outcome: S().outcome, t: `${week}: ${S().outcome}, ${n} Felder, Hecke ${s.hedge}, ${s.money} €, Beziehung ${Math.round(s.relationship)} (${s.extraRules})` }); if (S().outcome === "warning") break;
      if (week < 8) { choose(); choose(); choose(); choose("beginnen"); }
    }
    return { lines, trust: Object.values(S().season.trust) };
  }, visits);
  ok(`${visits ? "Besucher" : "Einsiedler"} acht Wochen ohne Abmahnung, Vertrauen ${report.trust}\n        ${report.lines.map(x => x.t).join("\n        ")}`, report.lines.length === 8 && report.lines.every(x => x.outcome !== "warning"));
}
const recluse = b => garden(b, false), visitor = b => garden(b, true);

/* Alle fünf Ausgänge und der Aktenordner */
async function endings(b) {
  const kind = { 1: "boardKept", 2: "joined", 3: "askedWish", 4: "granted", 5: "again", 6: "restKept", 7: "stillNeeded", 8: "signedBeside" }, cold = { 1: "boardShrugged", 2: "hard", 3: "applied", 4: "postponed", 5: "backToWork", 6: "napNoted", 7: "leftOpen", 8: "unsigned" };
  const cases = [
    ["doubleChair", "Doppelspitze", { scenes: kind }, { relationship: 85 }, "hineinsetzen"],
    ["handover", "Übergabe des Vorsitzes", { scenes: cold, trust: { nine: 2, four: 3, twelve: 0 } }, { relationship: 50 }, "Husten"],
    ["unchanged", "Alles bleibt", { scenes: cold }, { relationship: 50 }, "Husten"],
    ["ironOrder", "Eiserne Ordnung", { scenes: kind, notes: 3 }, { relationship: 90 }, "Notieren"],
    ["impeached", "Amtsenthebung", { scenes: kind, warnings: 2 }, { relationship: 90 }, "Husten"],
    ["impeached", "Amtsenthebung", { scenes: kind, warnings: 2 }, { relationship: 30 }, null],
  ];
  for (const [i, [id, title, season, changes, choice]] of cases.entries()) {
    if (!i) await b.begin(); else { await b.option("neue Saison"); await b.option("zweite Pachtjahr"); await b.option("Ohne Andenken"); await b.option("trete"); }
    await b.jumpTo(choice ? 8 : 3, season, changes); const outcome = await b.inspect(!!choice); if (!choice) { ok("dritte Abmahnung kostet nur das Amt", outcome === "warning" && (await b.options()).includes("Klemmbrett abgeben")); await b.option("Klemmbrett"); await b.option(); }
    const pages = []; let reloaded = false; for (let k = 0; k < 40 && (await b.title()) !== title; k++) {
      const o = await b.options(), t = choice && o.includes("umblättern") ? { hineinsetzen: "Sich hineinsetzen", Husten: "Husten", Notieren: "Notieren" }[choice] : undefined; await b.option(t); await dialogShown(b.page); pages.push(await b.text());
      if (id === "handover" && !reloaded && (await b.options()).includes("schief")) { reloaded = true; await image(b.page, "year2_counter"); await b.option("in Ordnung"); await reload(b.page, "season"); pages.push(await b.text()); } // Neuladen mitten in der Gegenbegehung
    }
    ok(`Ausgang ${id}: ${title}`, await b.title() === title && (await b.state()).season.ending === id && pages.every(NO_PLACEHOLDERS)); await image(b.page, `year2_ending_${i}_${id}`);
    if (i === 0) { await b.option("Bescheid als Bild"); await b.page.waitForTimeout(200); await image(b.page, "year2_certificate"); await b.option("Zurück"); await reload(b.page, "season").catch(() => {}); }
    if (i === 0) { await b.page.waitForTimeout(200); if (await b.title() === "Welches Pachtjahr?") { await b.option("Zurück"); await b.page.getByRole("button", { name: "Letzter Saisonbescheid" }).click(); } ok("und bleibt nach dem Neuladen", await b.title() === title); }
  }
  await b.option("Aktenordner"); ok("Ordner zeigt fünf von fünf", (await b.text()).includes("Ausgänge des zweiten Jahres: 5 von 5")); await image(b.page, "year2_records");
}

/* Textlisten: jede Lage ergibt lesbare Szenen, alle Stichworte sind bekannt, nichts fehlt */
async function texts(b) {
  const errors = await b.page.evaluate(() => {
    const T = SECOND_YEAR, S = T.season, Y = BALANCE.YEARS[2], f = [], ids = Object.keys(Y.PATH.NEIGHBORS), kinds = Object.keys(Y.DRAFTS.KINDS), matches = (w, l) => !w || w.split(" ").every(x => x[0] === "!" ? !l.has(x.slice(1)) : l.has(x));
    const remember = n => [...new Set(S.scenes[n].answers.map(a => a.remember))], endings = Object.keys(SEASON_TEXTS.endings), product = lists => lists.reduce((a, l) => a.flatMap(x => l.map(y => [...x, ...y])), [[]]);
    const words = new Set(["warm", "cold", "friend", "leverage", "benchSaved", "past:table", "week4", "gnomeFound", "note", "cough", "help", ...endings.map(e => "past:" + e), ...["building", "moving", "soup"].map(e => "past:" + e), ...kinds.map(k => "rule:" + k), ...ids.flatMap(id => [0, 1, 2].map(n => `${id}:${n}`)), ...Object.keys(S.scenes).flatMap(remember)]);
    (function walk(x, at) { if (x && typeof x === "object") { if (typeof x.when === "string") x.when.split(" ").forEach(w => words.has(w.replace("!", "")) || f.push(`${at}: Stichwort ${w}`)); Object.entries(x).forEach(([k, y]) => walk(y, `${at}.${k}`)); } })(T, "");
    for (const n of Object.keys(S.scenes)) {
      const z = S.scenes[n], used = new Set([...z.pages, ...z.answers, ...z.after].flatMap(x => (x.when || "").split(" ").map(w => w.replace("!", "")))), earlier = Object.keys(S.scenes).filter(m => +m < +n && remember(m).some(x => used.has(x))).map(m => remember(m).map(x => [x]));
      for (const l0 of product([[["warm"], ["cold"]], [["friend"], ["leverage"]], endings.map(e => ["past:" + e]), +n > 1 ? kinds.map(k => ["rule:" + k]) : [[]], n === "5" ? product(ids.map(id => [[`${id}:0`], [`${id}:1`]])) : [[]], [[], ["benchSaved"]], ...earlier])) {
        const l = new Set(l0), pages = z.pages.filter(x => matches(x.when, l)).length, answers = z.answers.filter(x => matches(x.when, l)).length; if (pages < 2 || answers < 3 || answers > 4) f.push(`Szene ${n} (${l0}): ${pages}/${answers}`);
        z.answers.forEach(a => z.after.some(y => matches(y.when, new Set([...l, a.remember]))) || f.push(`Szene ${n}: kein Nachsatz nach ${a.remember}`));
      }
      remember(n).forEach(x => S.memories[x] || f.push("Rückblick fehlt: " + x));
    }
    ids.forEach(id => { const N = T.neighbors[id]; if (!T.gossip[id]?.length || N.findings.some(x => !x.note || !x.cough || !x.help) || N.talks.some(t => t.answers.length !== 2)) f.push("Nachbar unvollständig: " + id); [0, 1, 2].forEach(n => N.statements.some(s => matches(s.when, new Set([`${id}:${n}`]))) || f.push("Stellungnahme fehlt: " + id)); });
    kinds.forEach(k => { const K = Y.DRAFTS.KINDS[k]; if (!T.drafts[k] || !T.neighbors[K.pleases].pleased[k] || !T.neighbors[K.hits].hit[k] || !BALANCE.EXTRA_RULES[k]) f.push("Entwurf unvollständig: " + k); });
    Object.keys(T.citations).forEach(k => { const [, id, i] = k.split("."); T.neighbors[id].talks[i] || f.push(k); }); endings.forEach(e => T.openings[e] || f.push("Eröffnung fehlt: " + e));
    for (let w = 1; w <= Y.WEEKS; w++) if (!S.scenes[w] || (w > 1 && !S.weekChange[w]) || (w < Y.WEEKS && (!S.outlook[w] || !Y.UNLOCKS[w - 1])) || !Y.RELATIONSHIP_CAPS[w - 1] || !S.verdicts.exemplary[w - 1] || !S.verdicts.pumpkinGodparent[w - 1]) f.push("Woche unvollständig: " + w);
    if (S.monday.good.length < Y.WEEKS - 1 || Object.keys(S.endings).some(e => !(e in Y.ENDINGS) && e !== "unchanged")) f.push("Montag oder Ausgänge"); return f;
  });
  ok("Texte des zweiten Jahres vollständig " + errors.slice(0, 5).join("; "), !errors.length);
}

/* Englisch gespielt, ohne deutsche Reste auf dem Bildschirm */
async function english(b) {
  await b.records({ endings: ["friendship"], last: { ...LAST, ending: "friendship" } }); await b.page.evaluate(() => localStorage.setItem("parzelle17.language", "en")); await b.page.reload();
  const found = new Set(), read = async () => { for (const l of (await b.page.evaluate(() => document.body.innerText)).replace(/Deutsch|Günther/g, "").split("\n")) if (/[äöüßÄÖÜ„]|\b(der|das|und|nicht|ist|Sie|Woche|Tag|Uhr|von|mit|noch|Hecke|Laube|undefined|NaN)\b/.test(l)) found.add(l); };
  await start(b.page, "season"); while ((await b.state()).open) { await read(); await b.option(); } await b.gate(); await read(); await image(b.page, "english-path");
  await b.set({}, { week: 3 }); for (let i = 0; i < 3; i++) { await b.set({ visited: false, clock: 540 }); if ((await b.state()).place !== "path") await b.gate(); await b.neighbor(i); while ((await b.state()).open) { await read(); await b.option(); } await read(); }
  await press(b.page, "r"); await read(); await b.option(); await b.jumpTo(7); await b.inspect(true, {}, "Wait for the inspection"); await b.option().catch(() => {}); for (let i = 0; i < 5 && (await b.state()).phase !== "playing"; i++) { await read(); if (i === 1) await image(b.page, "english-drafts"); await b.option(); }
  await b.jumpTo(8, { scenes: { 1: "boardKept", 6: "keptWatch", 7: "neededWords" } }); await b.set({ day: 7 }); await b.hut(); await b.option("Wait for the inspection"); for (let i = 0; i < 35 && (await b.state()).phase !== "finished"; i++) { await read(); await b.option(); } await read(); await image(b.page, "english-year2-ending");
  ok("Englisch bis zum Ausgang ohne deutsche Reste " + [...found].join(" | "), (await b.state()).phase === "finished" && !found.size);
}

const RUNS = { recluse, visitor, unlocking, drafts, path, talks, season, endings, texts, english };
(async () => {
  const requested = process.argv.slice(2), unknown = requested.filter(n => !RUNS[n]);
  if (unknown.length) { console.log(`Unbekannt: ${unknown}. Möglich: ${Object.keys(RUNS).join(", ")}`); process.exitCode = 1; return; }
  const browser = await chromium.launch();
  await Promise.all((requested.length ? requested : Object.keys(RUNS)).map(async name => {
    const page = await newPage(browser, name, null);
    try { await RUNS[name](new Bot(page)); } catch (e) { ok(`${name}: ${e.stack}`, false); await image(page, name + "_error"); }
    await page.context().close();
  }));
  await browser.close(); finish();
})();
