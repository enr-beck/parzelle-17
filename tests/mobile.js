"use strict";
/* Handyansicht: spielt nur mit Tippen und Wischen, hochkant und quer, und prüft Größen und Überläufe. */
const { chromium, PAGE_URL, ok, finish, image, dialogShown } = require("./helpers");

const SIZES = [["portrait", 390, 763, 45], ["portrait-safari", 390, 664, 34], ["landscape", 750, 369, 36], ["landscape-narrow", 667, 331, 32]];

async function mobile(browser, [name, width, height, minFieldSize]) {
  const context = await browser.newContext({ locale: "de-DE", viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }), page = await context.newPage();
  const check = (t, x) => ok(`${name}: ${t}`, x);
  page.on("pageerror", e => check(`Skriptfehler ${e.stack}`, false));
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen);
  const dismissAll = async () => { while (await page.evaluate(() => parzelle17.dialogOpen)) { await page.waitForTimeout(250); await page.locator("#dialog-options button:enabled").first().tap(); } };
  const k = () => page.evaluate(() => ({ ...parzelle17.camera }));
  const settled = async () => { await page.waitForTimeout(150); await page.evaluate(() => { window.lastX = NaN; }); await page.waitForFunction(() => { const x = parzelle17.camera.x, same = x === window.lastX; window.lastX = x; return same && !parzelle17.state.walking; }, null, { polling: 120 }); };
  const tap = async (x, y) => { const r = await page.locator("#map").boundingBox(), c = await k(); await page.touchscreen.tap(r.x + (x - c.x) / c.w * r.width, r.y + y / 600 * r.height); };
  const swipe = async d => { // echte Touch-Ereignisse über das Entwicklerprotokoll
    const cdp = await context.newCDPSession(page), r = await page.locator("#map").boundingBox(), y = r.y + r.height / 2, x = r.x + r.width / 2 - d / 2;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 6; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + d * i / 6, y }] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  const matches = async when => {
    const outside = await page.evaluate(() => [...document.querySelectorAll("#header *, footer button, #sticky-note, #hint, .look")].filter(e => e.offsetParent && !e.closest(".bar,#daybar")).filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || (e.tagName === "BUTTON" && e.scrollWidth > e.clientWidth + 1)); }).map(e => `${e.id || e.textContent}`));
    const cramped = await page.evaluate(() => { const r = id => document.getElementById(id).getBoundingClientRect(), g = document.getElementById("money").parentNode; return r("day").right > r("clock").left || g.scrollWidth > g.clientWidth; });
    check(`${when}: Uhr und Kasse lesbar`, !cramped);
    check(`${when}: alles im Bild ${outside.join(" | ")}`, !outside.length);
  };

  const choose = async id => { await page.waitForTimeout(250); await page.locator(`#start-${id} .primary`).tap(); };
  const startFits = async when => check(`${when}: Startbildschirm ohne Scrollen`, await page.evaluate(() => { const e = document.getElementById("start"); return e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth; }));
  await startFits("neu");
  await page.waitForTimeout(250); await page.getByRole("button", { name: "Spielanleitung" }).tap(); await dialogShown(page); await image(page, `mobile-${name}-guide`);
  check("Spielanleitung passt in die Breite, ohne Tastenhinweise", await page.evaluate(() => { const e = document.getElementById("dialog"); return e.scrollWidth <= e.clientWidth && !e.querySelector("#dialog-text kbd"); }));
  await page.waitForTimeout(250); await page.locator("#dialog-options button").tap(); check("Spielanleitung führt zum Startbildschirm zurück", await page.evaluate(() => parzelle17.startScreen && document.getElementById("dialog").hidden));
  await choose("week"); await dialogShown(page);
  check("keine Tastenhinweise", !/\((\d[),]|E\))|WASD|Taste/.test(await page.locator("body").innerText()));
  await dismissAll(); await settled(); await matches("Einzelwoche"); await image(page, `mobile-${name}`);
  const g = await page.evaluate(() => { const r = document.getElementById("map").getBoundingClientRect(); return r.height / 10; });
  check(`Felder ${g.toFixed(0)} Pixel groß`, g >= minFieldSize);

  // Feld antippen: hinlaufen, hacken, und das ganze Beet ist zu sehen
  const field = await page.evaluate(() => parzelle17.state.fields.findIndex((f, i) => i % 8 === 2 && f.soil === "wild"));
  await tap(400, 186 + Math.floor(field / 8) * 60); await page.waitForFunction(i => parzelle17.state.fields[i].soil === "tilled", field, { timeout: 9000 }).catch(() => { });
  check("Feld per Tippen gehackt", await page.evaluate(i => parzelle17.state.fields[i].soil === "tilled", field));
  await settled(); let c = await k(); check("ganzes Beet sichtbar", c.x <= 250 && c.x + c.w >= 730);

  // Wischen verschiebt nur den Blick
  const before = await page.evaluate(() => [parzelle17.state.energy, parzelle17.state.x].join());
  await swipe(-160); await swipe(-160); await swipe(-160); await settled(); c = await k();
  check("Wischen zeigt den Zaun", Math.abs(c.x + c.w - 960) < 1);
  check("Wischen arbeitet und läuft nicht", before === await page.evaluate(() => [parzelle17.state.energy, parzelle17.state.x].join()));
  await image(page, `mobile-${name}-fence`);
  await tap(840, await page.evaluate(() => parzelle17.neighbor.y - 28)); await dialogShown(page); check("Frau Kowalke per Tippen erreicht", true);
  await image(page, `mobile-${name}-talk`); await dismissAll();

  // Knöpfe am Rand führen zur Laube
  for (let i = 0; i < 2 && await page.locator("#look-left").isVisible(); i++) { await page.locator("#look-left").tap(); await settled(); }
  c = await k(); check("Knopf zeigt die Laube", c.x < 28);
  await tap(114, 200); await dialogShown(page); check("Laube per Tippen betreten", (await page.locator("#dialog-title").textContent()) === "Die Laube");
  await page.waitForTimeout(250); await page.getByRole("button", { name: "Wieder hinaus" }).tap();

  // Saison mit allen Freischaltungen in der Mittagsruhe ist der engste Fall
  await page.waitForTimeout(200); await page.locator("#bylaws").tap(); await page.waitForTimeout(250); await page.locator("#dialog-options button", { hasText: "Startbildschirm" }).tap(); await choose("season"); await dismissAll();
  await page.evaluate(() => { const s = parzelle17.state; s.season.week = 3; s.season.unlocked = ["carrot", "pea", "gnome", "bench"]; s.clock = 13.5 * 60; s.day = 3; s.stock.tomato = 12; s.stock.lettuce = 9; s.stock.radish = 7; s.tool = "seed"; s.steps = {}; parzelle17.render(); });
  // Sorten übernimmt das Spiel beim Laden
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await startFits("beide Stände"); await image(page, `mobile-${name}-start`); await choose("season"); await settled(); await matches("Saison"); await image(page, `mobile-${name}-season`);
  await page.locator("#tools button").nth(4).tap(); await page.waitForTimeout(150); await matches("Dekoration"); await image(page, `mobile-${name}-decor`);
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all(SIZES.map(g => mobile(browser, g).catch(e => ok(`${g[0]}: ${e.message}`, false)))); } finally { await browser.close(); }
  finish();
})();
