"use strict";
/* Mini-Games: Hecke nach Augenmaß, Formular, Wurzel ziehen, Günther wiegen und Haltung bewahren. Auslöser, Überspringen, Bonus, Bedienung mit Tastatur, Maus und Finger. */
const { chromium, ENGINE, PAGE_URL, ok, finish, newPage, image, dialogShown, press } = require("./helpers");

const PAUSE = ENGINE === "chromium" ? 300 : 1200; // Pause zwischen zwei Handgriffen: Sie läuft in Spielzeit, und die hinkt in langsam gezeichneten Engines nach
const tools = page => {
  const t = {
    state: () => page.evaluate(() => parzelle17.state), set: a => page.evaluate(a => { Object.assign(parzelle17.state, a); parzelle17.render(); }, a),
    title: () => page.textContent("#dialog-title"), text: () => page.textContent("#dialog-text"), open: () => page.evaluate(() => parzelle17.dialogOpen),
    option: async name => { await page.waitForTimeout(220); await page.locator("#dialog-options button", { hasText: name }).first().click(); await page.waitForTimeout(80); },
    dismiss: async () => { while (await t.open()) { await page.waitForTimeout(220); await page.locator("#dialog-options button:enabled").first().click(); } },
    games: () => page.evaluate(() => { BALANCE.MINIGAMES.HEDGE.PER_WEEK = 2; BALANCE.MINIGAMES.FORM.QUESTIONS = 4; BALANCE.MINIGAMES.ROOT.AFTER_FIELDS = [2, 10]; BALANCE.MINIGAMES.SCALE.PER_WEEK = BALANCE.MINIGAMES.COMPOSURE.PER_WEEK = 1; }),
    hoe: async (hoed, a = {}) => { await t.set({ x: 280, y: 200, tool: "hoe", clock: 600, energy: 10, portions: 0, finds: { hoed, at: [] }, ...a }); await page.evaluate(() => { parzelle17.state.fields[0] = { soil: "wild" }; }); await page.waitForTimeout(PAUSE); await press(page, "e"); },
    gap: async (a = {}) => { await t.set({ x: 776, y: 520, day: 4, clock: 600, pumpkin: "friend", relationship: 40, ...a }); await page.waitForTimeout(PAUSE); await press(page, "e"); },
    cut: async (a = {}) => { await t.set({ x: 500, y: 136, tool: "shears", clock: 600, energy: 20, hedge: 125, ...a }); await page.waitForTimeout(PAUSE); await press(page, "e"); },
    luck: n => page.evaluate(n => { window.realRandom ??= Math.random; Math.random = n === null ? realRandom : () => n; }, n),
    stampForm: async () => { await t.set({ application: null, money: 50, clock: 600, relationship: 30, x: 114, y: 290 }); await press(page, "e"); await t.option("Antrag stellen"); await t.option("Meinungsfreiheit"); },
    inspect: async (a = {}) => { await t.set({ phase: "playing", day: 7, clock: 1000, x: 114, y: 290, relationship: 40, hedge: 119, ...a }); await page.waitForTimeout(PAUSE); await press(page, "e"); await t.option("Begehung"); await t.option("Bitte sehr"); },
    result: () => page.waitForFunction(() => parzelle17.dialogOpen && !parzelle17.game, null, { timeout: 30000 }),
  };
  return t;
};
const game = page => page.evaluate(() => { const g = parzelle17.game; return g && { ...g.shears, ...g.root, ...g.composure, moves: g.moves, balance: g.balance, finished: g.finished, deviation: g.deviation }; });

/* Hält mit den Pfeiltasten gegen, sobald die Schere sichtbar abweicht */
async function steer(page) {
  await page.keyboard.down("ArrowRight"); let held = null;
  for (let g = await game(page); g && !g.finished; g = await game(page)) {
    const key = g.y > g.goal + 2 ? "ArrowUp" : g.y < g.goal - 2 ? "ArrowDown" : null;
    if (key !== held) { if (held) await page.keyboard.up(held); if (key) await page.keyboard.down(key); held = key; }
    await page.waitForTimeout(16);
  }
  if (held) await page.keyboard.up(held); await page.keyboard.up("ArrowRight");
}

async function hedge(page) {
  const t = tools(page); await t.dismiss(); await t.games();
  await t.cut({ day: 2, relationship: 40, clock: 14 * 60 }); ok("Hecke: kein Mini-Game in der Mittagsruhe", !await t.open() && (await t.state()).hedge === 115);
  await t.cut({ relationship: 40 }); let s = await t.state(); ok("Hecke: erster Schnitt des Tages öffnet das Mini-Game", (await t.title()) === "Hecke nach Augenmaß" && s.hedge === 115 && s.energy === 19);
  await press(page, "1"); s = await t.state(); ok("Hecke: Überspringen ändert nichts", !await t.open() && s.relationship === 40 && s.hedge === 115 && s.energy === 19);
  await t.cut(); ok("Hecke: am selben Tag nicht noch einmal", !await t.open());
  await t.cut({ day: 3, relationship: 40 }); await page.waitForTimeout(200); await steer(page); await image(page, "minigame_hedge_done"); await t.result(); s = await t.state();
  ok("Hecke: gerade mit der Tastatur geschnitten, drei Punkte", s.relationship === 43 && /^\s*„?\d+ Millimeter/.test((await t.text()).trim())); await image(page, "minigame_hedge_result"); await t.dismiss();
  await t.cut({ day: 4 }); ok("Hecke: höchstens zweimal je Woche", !await t.open());
  await t.set({ games: { hedge: 1, day: 3 } }); await t.cut({ day: 5, relationship: 40 }); const r = await page.locator("canvas.game").boundingBox(), px = r.width / 600;
  await page.mouse.move(r.x + 20 * px, r.y + 120 * px); await page.mouse.down(); await page.mouse.move(r.x + 60 * px, r.y + 120 * px, { steps: 4 }); await page.waitForTimeout(600); const g = await game(page); ok(`Hecke: Ziehen mit der Maus schneidet (${g.x})`, g.x > 60 && g.x < 80); await image(page, "minigame_hedge");
  for (let i = 1; i < 45 && (await game(page))?.finished === false; i++) { await page.mouse.move(r.x + (60 + i * 13) * px, r.y + (120 + i * 1.6) * px); await page.waitForTimeout(110); }
  await page.mouse.up(); await page.keyboard.down("ArrowRight"); await t.result(); await page.keyboard.up("ArrowRight"); s = await t.state(); ok("Hecke: schief kostet nichts", s.relationship === 40 && (await t.text()).includes("Sie nickt trotzdem")); await image(page, "minigame_hedge_crooked"); await t.dismiss();
  await page.evaluate(() => { delete parzelle17.state.games; }); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await press(page, "1"); ok("Hecke: Stand ohne das neue Feld lädt", (await t.state()).day === 5 && !(await t.state()).games);
}

/* Füllt richtig aus, bis auf mistakes Felder */
async function fillIn(page, mistakes = 0) {
  const day = await page.evaluate(() => parzelle17.state.day), RIGHT = { "Nummer der Parzelle": "17", "Heute ist Tag": String(day), "Die Mittagsruhe endet um": "15:00", "Den Vorsitz führt": "Frau Kowalke" };
  const fields = page.locator(".form > div"), n = await fields.count(); let wrong = 0;
  for (let i = 0; i < n; i++) {
    const f = fields.nth(i), label = (await f.locator("b").textContent()).replace(/^\d\. /, ""), buttons = f.locator("button"), names = await buttons.allTextContents();
    const right = label === "Beantragt wird" ? names.find(x => x.includes("Meinungsfreiheit")) : RIGHT[label] ?? null;
    if (label !== "Begründung (bitte freilassen)" && !names.includes(right)) ok(`Formular: ${label} hat eine richtige Antwort`, false);
    const choice = wrong < mistakes ? (wrong++, names.find(x => x !== right)) : right; if (choice) await buttons.nth(names.indexOf(choice)).click();
  }
  return n;
}
const stampAt = async (page, low, high, name = "Stempeln") => { await page.evaluate(([low, high, name]) => new Promise(done => { const look = () => { const d = parzelle17.game.deviation; d >= low && d <= high ? ([...document.querySelectorAll("#dialog-options button")].find(b => b.textContent.includes(name)).click(), done()) : requestAnimationFrame(look); }; look(); }), [low, high, name]); };

async function form(page) {
  const t = tools(page); await t.dismiss(); await t.games(); await t.set({ day: 3 });
  // Aussicht bei Beziehung 30: 45 %. Mit 0,55 ist der Antrag nur mit dem vollen Bonus genehmigt
  await t.stampForm(); ok("Formular: vier Felder, noch keine Gebühr", (await fillIn(page)) === 4 && (await t.state()).money === 50 && !(await t.state()).application); await image(page, "minigame_form");
  await t.option("Weiter zum Stempel"); ok("Formular: danach kommt der Stempel", (await t.title()) === "Der Stempel"); await image(page, "minigame_stamp");
  await t.luck(.55); await stampAt(page, 0, 12); await page.waitForTimeout(200); await image(page, "minigame_stamp_done"); await t.result(); await t.luck(null); let s = await t.state();
  ok("Formular: sauber ausgefüllt wird aus der Ablehnung eine Genehmigung", s.application.granted === "hedge" && s.money === 40 && (await t.text()).includes("4 von 4 Feldern richtig, Stempel sitzt")); await image(page, "minigame_form_result"); await t.dismiss();
  await t.stampForm(); await t.luck(.55); await t.option("Von Frau Kowalke"); await t.luck(null); s = await t.state(); ok("Formular: Überspringen gibt die übliche Entscheidung", s.application.granted === null && s.money === 40 && !(await t.text()).includes("Feldern richtig")); await t.dismiss();
  await t.stampForm(); await fillIn(page, 1); await t.option("Weiter"); await t.luck(.5); await stampAt(page, 0, 12); await t.result(); await t.luck(null); ok("Formular: ein Fehler, kleiner Bonus", (await t.state()).application.granted === "hedge" && (await t.text()).includes("3 von 4")); await t.dismiss();
  await t.stampForm(); await fillIn(page, 2); await t.option("Weiter"); await t.luck(.46); await stampAt(page, 60, 200); await t.result(); await t.luck(null); ok("Formular: danebengestempelt ist wie übersprungen", (await t.state()).application.granted === null && (await t.text()).includes("Wanderschaft")); await t.dismiss();
  await t.stampForm(); await t.option("Weiter"); await t.option("Von Frau Kowalke"); ok("Formular: auch der Stempel lässt sich überspringen", !!(await t.state()).application && !(await t.text()).includes("Stempel sitzt")); await t.dismiss();
  await t.stampForm(); await press(page, "e"); ok("Formular: Ankreuzen mit der Tastatur", await page.locator(".form [aria-pressed=true]").count() === 1); await press(page, "e"); ok("Formular: noch einmal macht das Feld frei", await page.locator(".form [aria-pressed=true]").count() === 0);
  await press(page, "1"); await press(page, "e"); await t.result(); ok("Stempel mit der Tastatur", !!(await t.state()).application); await t.dismiss();
}

/* Zieht mit der Pfeiltaste und lässt nach, sobald die Grenze näher kommt */
async function pull(page) {
  let held = false; const hold = async on => { if (on !== held) { held = on; await page.keyboard[on ? "down" : "up"]("ArrowUp"); } };
  for (let g = await game(page); g && !g.finished; g = await game(page)) { await hold(g.force < g.limit - 12); await page.waitForTimeout(16); }
  await hold(false);
}
const tear = async page => { await page.keyboard.down("ArrowUp"); await page.waitForFunction(() => !parzelle17.game || parzelle17.game.finished, null, { timeout: 15000 }); await page.keyboard.up("ArrowUp"); };

async function root(page) {
  const t = tools(page); await t.dismiss(); await t.games(); let s; const tilled = async () => (await t.state()).fields[0].soil === "tilled";
  await t.hoe(0, { day: 2 }); ok("Wurzel: nicht beim ersten Feld", !await t.open() && await tilled());
  await t.hoe(1, { clock: 14 * 60 }); ok("Wurzel: nicht in der Mittagsruhe", !await t.open() && await tilled());
  await t.hoe(1); ok("Wurzel: ab dem zweiten Feld sitzt ein Löwenzahn fest", (await t.title()) === "Ein Löwenzahn sitzt fest" && await tilled()); await image(page, "minigame_root");
  await press(page, "1"); s = await t.state(); ok("Wurzel: Überspringen ändert nichts", !await t.open() && await tilled() && s.energy === 9 && s.portions === 0 && !s.games.dandelions);
  await t.hoe(12); ok("Wurzel: höchstens einmal am Tag", !await t.open());
  await t.hoe(12, { day: 3 }); await page.waitForTimeout(200); await pull(page); await image(page, "minigame_root_done"); await t.result(); s = await t.state();
  ok("Wurzel: mit Gefühl kommt sie ganz heraus, Kompost und Energie", (await t.title()) === "Mit der ganzen Wurzel" && s.portions === 1 && s.energy === 10 && (await t.text()).includes("1 Portion Kompost")); await image(page, "minigame_root_result"); await t.dismiss();
  await t.hoe(12, { day: 4 }); ok("Wurzel: höchstens zweimal je Woche", !await t.open());
  await t.set({ games: { root: 1, rootDay: 3 } }); await t.hoe(12, { day: 4 }); await page.waitForTimeout(200); await tear(page); await t.result(); s = await t.state();
  ok("Wurzel: mit Gewalt reißt sie ab, das kostet nichts", (await t.title()) === "Abgerissen" && await tilled() && s.energy === 9 && s.portions === 0 && (await t.text()).includes("trotzdem gehackt")); await image(page, "minigame_root_torn"); await t.dismiss();
  const rules = () => page.evaluate(() => { const r = parzelle17.evaluateGarden(); return JSON.stringify([r.v, r.n]); }), before = await rules();
  await t.set({ x: 114, y: 290, clock: 1000 }); await page.waitForTimeout(PAUSE); await press(page, "e"); await t.option("Schlafen gehen"); await page.waitForTimeout(900); await dialogShown(page);
  ok("Wurzel: am nächsten Morgen steht der Löwenzahn wieder da", /Löwenzahn/.test(await t.text()) && (await t.state()).day === 5); await t.dismiss(); await page.waitForTimeout(200); await image(page, "minigame_root_back");
  ok("Wurzel: die Verstärkung ändert nichts an den Regeln und am Feld", (await rules()) === before && await tilled());
  await t.set({ x: 280, y: 200, tool: "seed", selectedCrop: "radish", money: 20 }); await press(page, "e"); ok("Wurzel: auf dem Feld lässt sich säen", (await t.state()).fields[0].crop === "radish");
  await t.set({ games: { root: 1, rootDay: 3 } }); await t.hoe(12, { day: 6 }); const r = await page.locator("canvas.game").boundingBox(), px = r.width / 600;
  await page.mouse.move(r.x + 270 * px, r.y + 200 * px); await page.mouse.down(); await page.mouse.move(r.x + 270 * px, r.y + 150 * px, { steps: 4 }); await page.waitForTimeout(500); let g = await game(page); ok(`Wurzel: Ziehen mit der Maus hält die Kraft (${Math.round(g.force)})`, g.force > 30 && g.force < 40 && g.out > 0);
  await page.mouse.up(); await page.waitForTimeout(900); g = await game(page); ok("Wurzel: Loslassen lässt nach", g.force === 0 && !g.finished); await t.dismiss();
}

/* Legt die Gewichte von schwer nach leicht auf und nimmt wieder herunter, was zu viel ist */
async function balance(page) {
  const names = ["Satzung", "Gießkanne, voll", "Zwerg, beschlagnahmt", "Gießkanne, leer", "Zwerg, geständig", "Nachträge, lose"], tap = n => page.locator(".weights button", { hasText: n }).click();
  for (const n of names) { let g = await game(page); if (!g.balance || !g.moves) break; await tap(n); g = await game(page); if (g.balance < 0 && g.moves) await tap(n); }
}
async function scale(page) {
  const t = tools(page); await t.dismiss(); await t.games(); let s;
  await t.gap({ day: 3 }); ok("Waage: nicht vor Tag 4", !await t.open()); await t.gap({ clock: 14 * 60 }); ok("Waage: nicht in der Mittagsruhe", !await t.open());
  await t.gap({ pumpkin: "leverage" }); ok("Waage: nicht, wenn Günther ein Druckmittel ist", !await t.open());
  await t.set({ day: 3, pumpkin: "friend", x: 114, y: 290, clock: 1000 }); await page.waitForTimeout(PAUSE); await press(page, "e"); await t.option("Schlafen gehen"); await page.waitForTimeout(900); await dialogShown(page); ok("Waage: steht am Morgen im Aushang", (await t.text()).includes("Vereinswaage")); await t.dismiss();
  await t.gap(); ok("Waage: Günther wird gewogen", (await t.title()) === "Günther wird gewogen" && await page.locator(".weights button").count() === 6);
  await page.waitForTimeout(700); await image(page, "minigame_scale"); await press(page, "2"); s = await t.state(); ok("Waage: Überspringen ändert nichts", !await t.open() && s.relationship === 40);
  await t.gap(); ok("Waage: höchstens einmal je Woche", !await t.open());
  await t.luck(.6); await t.set({ games: {} }); await t.gap(); await t.luck(null); await balance(page); ok("Waage: es geht genau auf", (await game(page)).balance === 0); await page.waitForTimeout(900); await image(page, "minigame_scale_done"); await t.option("Ablesen lassen"); await t.result(); s = await t.state();
  ok("Waage: ausgeglichen gibt drei Punkte", s.relationship === 43 && (await t.text()).includes("Eingetragenes Gewicht")); await image(page, "minigame_scale_result"); await t.dismiss();
  await t.set({ games: {} }); await t.gap(); await t.option("Ablesen lassen"); await t.result(); s = await t.state(); ok("Waage: ohne Gewichte kostet es nichts", s.relationship === 40 && (await t.text()).includes("Mit Bleistift")); await t.dismiss();
  await t.set({ games: {} }); await t.gap(); for (let i = 0; i < 9; i++) await press(page, "e"); ok("Waage: nach neun Handgriffen ist Schluss, auch mit der Tastatur", (await game(page)).moves === 0 && await page.locator(".weights button:disabled").count() === 6); await press(page, "e"); await t.result(); ok("Waage: danach wird abgelesen", (await t.title()) === "Frau Kowalke liest ab"); await t.dismiss();
  await t.set({ games: { scale: 1 } }); await t.gap({ day: 2, clock: 16 * 60 + 5 }); ok("Waage: dienstags wird weiterhin vorgelesen", (await t.title()) === "Vorlesestunde");
}

/* Hält die Pfeiltaste, solange Frau Kowalke geht. careless: genau umgekehrt, also nur, wenn sie herschaut */
async function tidy(page, careless = false) {
  let held = false; const hold = async on => { if (on !== held) { held = on; await page.keyboard[on ? "down" : "up"]("ArrowDown"); } };
  for (let g = await game(page); g && !g.finished; g = await game(page)) { await hold(g.gaze === (careless ? "watching" : "away")); await page.waitForTimeout(16); }
  await hold(false);
}
async function composure(page) {
  const t = tools(page); await t.dismiss(); await t.games(); let s; const rules = () => page.evaluate(() => { const r = parzelle17.evaluateGarden(); return JSON.stringify([r.v, r.n, r.count]); });
  await t.inspect(); ok("Haltung: beginnt mit der Begehung", (await t.title()) === "Haltung bewahren" && (await game(page)).left === 4); const before = await rules();
  await press(page, "1"); s = await t.state(); ok("Haltung: Überspringen führt gleich zur ersten Regel", (await t.title()).startsWith("Regel 1") && s.relationship === 40 && await rules() === before);
  const again = async a => { await t.set(a); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await press(page, "1"); await dialogShown(page); await t.games(); await t.option("Bitte sehr"); }; // um 18 Uhr beginnt die Begehung von selbst wieder
  await again({}); ok("Haltung: nach dem Neuladen nicht noch einmal", (await t.title()).startsWith("Regel 1"));
  await again({ games: {}, hedge: 150 }); await page.waitForTimeout(700); await image(page, "minigame_composure"); const high = await rules();
  await tidy(page); await image(page, "minigame_composure_done"); await t.result(); s = await t.state(); ok("Haltung: alles aufgeräumt gibt drei Punkte", (await t.title()) === "Als wäre nie etwas gewesen" && s.relationship === 43); await image(page, "minigame_composure_result");
  await t.option("Weiter mit der Begehung"); ok("Haltung: eine zu hohe Hecke bleibt ein Verstoß", (await t.title()).startsWith("Regel 1") && (await t.text()).includes("Verstoß") && await rules() === high);
  await again({ games: {}, hedge: 119, relationship: 40 });
  const r = await page.locator("canvas.game").boundingBox(), until = f => page.waitForFunction(f, null, { timeout: 15000 }); await until(() => parzelle17.game.composure.gaze === "watching"); await page.mouse.move(r.x + 200, r.y + 100); await page.mouse.down(); await until(() => parzelle17.game.composure.caught === 1);
  await page.waitForTimeout(60); await image(page, "minigame_composure_caught"); ok("Haltung: beim Umdrehen ertappt, mit Bemerkung", await page.evaluate(() => TEXTS.minigames.composure.caught.some(x => document.querySelector(".game-note").textContent.includes(x.slice(0, 20)))));
  await until(() => parzelle17.game.composure.gaze === "away"); await page.waitForTimeout(700); let g = await game(page); ok("Haltung: nach dem Ertappen erst loslassen", !g.working && g.done === 0 && g.caught === 1);
  await page.mouse.up(); await page.waitForTimeout(60); await until(() => parzelle17.game.composure.gaze === "away"); await page.mouse.down(); await page.waitForTimeout(300); g = await game(page); ok("Haltung: Halten mit der Maus räumt auf", g.done > 0 || g.item > 1); await page.mouse.up();
  await tidy(page, true); await t.result(); s = await t.state(); ok("Haltung: ertappt werden kostet nichts", s.relationship === 40 && s.phase === "playing" && (await t.text()).includes("Dafür fehlt die Spalte"));
  for (let i = 0; i < 14 && (await t.state()).phase !== "ended"; i++) await press(page, "1"); ok("Haltung: danach geht es bis zum Bescheid", (await t.state()).phase === "ended");
}

async function mobile(browser, [name, width, height]) {
  const context = await browser.newContext({ locale: "de-DE", viewport: { width, height }, hasTouch: true, isMobile: ENGINE !== "firefox", deviceScaleFactor: 2 }), page = await context.newPage(), t = tools(page);
  page.on("pageerror", e => ok(`${name}: Skriptfehler ${e.stack}`, false));
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(250); await page.locator("#start-week .primary").tap(); await dialogShown(page); await t.dismiss();
  const fits = what => page.evaluate(() => { document.getAnimations().forEach(a => a.finish()); const e = document.getElementById("dialog"); return e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight + 1; }).then(x => ok(`${name}: ${what} passt ohne Scrollen`, x));
  await t.cut({ day: 2 }); await fits("Hecke"); ok(`${name}: keine Tastenhinweise`, !(await t.text()).includes("Tastatur"));
  const r = await page.locator("canvas.game").boundingBox(), cdp = ENGINE === "chromium" && await context.newCDPSession(page);
  const touch = (type, x, y) => cdp ? cdp.send("Input.dispatchTouchEvent", { type, touchPoints: x === null ? [] : [{ x, y }] }) // sonst nachgestellt
    : page.evaluate(([type, clientX, clientY]) => document.querySelector("canvas.game").dispatchEvent(new PointerEvent({ touchStart: "pointerdown", touchMove: "pointermove", touchEnd: "pointerup" }[type], { pointerId: 9, pointerType: "touch", clientX, clientY })), [type, x ?? 0, y ?? 0]);
  const at = (type, x) => touch(type, x, r.y + r.height / 2);
  await at("touchStart", r.x + 10); for (let i = 1; i <= 10; i++) { await at("touchMove", r.x + 10 + i * 12); await page.waitForTimeout(60); } await page.waitForTimeout(PAUSE + 200); ok(`${name}: Ziehen mit dem Finger schneidet`, (await game(page)).x > 90); await image(page, `minigame_${name}_hedge`); await at("touchEnd", null);
  await t.dismiss(); await t.stampForm(); ok(`${name}: Formular passt in die Breite`, await page.evaluate(() => { const e = document.getElementById("dialog"); return e.scrollWidth <= e.clientWidth; })); await image(page, `minigame_${name}_form`);
  await t.option("Weiter"); await fits("Stempel"); await image(page, `minigame_${name}_stamp`); await page.locator("canvas.game").tap(); await t.result(); ok(`${name}: Stempeln per Tippen`, !!(await t.state()).application);
  await t.dismiss(); await t.hoe(12); await fits("Wurzel"); const c = await page.locator("canvas.game").boundingBox(), up = (type, y) => touch(type, y === null ? null : c.x + c.width / 2, y);
  await up("touchStart", c.y + c.height - 10); for (let i = 1; i <= 6; i++) { await up("touchMove", c.y + c.height - 10 - i * 6 * c.width / 390); await page.waitForTimeout(40); } await page.waitForTimeout(500); ok(`${name}: Wurzel lässt sich mit dem Finger ziehen (${JSON.stringify(await game(page))})`, (await game(page)).out > 0); await image(page, `minigame_${name}_root`); await up("touchEnd", null);
  await t.dismiss(); await t.gap(); await fits("Waage"); await page.locator(".weights button").first().tap(); await page.waitForTimeout(700); ok(`${name}: Gewicht auflegen per Tippen`, (await game(page)).moves === 8); await image(page, `minigame_${name}_scale`); await t.option("Ablesen"); await t.result(); await image(page, `minigame_${name}_scale_result`);
  await t.dismiss(); await t.inspect(); await fits("Haltung"); await page.waitForFunction(() => parzelle17.game.composure.gaze === "away"); const h = await page.locator("canvas.game").boundingBox(); await touch("touchStart", h.x + h.width / 2, h.y + h.height / 2); await page.waitForTimeout(1300);
  ok(`${name}: Halten mit dem Finger räumt auf`, await page.evaluate(() => { const g = parzelle17.game.composure; return g.done > 0 || g.item > 0; })); await image(page, `minigame_${name}_composure`); await touch("touchEnd", null);
  await page.evaluate(() => { document.querySelector(".game-note").textContent = "„" + TEXTS.minigames.composure.caught.reduce((a, b) => a.length > b.length ? a : b) + "“"; }); await fits("Haltung mit der längsten Bemerkung");
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  const runs = [...[["Hecke", hedge], ["Formular", form], ["Wurzel", root], ["Waage", scale], ["Haltung", composure]].map(([name, f]) => () => newPage(browser, name).then(f)), ...[["portrait", 390, 664], ["landscape", 667, 331], ["narrow", 320, 568]].map(g => () => mobile(browser, g))].map(f => () => f().catch(e => ok(e.stack, false)));
  try { if (ENGINE === "chromium") await Promise.all(runs.map(f => f())); else for (const f of runs) await f(); } finally { await browser.close(); } // andere Engines schaffen nicht alles gleichzeitig
  finish();
})();
