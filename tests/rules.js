"use strict";
/* Zusatzregeln, Aktenordner und unvollständige Spielstände. Dauer: etwa 25 Sekunden. */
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
    await Promise.all([scoreRules, countersInGame, recordFolder, guide, oldState].map(async t => t(await newPage(browser, t.name))));
  } catch (e) { ok(e.message, false); }
  await browser.close(); finish();
})();
