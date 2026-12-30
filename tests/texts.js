"use strict";
/* Vier Wochen am Stück: Gespräche, Aushänge, Kommentare der Begehung und Bescheide dürfen sich nicht wiederholen. Dauer: etwa 70 Sekunden. */
const { chromium, ok, finish, newPage, dialogShown, press } = require("./helpers");

async function fourWeeks(page, withOldState) {
  const talks = [], notices = [], inspection = [], amendments = [], verdicts = [], open = () => page.evaluate(() => parzelle17.dialogOpen);
  if (withOldState) { // Stand und Ordner aus der Zeit, als es nur eine Textwoche gab
    await page.evaluate(() => {
      const s = JSON.parse(JSON.stringify(parzelle17.state)); delete s.texts; s.day = 2;
      addEventListener("pagehide", () => {
        localStorage.clear(); localStorage.setItem("parzelle17.week.v2", JSON.stringify(s));
        localStorage.setItem("parzelle17.records.v2", JSON.stringify({ started: 1, seen: {}, weeks: [] }));
      });
    });
    await page.reload(); await page.getByRole("button", { name: "Woche neu beginnen" }).click(); await press(page, "2"); // Ja
  }
  await page.evaluate(() => { BALANCE.MINIGAMES.COMPOSURE.PER_WEEK = 0; }); // gesammelt werden nur die Kommentare zu den Regeln
  for (let week = 1; week <= 4; week++) {
    await dialogShown(page); await press(page, "1"); if (await open()) await press(page, "1");
    for (let day = 1; day <= 7; day++) {
      await page.evaluate(() => { const s = parzelle17.state; s.x = 775; s.y = parzelle17.neighbor.y; });
      await press(page, "e"); await dialogShown(page); talks.push(await page.textContent("#dialog-text"));
      await press(page, String(1 + (day + week) % 3)); await press(page, "1");
      await page.evaluate(() => { const s = parzelle17.state; s.x = 114; s.y = 290; });
      await press(page, "e"); await dialogShown(page); await press(page, "3"); // schlafen oder Begehung
      if (day < 7) { await page.waitForTimeout(800); await dialogShown(page); notices.push(await page.textContent("#dialog-text p")); await press(page, "1"); }
    }
    for (let i = 0; i < 14 && await page.evaluate(() => parzelle17.state.phase) !== "ended"; i++) {
      ((await page.textContent("#dialog-title")).startsWith("Nachtrag") ? amendments : inspection).push(await page.textContent("#dialog-text .speech"));
      await press(page, "1");
    }
    verdicts.push([await page.evaluate(() => parzelle17.state.outcome), await page.textContent("#dialog-text > p")]);
    if (week < 4) await press(page, "1");
  }
  return { talks, notices, inspection, amendments, verdicts };
}

/* Geschenke, Kürbisgespräch und Bescheid: jede Fassung einmal, bevor sich etwas wiederholt */
async function versions(page) {
  await dialogShown(page); await press(page, "1"); if (await page.evaluate(() => parzelle17.dialogOpen)) await press(page, "1");
  const said = (prepare, keys) => (async () => {
    await page.evaluate(prepare); await page.evaluate(() => { const s = parzelle17.state; s.clock = 600; s.x = 775; s.y = parzelle17.neighbor.y; }); await press(page, "e"); await dialogShown(page);
    for (const k of keys) { await page.waitForTimeout(150); await (typeof k === "string" ? page.locator("#dialog-options button", { hasText: k }) : k(page)).click(); }
    await page.waitForTimeout(150); const t = await page.textContent("#dialog-text .speech"); await press(page, "1"); await page.waitForTimeout(100); return t;
  })();
  const gifts = [], friends = [];
  for (let i = 0; i < 4; i++) gifts.push(await said(() => { const s = parzelle17.state; s.talked = true; s.gifts = 0; s.pumpkin = "unknown"; s.stock.tomato = 1; }, ["Gemüse überreichen", "Tomate verschenken"]));
  ok("vier Tomaten, vier verschiedene Antworten", new Set(gifts).size === 4);
  for (let i = 0; i < 3; i++) friends.push(await said(() => { const s = parzelle17.state; s.talked = true; s.stock.tomato = 0; s.pumpkin = "discovered"; }, ["Auf den Riesenkürbis ansprechen", "Von mir erfährt es niemand"]));
  ok("Kürbisgespräch in drei Fassungen, immer mit Namen", new Set(friends).size === 3 && friends.every(t => t.includes("Günther")));
  await page.evaluate(() => { const s = parzelle17.state; s.day = 7; s.x = 114; s.y = 290; }); await press(page, "e"); await dialogShown(page); await page.waitForTimeout(150); await page.locator("#dialog-options button", { hasText: "Auf die Begehung warten" }).click();
  for (let i = 0; i < 14 && await page.evaluate(() => parzelle17.state.phase) !== "ended"; i++) await press(page, "1");
  const before = await page.textContent("#dialog-text > p"); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await page.getByRole("button", { name: "Letzter Bescheid" }).click(); await dialogShown(page);
  ok("Bescheid behält nach dem Neuladen seine Fassung", (await page.textContent("#dialog-text > p")) === before);
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await newPage(browser, "", "week", true), oldPage = await newPage(browser, "", "week", true), versionsPage = await newPage(browser, "", "week", true);
    const known = await page.evaluate(() => TEXT_POOL.talks.middle.slice(0, 5).map(g => g.says));
    const [freshRun, old] = await Promise.all([fourWeeks(page, false), fourWeeks(oldPage, true), versions(versionsPage)]);
    ok("28 verschiedene Gespräche", new Set(freshRun.talks).size === 28);
    ok("24 verschiedene Aushänge", new Set(freshRun.notices).size === 24);
    ok("20 verschiedene Kommentare in vier Begehungen", freshRun.inspection.length === 20 && new Set(freshRun.inspection).size === 20);
    ok("Kommentare: mehrere Fassungen, nur bekannte Platzhalter", await page.evaluate(() => {
      const allowed = { hedge: ["h", "slack"], bed: ["n", "required"], quiet: ["n"], impression: ["crop"] };
      const check = (o, allowedNames) => Array.isArray(o) ? o.length >= 3 && new Set(o).size === o.length && o.every(t => [...t.matchAll(/\{(\w*)\}/g)].every(m => allowedNames.includes(m[1]))) : Object.values(o).every(x => check(x, allowedNames));
      return Object.entries(TEXTS.inspection).every(([k, o]) => check(o, allowed[k] || [])) && ["rejected", "changed", "exempt"].every(k => check(TEXTS.applications[k], []));
    }));
    ok("8 verschiedene Kommentare zu den Nachträgen", freshRun.amendments.length === 8 && new Set(freshRun.amendments).size === 8);
    ok("vier Bescheide, vier Fassungen", freshRun.verdicts.length === 4 && new Set(freshRun.verdicts.map(v => v[1])).size === 4);
    ok("Fassungen: genug, verschieden, nur bekannte Platzhalter", await page.evaluate(() => {
      const names = l => [...new Set(l.flatMap(t => [...t.matchAll(/\{(\w*)\}/g)].map(m => m[1])))], fine = (l, allowed, min = 3) => Array.isArray(l) && l.length >= min && new Set(l).size === l.length && names(l).every(n => allowed.includes(n)), T = TEXTS;
      return Object.values(T.extraRules).every(z => ["good", "bad", "loophole"].every(k => !z[k] || fine(z[k], ["n", "h", "min", "max", "to", "from", "pieces"]))) && Object.values(T.outcomes).every(e => fine(e.text, []))
        && Object.entries(T.minigames).every(([k, g]) => Object.values(g).every(l => typeof l === "string" || fine(l, k === "hedge" ? ["n"] : [])))
        && [...Object.values(T.gift), ...Object.values(SEASON_TEXTS.gift), T.giftLimit, T.gapAwake, T.gapKnown, T.pumpkinQuestion, T.pumpkinFriend, T.pumpkinLeverage, T.alreadyTalked, T.noise, T.fence].every(l => fine(l, []))
        && fine(T.gapQuiet, [], 2) && T.gapQuiet.every(t => t.includes("5 kg") && t.includes("Günther")) && fine(T.hedgeMin, [], 2) && Object.entries(T.calls).every(([k, l]) => fine(l, k === "hedge" ? ["h"] : []));
    }));
    ok("erste Woche beginnt mit der Vorstellung", freshRun.talks[0].includes("Sie sind also die neue 17"));
    ok("keine Platzhalter im Text", ![...freshRun.talks, ...freshRun.notices, ...freshRun.inspection, ...freshRun.amendments].some(t => /undefined|\{/.test(t)));
    const three = old.talks.slice(0, 21);
    ok("mit altem Stand drei Wochen nur Neues", new Set(three).size === 21 && !three.some(t => known.some(b => t.includes(b))));
  } catch (e) { ok(e.message, false); }
  await browser.close(); finish();
})();
