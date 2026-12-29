"use strict";
/* Mini-Games: Hecke nach Augenmaß und Formular. Auslöser, Überspringen, Bonus, Bedienung mit Tastatur, Maus und Finger. */
const { chromium, ENGINE, PAGE_URL, ok, finish, newPage, image, dialogShown, press } = require("./helpers");

const tools = page => {
  const t = {
    state: () => page.evaluate(() => parzelle17.state), set: a => page.evaluate(a => { Object.assign(parzelle17.state, a); parzelle17.render(); }, a),
    title: () => page.textContent("#dialog-title"), text: () => page.textContent("#dialog-text"), open: () => page.evaluate(() => parzelle17.dialogOpen),
    option: async name => { await page.waitForTimeout(220); await page.locator("#dialog-options button", { hasText: name }).first().click(); await page.waitForTimeout(80); },
    dismiss: async () => { while (await t.open()) { await page.waitForTimeout(220); await page.locator("#dialog-options button:enabled").first().click(); } },
    games: () => page.evaluate(() => { BALANCE.MINIGAMES.HEDGE.PER_WEEK = 2; BALANCE.MINIGAMES.FORM.QUESTIONS = 4; }),
    cut: async (a = {}) => { await t.set({ x: 500, y: 136, tool: "shears", clock: 600, energy: 20, hedge: 125, ...a }); await page.waitForTimeout(300); await press(page, "e"); },
    luck: n => page.evaluate(n => { window.realRandom ??= Math.random; Math.random = n === null ? realRandom : () => n; }, n),
    stampForm: async () => { await t.set({ application: null, money: 50, clock: 600, relationship: 30, x: 114, y: 290 }); await press(page, "e"); await t.option("Antrag stellen"); await t.option("Meinungsfreiheit"); },
    result: () => page.waitForFunction(() => parzelle17.dialogOpen && !parzelle17.game, null, { timeout: 30000 }),
  };
  return t;
};
const game = page => page.evaluate(() => { const g = parzelle17.game; return g && { ...g.shears, finished: g.finished, deviation: g.deviation }; });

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

async function mobile(browser, [name, width, height]) {
  const context = await browser.newContext({ locale: "de-DE", viewport: { width, height }, hasTouch: true, isMobile: ENGINE !== "firefox", deviceScaleFactor: 2 }), page = await context.newPage(), t = tools(page);
  page.on("pageerror", e => ok(`${name}: Skriptfehler ${e.stack}`, false));
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(250); await page.locator("#start-week .primary").tap(); await dialogShown(page); await t.dismiss();
  const fits = what => page.evaluate(() => { document.getAnimations().forEach(a => a.finish()); const e = document.getElementById("dialog"); return e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight + 1; }).then(x => ok(`${name}: ${what} passt ohne Scrollen`, x));
  await t.cut({ day: 2 }); await fits("Hecke"); ok(`${name}: keine Tastenhinweise`, !(await t.text()).includes("Tastatur"));
  const r = await page.locator("canvas.game").boundingBox(), cdp = ENGINE === "chromium" && await context.newCDPSession(page);
  const at = (type, x) => cdp ? cdp.send("Input.dispatchTouchEvent", { type, touchPoints: x === null ? [] : [{ x, y: r.y + r.height / 2 }] }) // sonst nachgestellt
    : page.evaluate(([type, clientX, clientY]) => document.querySelector("canvas.game").dispatchEvent(new PointerEvent({ touchStart: "pointerdown", touchMove: "pointermove", touchEnd: "pointerup" }[type], { pointerId: 9, pointerType: "touch", clientX, clientY })), [type, x ?? 0, r.y + r.height / 2]);
  await at("touchStart", r.x + 10); for (let i = 1; i <= 10; i++) { await at("touchMove", r.x + 10 + i * 12); await page.waitForTimeout(60); } await page.waitForTimeout(500); ok(`${name}: Ziehen mit dem Finger schneidet`, (await game(page)).x > 90); await image(page, `minigame_${name}_hedge`); await at("touchEnd", null);
  await t.dismiss(); await t.stampForm(); ok(`${name}: Formular passt in die Breite`, await page.evaluate(() => { const e = document.getElementById("dialog"); return e.scrollWidth <= e.clientWidth; })); await image(page, `minigame_${name}_form`);
  await t.option("Weiter"); await fits("Stempel"); await image(page, `minigame_${name}_stamp`); await page.locator("canvas.game").tap(); await t.result(); ok(`${name}: Stempeln per Tippen`, !!(await t.state()).application);
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all([newPage(browser, "Hecke").then(hedge), newPage(browser, "Formular").then(form), mobile(browser, ["portrait", 390, 664]), mobile(browser, ["landscape", 667, 331])].map(p => p.catch(e => ok(e.stack, false)))); } finally { await browser.close(); }
  finish();
})();
