"use strict";
/* Spielstände, die nicht mehr passen: Der Startbildschirm weist darauf hin, und ein neuer Garten lässt sich beginnen.
   Stände im aktuellen Format laden weiter, ohne Hinweis. */
const { chromium, ok, finish, newPage, start, press, image, dialogShown } = require("./helpers");
const HINT = "Ihr alter Spielstand passt nicht mehr";

/* Einträge auf dem Startbildschirm in den Speicher legen und neu laden. Dort speichert das Spiel beim Verlassen nichts.
   Nicht per addInitScript: Das liefe beim Neuladen, bevor die alte Seite gespeichert hat. */
async function openWith(browser, name, entries) {
  const page = await newPage(browser, name, null);
  await page.evaluate(l => { localStorage.clear(); l.forEach(([k, v]) => localStorage.setItem(k, v)); }, Object.entries(entries));
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  return page;
}
const hints = async page => [await page.textContent("#start-week"), await page.textContent("#start-season")].map(t => t.includes(HINT));

async function oldKeys(browser) { // Stände aus der Zeit deutscher Namen im Code
  const old = { "parzelle17.v1": '{"v":1,"tag":5}', "parzelle17.saison.v1": '{"v":1,"tag":4,"saison":{"woche":2}}' };
  const page = await openWith(browser, "alte Schlüssel", old);
  ok("alte Schlüssel: Hinweis auf beiden Karten", (await hints(page)).join() === "true,true"); await image(page, "incompatible");
  await page.setViewportSize({ width: 390, height: 664 }); await image(page, "incompatible-mobile");
  await page.setViewportSize({ width: 740, height: 360 }); await image(page, "incompatible-landscape");
  await start(page); await dialogShown(page); await press(page, "1");
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  ok("neue Woche begonnen: Hinweis nur noch bei der Saison", (await hints(page)).join() === "false,true");
  ok("neue Woche lässt sich fortsetzen", (await page.textContent("#start-week")).includes("Tag 1 von 7"));
  await start(page, "season"); await dialogShown(page); await press(page, "1");
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  ok("neue Saison begonnen: kein Hinweis mehr", (await hints(page)).join() === "false,false");
}

async function unreadable(browser) { // beschädigt oder mit anderer Formatnummer
  const page = await openWith(browser, "unlesbar", { "parzelle17.week.v2": "{kaputt", "parzelle17.season.v2": '{"v":99}', "parzelle17.records.v2": "null" });
  ok("unlesbare Stände: Hinweis auf beiden Karten", (await hints(page)).join() === "true,true");
  await start(page); await dialogShown(page); await press(page, "1");
  ok("unlesbare Stände: neue Woche beginnt", await page.evaluate(() => parzelle17.records.started) === 1);
}

async function current(browser) { // auch neben einem alten Eintrag zählt der aktuelle Stand
  const page = await newPage(browser, "aktuell", null);
  ok("erster Besuch: kein Hinweis", (await hints(page)).join() === "false,false");
  await start(page, "season"); await dialogShown(page); await press(page, "1"); await press(page, "1");
  await page.evaluate(() => { localStorage.setItem("parzelle17.saison.v1", "{}"); parzelle17.state.money = 99; });
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
  ok("aktueller Stand: kein Hinweis", (await hints(page)).join() === "false,false");
  await start(page, "season");
  ok("aktueller Stand lädt vollständig", await page.evaluate(() => parzelle17.state.money === 99 && parzelle17.state.season.week === 1));
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all([oldKeys, unreadable, current].map(t => t(browser).catch(e => ok(`${t.name}: ${e.message}`, false)))); } finally { await browser.close(); }
  finish();
})();
