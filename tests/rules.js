"use strict";
/* Zusatzregeln, Anträge, Einspruch, Aushänge mit Wirkung, Fundsachen, Aktenordner und unvollständige Spielstände. Dauer: etwa 25 Sekunden. */
const { chromium, ok, finish, newPage, start, reload, image, dialogShown, press, click, fieldCenter } = require("./helpers");

async function scoreRules(page) {
  const result = await page.evaluate(() => {
    const R = "radish", S = "lettuce", T = "tomato";
    const plant = (s, list) => list.forEach(([i, crop]) => s.fields[i].crop = crop);
    const fence = [7, 15, 23, 31, 39, 47];
    // je Regel: zuerst ein erlaubter Garten, danach nur verbotene
    const cases = {
      even: [s => plant(s, [[0, T], [1, T]]), s => plant(s, [[0, T], [1, T], [2, T]]), s => { }],
      red: [s => { }, s => s.counters.red = 1],
      variety: [s => plant(s, [[0, T], [1, S], [2, R]]), s => plant(s, [[0, T], [1, S]])],
      edge: [s => fence.forEach(i => s.fields[i].harvested = true), s => { }],
      neighbors: [s => plant(s, [[7, R], [8, S], [0, T]]), s => plant(s, [[0, R], [1, S]]), s => plant(s, [[0, R], [8, S]])],
      privacy: [s => { }, s => s.hedge = 109],
      cash: [s => s.money = 20, s => s.money = 21],
      watering: [s => s.counters.watering = 1, s => s.counters.watering = 2],
      gifts: [s => { }, s => s.stats.gifts = 1],
      showBasket: [s => s.stock.lettuce = 4, s => s.stock.lettuce = 3],
      symmetry: [s => plant(s, [[0, T], [7, T], [11, R], [12, R]]), s => plant(s, [[0, T], [7, S]]), s => plant(s, [[0, T], [40, T]])],
      greeting: [s => { s.day = 7; s.counters.greeting = 7; }, s => { s.day = 7; s.counters.greeting = 6; }],
      afterHours: [s => s.counters.afterHours = 1, s => s.counters.afterHours = 2],
    };
    const violations = (id, change) => {
      const s = JSON.parse(JSON.stringify(parzelle17.state));
      s.extraRules = [id]; s.hedge = 119;
      s.fields.forEach((f, i) => { f.soil = "tilled"; if (i < 16) f.harvested = true; });
      change(s);
      return parzelle17.evaluateGarden(s).count;
    };
    return Object.keys(BALANCE.EXTRA_RULES).map(id => [id, !!cases[id] && violations(id, cases[id][0]) === 0 && cases[id].slice(1).every(f => violations(id, f) === 1)]);
  });
  result.forEach(([id, good]) => ok("Regel " + id, good));
}

/* Jede Ausnahme deckt genau so viel, wie sie verspricht, und verbietet nie etwas Erlaubtes */
async function exemptions(page) {
  const result = await page.evaluate(() => {
    const R = "radish", S = "lettuce", T = "tomato", base = JSON.parse(JSON.stringify(parzelle17.state));
    Object.assign(base, { hedge: 119, money: 20 }); base.stock.radish = 4;
    base.day = base.counters.greeting = 7;
    // erfüllt alle Regeln außer dem Symmetriegebot, mit mirror auch dieses
    base.fields = base.fields.map((_, i) => ({ soil: "tilled", ...(i % 8 === 7 ? { crop: T } : i < 5 ? { crop: S } : i >= 40 && i < 45 ? { crop: R } : {}) }));
    const mirror = s => { s.fields.forEach((f, i) => { const c = i % 8, crop = c % 7 === 0 ? T : c > 1 && c < 6 ? { 0: S, 5: R }[i / 8 | 0] : null; if (crop) f.crop = crop; else delete f.crop; }); return s; };
    const clear = (s, crop, n) => s.fields.filter(f => f.crop === crop).slice(0, n).forEach(f => delete f.crop);
    const fill = s => [24, 25, 26, 27, 28].forEach(i => s.fields[i].harvested = true); // hält die Bepflanzung über 16
    // je Ausnahme: gerade noch gedeckt, danach zu viel
    const cases = {
      hedge: [s => s.hedge = 130, s => s.hedge = 131], squares: [s => { clear(s, S, 4); }, s => { clear(s, S, 5); }], quiet: [s => s.disturbances = 2, s => s.disturbances = 3],
      even: [s => s.fields[20].crop = T, s => { clear(s, T, 5); s.fields[20].crop = R; }], red: [s => s.counters.red = 2, s => s.counters.red = 3],
      variety: [s => { fill(s); clear(s, S, 5); }, s => { fill(s); clear(s, S, 5); s.fields.forEach(f => { if (f.crop === R) f.crop = T; }); }],
      edge: [s => { fill(s); clear(s, T, 2); }, s => { fill(s); clear(s, T, 3); }], neighbors: [s => { s.fields[8].crop = s.fields[9].crop = R; }, s => { s.fields[8].crop = s.fields[9].crop = s.fields[10].crop = R; }],
      privacy: [s => s.hedge = 105, s => s.hedge = 104], cash: [s => s.money = 40, s => s.money = 41], watering: [s => s.counters.watering = 3, s => s.counters.watering = 4],
      gifts: [s => s.stats.gifts = 2, s => s.stats.gifts = 3], showBasket: [s => s.stock.radish = 2, s => s.stock.radish = 1],
      symmetry: [s => { mirror(s); delete s.fields[0].crop; s.fields[8].crop = R; }, s => { mirror(s); delete s.fields[0].crop; s.fields[8].crop = s.fields[9].crop = R; }],
      greeting: [s => s.counters.greeting = 6, s => s.counters.greeting = 5], afterHours: [s => s.counters.afterHours = 3, s => s.counters.afterHours = 4],
    };
    const ids = Object.keys(BALANCE.EXTRA_RULES), grants = Object.keys(BALANCE.APPLICATIONS.EASING), count = (change, id, granted) => {
      const s = JSON.parse(JSON.stringify(base)); s.extraRules = ids.includes(id) ? [id] : []; s.application = granted ? { requested: id, granted } : null; change(s); return parzelle17.evaluateGarden(s).count; };
    return { missing: ["hedge", "squares", "quiet", ...ids].filter(id => !cases[id] || !BALANCE.APPLICATIONS.EASING[id] || !TEXTS.applications.kinds[id]),
      cases: grants.map(id => [id, [count(cases[id][0], id, null) >= 1, count(cases[id][0], id, id) === 0, count(cases[id][1], id, id) >= 1]]),
      stricter: grants.filter(g => parzelle17.evaluateGarden({ ...mirror(JSON.parse(JSON.stringify(base))), extraRules: ids, application: { requested: g, granted: g } }).count) };
  });
  ok("zu jeder Regel gibt es einen Antrag " + result.missing, !result.missing.length);
  result.cases.forEach(([id, good]) => ok(`Ausnahme ${id} ${good}`, good.every(Boolean)));
  ok("keine Ausnahme verschärft eine Regel " + result.stricter, !result.stricter.length);
}

async function applications(page) { // Antrag stellen, die drei Entscheidungen, Neuladen und Begehung
  while (await page.evaluate(() => parzelle17.dialogOpen)) await press(page, "1");
  const state = () => page.evaluate(() => parzelle17.state), text = id => page.textContent("#dialog-" + id), set = a => page.evaluate(a => { Object.assign(parzelle17.state, a); parzelle17.render(); }, a);
  const option = async t => { await page.waitForTimeout(200); await page.locator("#dialog-options button", { hasText: t }).first().click(); await page.waitForTimeout(80); };
  const luck = n => page.evaluate(n => { window.realRandom ??= Math.random; Math.random = n === null ? realRandom : () => n; }, n);
  const hut = async () => { await set({ x: 114, y: 290 }); await press(page, "e"); };
  const isLocked = () => page.locator("#dialog-options button", { hasText: "Antrag stellen" }).isDisabled();
  await set({ extraRules: ["cash", "gifts"], money: 9, clock: 600, relationship: 30, day: 2 }); await hut(); ok("ohne Geld für die Gebühr kein Antrag", await isLocked()); await option("hinaus");
  await set({ money: 50, clock: 14 * 60 }); await hut(); ok("in der Mittagsruhe kein Antrag", await isLocked()); await option("hinaus"); await set({ clock: 600 });
  const decide = async (n, name) => { await set({ application: null, money: 50, clock: 600 }); await hut(); await option("Antrag stellen"); if (n === 0) { ok("fünf Anträge zur Wahl", await page.locator("#dialog-options button").count() === 6); await image(page, "application"); } await luck(n); await option("Meinungsfreiheit"); await luck(null); await image(page, "application_" + name); return state(); };
  let s = await decide(.99, "changed"); ok("etwas anderes genehmigt", s.application.requested === "hedge" && ["squares", "quiet", "cash", "gifts"].includes(s.application.granted) && s.money === 40); await option("Das nehme ich auch"); await option("hinaus");
  s = await decide(.5, "rejected"); ok("abgelehnt, Gebühr ist weg", s.application.requested === "hedge" && s.application.granted === null && s.money === 40); await option("Kenntnis"); await option("hinaus");
  s = await decide(0, "granted"); ok("genehmigt", s.application.granted === "hedge" && s.money === 40 && !/\{\w+\}|undefined/.test(await text("text"))); await option("Dank"); ok("nur ein Antrag je Woche", await isLocked()); await option("hinaus");
  await reload(page); s = await state(); ok("Antrag übersteht das Neuladen", s.application.granted === "hedge"); ok("Leiste zeigt den neuen Grenzwert", (await page.textContent("#rules")).includes("höchstens 1,30 m"));
  await press(page, "r"); ok("Vereinsordnung nennt die Ausnahme", (await text("text")).includes("Hecke bis 1,30\u00a0m zulässig")); await press(page, "1");
  await page.evaluate(() => { const s = parzelle17.state; s.day = 7; s.application = null; s.money = 50; }); await hut(); ok("Eilzuschlag am Tag der Begehung", (await text("options")).includes("Gebühr 15 €")); await option("hinaus");
  await page.evaluate(() => { const s = parzelle17.state; s.application = { requested: "quiet", granted: "hedge" }; s.hedge = 130; s.money = 20; s.fields.forEach((f, i) => { if (i < 16) f.harvested = true; }); }); await hut(); await option("Begehung"); await press(page, "1");
  ok("Begehung verweist auf die Ausnahme", await page.evaluate(() => { const t = document.querySelector("#dialog-text").textContent; return t.includes("Erfüllt") && TEXTS.applications.exempt.some(x => t.includes(x)); }));
  for (let i = 0; i < 9 && (await state()).phase !== "ended"; i++) await press(page, "1");
  ok("Bescheid ohne Verstoß, mit Ausnahme", (await state()).outcome === "exemplary" && (await text("text")).includes("mit Ausnahme")); await image(page, "application_verdict");
  await option("Bild"); ok("Bescheid als Bild nach einer Ausnahme", await page.locator("img.certificate").count() === 1); await page.waitForTimeout(400); await page.locator("img.certificate").screenshot({ path: "tests/screenshots/application_certificate.png" });
}

async function appeal(page) { // Einspruch in der Einzelwoche: Quellen sammeln, scheitern, durchkommen
  const cited = await page.evaluate(() => { const C = TEXTS.appeal.citations, at = k => k.split(".").reduce((o, x) => o?.[x], TEXT_POOL); return { broken: Object.entries(C).filter(([k, x]) => !at(k) || x.length !== 2 || x[0] === x[1]).map(x => x[0]), notices: Object.keys(C).filter(k => k.startsWith("notices")).length }; });
  ok(`jede Bestimmung gehört zu einem Text ${cited.broken}`, !cited.broken.length && cited.notices >= 50);
  const state = () => page.evaluate(() => parzelle17.state), text = id => page.textContent("#dialog-" + id), set = a => page.evaluate(a => { Object.assign(parzelle17.state, a); parzelle17.render(); }, a);
  const option = async t => { await page.waitForTimeout(200); await page.locator("#dialog-options button", { hasText: t }).first().click(); await page.waitForTimeout(80); };
  const button = () => page.locator("#dialog-options button", { hasText: "Einspruch einlegen" }), choices = () => page.locator("#dialog-options button span").allTextContents();
  const begin = async () => { while (await page.evaluate(() => parzelle17.dialogOpen)) await press(page, "1"); };
  const inspect = async () => { await set({ day: 7, hedge: 150, relationship: 30, x: 114, y: 290 }); await page.waitForTimeout(400); await press(page, "e"); await option("Begehung"); for (let i = 0; i < 12 && (await state()).phase !== "ended"; i++) await press(page, "1"); };
  const answer = async right => { const s = await state(), i = s.appeal.choices.findIndex(x => x[1] === right); await press(page, String(i + 1)); };

  await begin(); let s = await state(); ok("anfangs keine Quellen", !s.sources.length);
  await set({ day: 2, clock: 600, talked: false, texts: { ...s.texts, talks: { ...s.texts.talks, middle: [4, 5, 16, 20, 21] } } }); await page.evaluate(() => { parzelle17.state.x = 775; parzelle17.state.y = parzelle17.neighbor.y; }); await press(page, "e"); await dialogShown(page); await press(page, "1"); await begin();
  ok("ein Gespräch am Zaun wird zur Quelle", (await state()).sources.join() === "talks.middle.4");
  await set({ x: 114, y: 290 }); await page.waitForTimeout(400); await press(page, "e"); await option("Schlafen"); await page.waitForTimeout(800); await dialogShown(page); s = await state(); ok("ein gelesener Aushang auch", s.day === 3 && s.sources[1] === `notices.middle.${s.texts.notices.middle[1]}`); await press(page, "1");
  await set({ sources: ["talks.middle.4", "notices.middle.2", "notices.middle.17", "notices.middle.18", "notices.middle.33"] }); await inspect();
  ok("Abmahnung mit Einspruch", (await state()).outcome === "warning" && await button().isEnabled()); await option("Einspruch"); await image(page, "appeal_form");
  s = await state(); const offered = await choices(); ok("vier Bestimmungen, genau eine richtig", offered.length === 5 && s.appeal.choices.filter(x => x[1]).length === 1 && new Set(s.appeal.choices.map(x => x[0])).size === 4 && !/undefined|\{/.test(offered.join()));
  await option("Doch lieber nicht"); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(200); await page.getByRole("button", { name: "Letzter Bescheid" }).click(); await option("Einspruch"); ok("nach dem Neuladen dieselbe Auswahl", (await choices()).join() === offered.join());
  await answer(false); ok("falsch zitiert: höflich zurückgewiesen, mit Auflösung", (await text("text")).includes("Zurückgewiesen") && (await text("text")).includes("Richtig wäre gewesen")); await image(page, "appeal_dismissed"); await option("Zurück");
  s = await page.evaluate(() => ({ outcome: parzelle17.state.outcome, filed: parzelle17.records.weeks[0].outcome })); ok("Abmahnung bleibt, kein zweiter Versuch", s.outcome === "warning" && s.filed === "warning" && await button().isDisabled());

  await option("Neue Woche"); await begin(); await set({ sources: [] }); await inspect(); ok("ohne Quellen kein Einspruch", (await state()).outcome === "warning" && !await button().count());
  await option("Neue Woche"); await begin(); await set({ sources: ["notices.middle.2", "notices.middle.17", "notices.middle.18"] }); await inspect(); await option("Einspruch"); await answer(true); ok("richtig zitiert: stattgegeben", (await text("text")).includes("Stattgegeben")); await image(page, "appeal_upheld"); await option("Zum neuen Bescheid");
  const upheld = async () => (await text("title")) === "Duldungsbescheid nach Einspruch" && (await text("text")).includes("geduldet") && !await button().count(); ok("aus der Abmahnung wird eine Duldung", await upheld()); await image(page, "appeal_verdict");
  await option("Bild"); ok("Bescheid als Bild nach dem Einspruch", await page.locator("img.certificate").count() === 1); await page.waitForTimeout(400); await page.locator("img.certificate").screenshot({ path: "tests/screenshots/appeal_certificate.png" });
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(200); await page.getByRole("button", { name: "Letzter Bescheid" }).click(); await page.waitForTimeout(200);
  ok("auch nach dem Neuladen und im Aktenordner", await upheld() && await page.evaluate(() => parzelle17.records.weeks.map(x => x.outcome).join()) === "warning,warning,tolerated");
}

async function countersInGame(page) {
  await page.evaluate(() => {
    const s = parzelle17.state; s.extraRules = ["red", "watering"]; s.day = 4; s.clock = 14 * 60;
    Object.assign(s.fields[24], { soil: "tilled", crop: "radish", growth: 2 });
    Object.assign(s.fields[25], { soil: "tilled", crop: "lettuce", growth: 0 });
    Object.assign(s.fields[26], { soil: "tilled", crop: "lettuce", growth: 0 });
  });
  await press(page, "1"); await press(page, "1"); await press(page, "2");
  for (const i of [24, 25, 26]) { // auf die Wirkung warten statt auf die Uhr: Unter Last läuft die Figur langsamer
    const done = () => page.waitForFunction(i => { const f = parzelle17.state.fields[i]; return !f.crop || f.wet; }, i, { timeout: 3000 }).then(() => true, () => false);
    for (let n = 0; n < 5; n++) { await click(page, ...fieldCenter(i)); if (await done()) break; } // ein Klick gleich nach der letzten Aktion kann verfallen
  }
  const z = await page.evaluate(() => parzelle17.state.counters);
  ok("Roter Donnerstag und Wasserzeiten zählen mit", z.red === 1 && z.watering === 2);
}

/* Grußpflicht und Feierabendgebot im laufenden Spiel, Umgraben beim Symmetriegebot, Stand ohne die neuen Zähler */
async function newCountersInGame(page) {
  await press(page, "1"); await press(page, "1");
  const state = () => page.evaluate(() => parzelle17.state), set = a => page.evaluate(a => { Object.assign(parzelle17.state, a); parzelle17.render(); }, a), rules = () => page.textContent("#rules");
  await set({ extraRules: ["symmetry", "greeting", "afterHours"], day: 1, clock: 600, x: 114, y: 290 });
  ok("Grußpflicht ist offen, bis heute gegrüßt wurde", (await rules()).includes("Gespräch am Zaun: 0 (mindestens 1)"));
  await press(page, "e"); await dialogShown(page); ok("Die Laube erinnert vor dem Schlafen an den Gruß", (await page.textContent("#dialog-options")).includes("noch kein Gespräch")); await page.locator("#dialog-options button").last().click();
  const talk = async () => { await page.waitForTimeout(400); await page.evaluate(() => { const s = parzelle17.state; s.x = 775; s.y = parzelle17.neighbor.y; }); await press(page, "e"); await dialogShown(page); };
  await talk(); await page.locator("#dialog-options button").last().click(); ok("„Später“ gilt nicht als Gruß", (await state()).counters.greeting === 0);
  await talk(); await press(page, "1"); await press(page, "1"); await talk(); await press(page, "1"); ok("Ein Gespräch am Tag zählt genau einmal", (await state()).counters.greeting === 1 && !await page.evaluate(() => parzelle17.dialogOpen));
  const hoe = async clock => { await page.waitForTimeout(400); await page.evaluate(c => { const s = parzelle17.state; s.clock = c; s.fields[30].soil = "wild"; delete s.fields[30].crop; s.x = 640; s.y = 380; }, clock); await press(page, "1"); await press(page, "e"); await page.waitForTimeout(300); return (await state()).counters.afterHours; };
  ok("Vor 18 Uhr zählt kein Handgriff", await hoe(17 * 60 + 30) === 0); ok("Nach 18 Uhr wird einer hingenommen, der zweite nicht", await hoe(18 * 60 + 5) === 1 && (await rules()).includes("nach 18 Uhr: 1 mal") && await hoe(18 * 60 + 5) === 2);
  await image(page, "amendments_new");
  await page.waitForTimeout(400); await page.evaluate(() => { const s = parzelle17.state; Object.assign(s.fields[30], { soil: "tilled", crop: "tomato", growth: 5 }); s.clock = 18 * 60 + 5; s.x = 640; s.y = 380; }); await press(page, "e");
  let s = await state(); ok("Ernten ist nach Feierabend erlaubt", s.stock.tomato === 1 && s.counters.afterHours === 2);
  await page.waitForTimeout(400); await page.evaluate(() => Object.assign(parzelle17.state.fields[30], { crop: "tomato", growth: 0 })); await press(page, "e"); await dialogShown(page); await press(page, "2"); s = await state(); ok("Beim Symmetriegebot lässt sich eine falsche Sorte umgraben", !s.fields[30].crop && s.counters.afterHours === 2);
  await set({ counters: { red: 1, watering: 0 }, extraRules: [] }); // wird beim Neuladen so gespeichert
  await reload(page); s = await state(); ok("Stand ohne die neuen Zähler lädt", s.counters.red === 1 && s.counters.greeting === 0 && s.counters.afterHours === 0);
}

async function noticeEffects(page) {
  await press(page, "1"); await press(page, "1");
  const state = () => page.evaluate(() => parzelle17.state), text = () => page.textContent("#dialog-text");
  const hut = async () => { await page.waitForTimeout(400); /* nach jeder Handlung sperrt das Spiel E kurz */ await page.evaluate(() => { const s = parzelle17.state; s.x = 114; s.y = 290; }); await press(page, "e"); await dialogShown(page); };
  /* Schlafen gehen und an Tag 4 mit diesem Aushang aufwachen; liefert dessen Text */
  const wake = async id => {
    await page.evaluate(id => { const s = parzelle17.state; Object.assign(s, { day: 3, clock: 600, hedge: 100, disturbances: 0, energy: 20, noticeEffects: { 4: [id, 0] } }); s.fields.forEach(f => { f.soil = "tilled"; f.wet = false; }); s.fields[5].soil = "wild"; Object.keys(s.stock).forEach(k => s.stock[k] = 0); }, id);
    await hut(); await page.locator("#dialog-options button", { hasText: "Schlafen" }).click(); await page.waitForTimeout(800); await dialogShown(page); const t = await text(); await image(page, "notice_" + id); await press(page, "1"); return t;
  };
  const hoe = async time => { await page.evaluate(m => { const s = parzelle17.state; s.clock = m; s.fields[30].soil = "wild"; s.x = 640; s.y = 380; }, time); await press(page, "1"); await press(page, "e"); await page.waitForTimeout(300); return (await state()).disturbances; };

  let t = await wake("rain"), s = await state();
  ok("Regen gießt alle gehackten Felder, die Hecke wächst schneller", t.includes("Regen, genehmigt") && t.includes("9 statt 6 cm") && s.hedge === 109 && s.fields.every((f, i) => !!f.wet === (i !== 5)));
  await press(page, "r"); ok("Der geltende Aushang steht unter „Ordnung“", (await text()).includes("Gilt heute: Alle gehackten Beete")); await press(page, "1");
  await page.reload(); await start(page); s = await state(); ok("und übersteht das Neuladen", s.day === 4 && s.noticeEffects[4][0] === "rain");

  t = await wake("openDay"); await page.evaluate(() => Object.assign(parzelle17.state, { money: 0, stock: { radish: 1, lettuce: 1, tomato: 1 } }));
  await hut(); await press(page, "1"); await press(page, "1"); ok("Offene Pforte: bessere Preise", t.includes("25 %") && (await state()).money === 4 + 8 + 14); await page.locator("#dialog-options button").last().click();

  t = await wake("choir"); ok("Chorprobe: Lärm zählt vor 14 Uhr, danach nicht", t.includes("Von 14 bis 15 Uhr") && await hoe(13.5 * 60) === 1 && await hoe(14.1 * 60) === 1);
  t = await wake("compost"); await page.evaluate(() => { const s = parzelle17.state; s.portions = 0; s.x = 110; s.y = 430; }); await press(page, "e"); ok("Sonderzuteilung: mehr Kompost", t.includes("3 Portionen mehr") && (await state()).portions === 6);
  t = await wake("heat"); s = await state(); ok("Hitze: Hecke pausiert, Mittagsruhe ab 12 Uhr", t.includes("schon um 12 Uhr") && s.hedge === 100 && await hoe(12.1 * 60) === 1);
  await page.evaluate(() => { const s = parzelle17.state; s.day = 5; s.disturbances = 0; }); ok("Am nächsten Tag gilt wieder das Übliche", await hoe(12.1 * 60) === 0);

  const drawn = await page.evaluate(() => { // viele Wochen ziehen, ohne sie zu spielen
    BALANCE.NOTICE_EFFECTS_PER_WEEK = [1, 2]; const weeks = [], buttons = () => [...document.querySelectorAll("#dialog-options button")];
    const again = () => { document.querySelector("#start-week .secondary").click(); buttons()[1].click(); weeks.push(parzelle17.state.noticeEffects); buttons()[0].click(); while (parzelle17.dialogOpen) buttons()[0].click(); document.getElementById("bylaws").click(); buttons()[3].click(); };
    document.getElementById("bylaws").click(); buttons()[3].click(); for (let i = 0; i < 40; i++) again(); return weeks;
  });
  const days = await page.evaluate(() => Object.fromEntries(Object.entries(BALANCE.NOTICE_EFFECTS).map(([id, w]) => [id, w.days])));
  const all = drawn.flatMap(w => Object.entries(w).map(([day, [id]]) => [+day, id]));
  ok("ein bis zwei geltende Aushänge je Woche, jede Wirkung kommt vor, nur an erlaubten Tagen", drawn.length === 40 && drawn.every(w => [1, 2].includes(Object.keys(w).length)) && new Set(all.map(x => x[1])).size === 5 && all.every(([d, id]) => d >= days[id][0] && d <= days[id][1]));
}

async function recordFolder(page) {
  const drawn = [];
  for (let week = 1; week <= 7; week++) {
    drawn.push(...await page.evaluate(() => parzelle17.state.extraRules));
    await press(page, "1"); if (week === 1) await press(page, "1");
    await page.evaluate(() => { const s = parzelle17.state; s.day = 7; s.clock = 18 * 60; });
    for (let i = 0; i < 14 && await page.evaluate(() => parzelle17.state.phase) !== "ended"; i++) await press(page, "1");
    if (week === 3) await reload(page); // beginnt gleich die nächste Woche
    else if (week < 7) await press(page, "1");
  }
  ok("alle dreizehn Regeln in sieben Wochen", new Set(drawn).size === 13);
  await page.reload(); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  const a = await page.evaluate(() => parzelle17.records);
  ok("Akte übersteht Neuladen ohne Doppeleinträge", a.started === 7 && a.weeks.length === 7);
  await page.waitForTimeout(200); await page.getByRole("button", { name: "Letzter Bescheid" }).click(); await press(page, "2"); await image(page, "records");
  ok("Aktenordner vom Bescheid aus", (await page.textContent("#dialog-title")).startsWith("Aktenordner"));
  await press(page, "1");
  ok("zurück zum Bescheid", (await page.textContent("#dialog-options")).includes("Neue Woche"));
}

async function guide(page) { // Spielanleitung aus dem laufenden Spiel, nur mit Tasten
  await page.setViewportSize({ width: 1280, height: 560 });
  while (await page.evaluate(() => parzelle17.dialogOpen)) await press(page, "1");
  const clock = () => page.evaluate(() => parzelle17.state.clock);
  await press(page, "r"); const before = await clock(), number = await page.locator("#dialog-options button").allTextContents().then(l => l.findIndex(t => t.includes("Spielanleitung")) + 1);
  await press(page, String(number)); const text = (await page.textContent("#dialog-text")).replace(/\u00a0/g, " ");
  ok("Spielanleitung nennt die Werte aus balance.ts", ["7 Tage", "18 Uhr", "1,25 m", "16 der 48", "13 bis 15 Uhr"].every(t => text.includes(t)) && !/\{\w+\}|undefined/.test(text));
  await press(page, "ArrowDown"); ok("Pfeiltasten blättern in der Spielanleitung", await page.evaluate(() => document.getElementById("dialog").scrollTop > 0));
  await press(page, "1"); ok("zurück zur Vereinsordnung", (await page.textContent("#dialog-title")).startsWith("Vereinsordnung"));
  ok("Die Uhr steht dabei still", await clock() === before); await press(page, "1"); ok("und weiter im Garten", !await page.evaluate(() => parzelle17.dialogOpen));
}

/* Vorlesen in der Einzelwoche: nur als Freund, nur dienstags zwischen 16 und 18 Uhr, einmal. Das Lesezeichen überdauert die Woche im Ordner */
async function reading(page) {
  await press(page, "1"); await press(page, "1");
  const set = a => page.evaluate(a => { Object.assign(parzelle17.state, { x: 776, y: 520 }, a); parzelle17.render(); }, a), title = () => page.textContent("#dialog-title"), opened = () => page.evaluate(() => parzelle17.dialogOpen);
  const refused = async a => { await set(a); await press(page, "e"); const open = await opened(); if (open) await press(page, "1"); return !open; };
  await set({ day: 2, clock: 16 * 60 + 5, pumpkin: "leverage", hedge: 115 }); ok("Mit Druckmittel wird nicht vorgelesen", await refused({}));
  ok("Vor 16 Uhr, nach 18 Uhr und an anderen Tagen auch nicht", await refused({ pumpkin: "friend", clock: 15 * 60 + 30 }) && await refused({ clock: 18 * 60 + 5 }) && await refused({ day: 3, clock: 16 * 60 + 5 }));
  await set({ day: 2, clock: 16 * 60 + 5, energy: 7 }); await page.waitForTimeout(500); /* sonst verfällt die Taste E in der kurzen Sperre nach dem letzten Versuch */ const before = await page.evaluate(() => parzelle17.state.relationship);
  await press(page, "e"); ok("Dienstags ab 16 Uhr beginnt die Vorlesestunde", await title() === "Vorlesestunde" && await page.locator("#dialog-options button").count() === 4); await image(page, "reading_choice");
  await press(page, "1"); ok("Der Kriminalroman beginnt mit Kapitel 1", (await title()).endsWith("Kapitel 1")); await image(page, "reading_chapter"); await press(page, "1");
  const s = await page.evaluate(() => parzelle17.state); ok("Vorlesen kostet eine Stunde, bringt 2 Energie und keine Beziehungspunkte", s.clock >= 17 * 60 + 5 && s.clock < 17 * 60 + 30 && s.energy === 9 && s.relationship === before);
  ok("Einmal am Dienstag genügt", await refused({}));
  ok("Das Lesezeichen steht im gespeicherten Ordner", await page.evaluate(() => JSON.parse(localStorage.getItem("parzelle17.records.v2")).books.novel === 1));
  ok("Im Buch steht kein Platzhalter und kein leeres Kapitel", await page.evaluate(() => Object.values(TEXTS.reading.books).every(b => b.name && b.chapters.length > 1 && b.chapters.every(t => t.length > 100 && !/[{}]|undefined/.test(t)))));
}

async function finds(page) { // Fundsachen: Auftauchen, die drei Entscheidungen, Neuladen, Register
  while (await page.evaluate(() => parzelle17.dialogOpen)) await press(page, "1");
  const state = () => page.evaluate(() => parzelle17.state), text = id => page.textContent("#dialog-" + id), choose = async n => { await press(page, String(n)); return state(); };
  /* Hackt ein Feld fertig. id kommt als Nächstes, weil alle anderen im Register schon öfter vorkamen */
  const hoe = async (id, s = {}) => {
    await page.evaluate(([id, s]) => { const g = parzelle17.state, f = parzelle17.records.finds; Object.keys(BALANCE.FINDS.KINDS).forEach(k => { if (f[k] || s.others) f[k] = { choice: "keep", ...f[k], times: 5 }; }); delete s.others; if (f[id]) f[id].times = 0;
      g.fields[0] = { soil: "wild" }; Object.assign(g, { x: 280, y: 196, tool: "hoe", clock: 600, energy: 10, relationship: 40, finds: { hoed: 0, at: [1] } }, s); parzelle17.render(); }, [id, s]);
    for (let i = 0; i < 5 && await page.evaluate(() => parzelle17.state.fields[0].soil === "wild"); i++) await press(page, "e"); }; // unter Last kann ein Tastendruck gleich nach dem vorigen verfallen
  const kinds = await page.evaluate(() => Object.entries(BALANCE.FINDS.KINDS)), choices = ["keep", "return", "report"];
  await hoe("", { finds: { hoed: 0, at: [2] } }); ok("erstes Feld: noch kein Fund", !await page.evaluate(() => parzelle17.dialogOpen) && (await state()).finds.hoed === 1);
  await hoe("", { clock: 14 * 60 }); let s = await state(); ok("in der Mittagsruhe bleibt der Fund liegen", s.finds.hoed === 1 && !s.finds.open && s.finds.at.length === 1);
  await hoe("", { clock: 600, finds: s.finds }); s = await state(); ok("danach taucht er beim nächsten Feld auf", !!s.finds.open && !s.finds.at.length); await image(page, "find");
  const id = s.finds.open; await reload(page); s = await state(); ok("offener Fund übersteht das Neuladen", s.finds.open === id && (await text("title")).startsWith("Fundsache") && await page.locator(".find canvas").count() === 1);
  s = await choose(1); ok("Entscheidung steht im Register", !s.finds.open && await page.evaluate(id => parzelle17.records.finds[id].choice === "keep" && parzelle17.records.finds[id].times === 1, id)); await press(page, "1");
  await hoe("", { finds: { hoed: 0, at: [1] } }); ok("ein neuer Fund kommt vor einem bekannten", (await state()).finds.open !== id); await choose(1); await press(page, "1");
  for (const [i, [kind, fitting]] of kinds.entries()) {
    const choice = i % 2 ? fitting : choices[i / 2 % 3]; await hoe(kind, { others: true }); const shown = (await state()).finds.open === kind; await image(page, "find_" + kind);
    s = await choose(choices.indexOf(choice) + 1); const points = choice === fitting ? 4 : choice === "keep" ? -3 : 0;
    ok(`Fund ${kind}, ${choice}`, shown && s.relationship === 40 + points && s.energy === (choice === "keep" ? 11 : 9) && Math.abs(s.clock - (choice === "report" ? 640 : 610)) < 5 && !/undefined|\{\w+\}/.test(await text("text")));
    if (i < 3) await image(page, "find_answer_" + choice); await press(page, "1");
  }
  await press(page, "f"); ok("Register vollständig", (await text("text")).includes("Fundsachen: 12 von 12")); await image(page, "find_register");
}

/* Gang der Uhr: wirkt sofort, bleibt nach dem Neuladen und fällt bei unbekanntem Wert auf „üblich“ zurück */
async function clockPace(page) {
  await press(page, "1"); await press(page, "1");
  const speed = () => page.evaluate(() => new Promise(done => { // Spielminuten je echter Sekunde, ohne Aussetzer: das Spiel rechnet höchstens 50 ms je Bild
    const s = parzelle17.state; s.clock = 9 * 60; let last, real = 0; const first = s.clock;
    requestAnimationFrame(function f(ms) { if (last !== undefined) real += Math.min(.05, (ms - last) / 1000); last = ms; real < 1.5 ? requestAnimationFrame(f) : done((s.clock - first) / real); }); }));
  const near = (x, y) => Math.abs(x / y - 1) < .1, choose = async text => { await page.waitForTimeout(200); await page.locator("#dialog-options button", { hasText: text }).click(); };
  ok("Ohne Wahl geht die Uhr üblich", near(await speed(), 6));
  for (const [name, expected] of [["Gemächlich", 3], ["Verschärft", 12]]) {
    await press(page, "r"); await choose("Uhr:"); if (expected === 3) await image(page, "pace"); await choose(name);
    ok(`${name}: zurück zur Vereinsordnung, Knopf nennt den Gang`, (await page.textContent("#dialog-options")).includes(`Uhr: ${name.toLowerCase()}`)); await press(page, "1");
    const v = await speed(); ok(`${name}: ${v.toFixed(1)} Spielminuten je Sekunde`, near(v, expected));
  }
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(200);
  await page.getByRole("button", { name: "Uhr: verschärft" }).click(); await choose("Üblich");
  ok("Wahl übersteht das Neuladen und lässt sich am Startbildschirm ändern", await page.evaluate(() => parzelle17.startScreen && !document.getElementById("start").inert) && await page.getByRole("button", { name: "Uhr: üblich" }).isVisible());
  await page.evaluate(() => localStorage.setItem("parzelle17.pace", "toString")); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  ok("Unbekannter Gang gilt als üblich", await page.getByRole("button", { name: "Uhr: üblich" }).isVisible());
}

/* Zahl der Nachträge: vor Beginn wählbar, Umwählen würfelt nicht neu, gezählt wird erst mit der Annahme. Dazu die Hecke der Einzelwoche */
async function amendmentCount(page) {
  const option = async t => { await page.waitForTimeout(200); await page.locator("#dialog-options button", { hasText: t }).first().click(); await page.waitForTimeout(80); };
  const rules = () => page.evaluate(() => parzelle17.state.extraRules), listed = () => page.locator("#dialog-text .amendment li").count(), seen = () => page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("parzelle17.records.v2") || '{"seen":{}}').seen).reduce((a, n) => a + n, 0));
  const usual = await rules(); ok("Ohne Wahl gelten zwei Nachträge", usual.length === 2 && await listed() === 2 && (await page.textContent("#dialog-options")).includes("Nachträge: üblich"));
  await option("Nachträge:"); await image(page, "amendment_count"); await option("Satzung von 1962"); const four = await rules(); await image(page, "amendment_four");
  ok("Satzung von 1962: vier verschiedene, die ersten beiden bleiben", new Set(four).size === 4 && await listed() === 4 && four.slice(0, 2).join() === usual.join());
  await option("Nachträge:"); await option("Schonfrist"); ok("Schonfrist: kein Nachtrag", !(await rules()).length && !await listed());
  await option("Nachträge:"); await option("Zurück"); ok("Zurück ändert nichts", !(await rules()).length);
  await option("Nachträge:"); await option("Satzung von 1962"); ok("Umwählen würfelt nicht neu", (await rules()).join() === four.join()); ok("vor der Annahme zählt nichts als erlassen", await seen() === 0);
  await option("Ich nehme"); while (await page.evaluate(() => parzelle17.dialogOpen)) await press(page, "1");
  ok("angenommen: vier erlassene Nachträge im Aktenordner", await seen() === 4);
  const again = async button => { await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(200); await page.locator("#start-week button", { hasText: button }).click(); };
  await again("Weitergärtnern"); ok("vier Nachträge überstehen das Neuladen", (await rules()).join() === four.join());
  await again("Woche neu beginnen"); await option("Ja, neu beginnen"); await dialogShown(page); ok("die nächste Woche schlägt dieselbe Zahl vor", (await rules()).length === 4);
  await page.evaluate(() => localStorage.setItem("parzelle17.amendments", "toString"));
  await again("Woche neu beginnen"); await option("Ja, neu beginnen"); await dialogShown(page); ok("Unbekannte Zahl gilt als üblich", (await rules()).length === 2);
  // Jede Mischung aus Regen und Hitze: drei Schnitte treffen immer das Fenster des Mindestsichtschutzes
  const h = await page.evaluate(() => { const B = BALANCE, nights = B.DAYS - 1, start = B.HEDGE_START, g = B.HEDGE_GROWTH, rain = B.NOTICE_EFFECTS.rain.hedgeExtra, end = (r, heat) => start + (nights - heat) * g + r * rain, all = [end(0, 0), end(1, 0), end(0, 1), end(1, 1)];
    return { usual: end(0, 0) - 2 * B.HEDGE_CUT > B.RULE_HEDGE_MAX, three: all.every(x => x - 3 * B.HEDGE_CUT <= B.RULE_HEDGE_MAX && x - 3 * B.HEDGE_CUT >= B.EXTRA_RULES.privacy.min), season: B.SEASON.HEDGE_GROWTH === 4 }; });
  ok("Hecke der Einzelwoche: zwei Schnitte reichen nicht, drei immer, die Saison bleibt bei 4 cm", h.usual && h.three && h.season);
}

async function dust(page) { // im neuen Garten zuerst nur senkrecht laufen: Der Staub gehört trotzdem an die Füße
  while (await page.evaluate(() => parzelle17.dialogOpen)) await press(page, "1");
  await page.evaluate(() => {
    const ellipse = CanvasRenderingContext2D.prototype.ellipse; window.clouds = [];
    CanvasRenderingContext2D.prototype.ellipse = function (x, y, ...rest) { if (this.fillStyle === "#e3d3a4") clouds.push(Math.abs(x - parzelle17.state.x) < 30); return ellipse.call(this, x, y, ...rest); };
  });
  await page.keyboard.down("ArrowDown"); await page.waitForTimeout(600); await page.keyboard.up("ArrowDown");
  ok("Staub an den Füßen vor dem ersten Schritt zur Seite", await page.evaluate(() => parzelle17.state.facing === undefined && clouds.length > 0 && clouds.every(Boolean)));
}

async function oldState(page) { // Spielstand von vor den Zusatzregeln
  await page.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.state)); delete s.extraRules; delete s.counters; delete s.texts; delete s.noticeEffects; delete s.sources; delete s.finds; s.day = 3;
    addEventListener("pagehide", () => { localStorage.clear(); localStorage.setItem("parzelle17.week.v2", JSON.stringify(s)); });
  });
  await reload(page);
  const good = await page.evaluate(() => parzelle17.state.day === 3 && parzelle17.state.extraRules.length === 0 && parzelle17.state.sources.join() === "notices.middle.0,notices.middle.1");
  ok("alter Spielstand lädt", good && !await page.evaluate(() => parzelle17.dialogOpen));
}

(async () => {
  const browser = await chromium.launch();
  try {
    // Gruppen, sonst reißen bei so vielen Seiten zugleich die Zeitlimits
    for (const group of [[scoreRules, countersInGame, newCountersInGame, noticeEffects, guide, dust, oldState], [exemptions, applications, recordFolder, reading], [appeal, clockPace, finds, amendmentCount]]) await Promise.all(group.map(async t => t(await newPage(browser, t.name))));
  } catch (e) { ok(e.stack, false); }
  await browser.close(); finish();
})();
