"use strict";
/* Zusatzregeln, Anträge, Aktenordner und unvollständige Spielstände. Dauer: etwa 25 Sekunden. */
const { chromium, ok, finish, newPage, reload, image, press, click, fieldCenter } = require("./helpers");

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

/* Jede Ausnahme deckt genau so viel, wie sie verspricht, und verbietet nie etwas Erlaubtes */
async function exemptions(page) {
  const result = await page.evaluate(() => {
    const R = "radish", S = "lettuce", T = "tomato", base = JSON.parse(JSON.stringify(parzelle17.state));
    Object.assign(base, { hedge: 119, money: 20 }); base.stock.radish = 4;
    // erfüllt alle Regeln zugleich
    base.fields = base.fields.map((_, i) => ({ soil: "tilled", ...(i % 8 === 7 ? { crop: T } : i < 5 ? { crop: S } : i >= 40 && i < 45 ? { crop: R } : {}) }));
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
    };
    const ids = Object.keys(BALANCE.EXTRA_RULES), grants = Object.keys(BALANCE.APPLICATIONS.EASING), count = (change, id, granted) => {
      const s = JSON.parse(JSON.stringify(base)); s.extraRules = ids.includes(id) ? [id] : []; s.application = granted ? { requested: id, granted } : null; change(s); return parzelle17.evaluateGarden(s).count; };
    return { missing: ["hedge", "squares", "quiet", ...ids].filter(id => !cases[id] || !BALANCE.APPLICATIONS.EASING[id] || !TEXTS.applications.kinds[id]),
      cases: grants.map(id => [id, [count(cases[id][0], id, null) >= 1, count(cases[id][0], id, id) === 0, count(cases[id][1], id, id) >= 1]]),
      stricter: grants.filter(g => parzelle17.evaluateGarden({ ...base, extraRules: ids, application: { requested: g, granted: g } }).count) };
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
    await click(page, ...fieldCenter(i)); await page.waitForFunction(i => { const f = parzelle17.state.fields[i]; return !f.crop || f.wet; }, i, { timeout: 9000 }); await page.waitForTimeout(300);
  }
  const z = await page.evaluate(() => parzelle17.state.counters);
  ok("Roter Donnerstag und Wasserzeiten zählen mit", z.red === 1 && z.watering === 2);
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

async function oldState(page) { // Spielstand von vor den Zusatzregeln
  await page.evaluate(() => {
    const s = JSON.parse(JSON.stringify(parzelle17.state)); delete s.extraRules; delete s.counters; delete s.texts; s.day = 3;
    addEventListener("pagehide", () => { localStorage.clear(); localStorage.setItem("parzelle17.week.v2", JSON.stringify(s)); });
  });
  await reload(page);
  const good = await page.evaluate(() => parzelle17.state.day === 3 && parzelle17.state.extraRules.length === 0);
  ok("alter Spielstand lädt", good && !await page.evaluate(() => parzelle17.dialogOpen));
}

(async () => {
  const browser = await chromium.launch();
  try {
    await Promise.all([scoreRules, exemptions, applications, countersInGame, recordFolder, guide, oldState].map(async t => t(await newPage(browser, t.name))));
  } catch (e) { ok(e.message, false); }
  await browser.close(); finish();
})();
