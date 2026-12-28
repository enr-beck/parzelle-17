"use strict";
/* Zusatzregeln, Aushänge mit Wirkung, Fundsachen, Aktenordner und unvollständige Spielstände. Dauer: etwa 25 Sekunden. */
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

async function countersInGame(page) {
  await page.evaluate(() => {
    const s = parzelle17.state; s.extraRules = ["red", "watering"]; s.day = 4; s.clock = 14 * 60;
    Object.assign(s.fields[24], { soil: "tilled", crop: "radish", growth: 2 });
    Object.assign(s.fields[25], { soil: "tilled", crop: "lettuce", growth: 0 });
    Object.assign(s.fields[26], { soil: "tilled", crop: "lettuce", growth: 0 });
  });
  await press(page, "1"); await press(page, "1"); await press(page, "2");
  for (const i of [24, 25, 26]) { await click(page, ...fieldCenter(i)); await page.waitForTimeout(1200); }
  const z = await page.evaluate(() => parzelle17.state.counters);
  ok("Roter Donnerstag und Wasserzeiten zählen mit", z.red === 1 && z.watering === 2);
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
  ok("Regen gießt alle gehackten Felder, die Hecke wächst schneller", t.includes("Regen, genehmigt") && t.includes("7 statt 4 cm") && s.hedge === 107 && s.fields.every((f, i) => !!f.wet === (i !== 5)));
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
  for (let week = 1; week <= 5; week++) {
    drawn.push(...await page.evaluate(() => parzelle17.state.extraRules));
    await press(page, "1"); if (week === 1) await press(page, "1");
    await page.evaluate(() => { const s = parzelle17.state; s.day = 7; s.clock = 18 * 60; });
    for (let i = 0; i < 14 && await page.evaluate(() => parzelle17.state.phase) !== "ended"; i++) await press(page, "1");
    if (week === 3) await reload(page); // beginnt gleich die nächste Woche
    else if (week < 5) await press(page, "1");
  }
  ok("alle zehn Regeln in fünf Wochen", new Set(drawn).size === 10);
  await page.reload(); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  const a = await page.evaluate(() => parzelle17.records);
  ok("Akte übersteht Neuladen ohne Doppeleinträge", a.started === 5 && a.weeks.length === 5);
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
  ok("Spielanleitung nennt die Werte aus balance.js", ["7 Tage", "18 Uhr", "1,25 m", "16 der 48", "13 bis 15 Uhr"].every(t => text.includes(t)) && !/\{\w+\}|undefined/.test(text));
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
  await set({ day: 2, clock: 16 * 60 + 5, energy: 7 }); const before = await page.evaluate(() => parzelle17.state.relationship);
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

async function oldState(page) { // Spielstand von vor den Zusatzregeln
  await page.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.state)); delete s.extraRules; delete s.counters; delete s.texts; delete s.noticeEffects; delete s.finds; s.day = 3;
    addEventListener("pagehide", () => { localStorage.clear(); localStorage.setItem("parzelle17.week.v2", JSON.stringify(s)); });
  });
  await reload(page);
  const good = await page.evaluate(() => parzelle17.state.day === 3 && parzelle17.state.extraRules.length === 0);
  ok("alter Spielstand lädt", good && !await page.evaluate(() => parzelle17.dialogOpen));
}

(async () => {
  const browser = await chromium.launch();
  try {
    await Promise.all([scoreRules, countersInGame, noticeEffects, recordFolder, guide, reading, finds, oldState].map(async t => t(await newPage(browser, t.name))));
  } catch (e) { ok(e.message, false); }
  await browser.close(); finish();
})();
