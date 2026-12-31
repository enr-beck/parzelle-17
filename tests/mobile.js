"use strict";
/* Handyansicht: spielt nur mit Tippen und Wischen, hochkant und quer, und prüft Größen und Überläufe. */
const { chromium, ENGINE, PAGE_URL, ok, finish, image, dialogShown, reaches, TIMEOUT } = require("./helpers");
/* Bis die Figur steht und der Ausschnitt angekommen ist: sechs Bilder lang unverändert */
const still = page => page.evaluate(() => new Promise(done => { let last, same = 0; (function look() { const { x } = parzelle17.camera; same = x === last && !parzelle17.state.walking ? same + 1 : 0; last = x; same > 5 ? done() : requestAnimationFrame(look); })(); }));

const SIZES = [["portrait", 390, 763, 45], ["portrait-safari", 390, 664, 34], ["landscape", 750, 369, 36], ["landscape-narrow", 667, 331, 32]];
const PHONE = { locale: "de-DE", hasTouch: true, isMobile: ENGINE !== "firefox", deviceScaleFactor: 2 }; // Firefox kennt isMobile nicht

async function mobile(browser, [name, width, height, minFieldSize]) {
  const context = await browser.newContext({ ...PHONE, viewport: { width, height } }), page = await context.newPage();
  const check = (t, x) => ok(`${name}: ${t}`, x);
  page.on("pageerror", e => check(`Skriptfehler ${e.stack}`, false));
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen);
  const dismissAll = async () => { while (await page.evaluate(() => parzelle17.dialogOpen)) { await page.waitForTimeout(250); await page.locator("#dialog-options button:enabled").first().tap(); } };
  const k = () => page.evaluate(() => ({ ...parzelle17.camera }));
  const settled = () => still(page);
  const tap = async (x, y) => { const r = await page.locator("#map").boundingBox(), c = await k(); await page.touchscreen.tap(r.x + (x - c.x) / c.w * r.width, r.y + y / 600 * r.height); };
  const swipe = async d => { // echte Touch-Ereignisse über das Entwicklerprotokoll, in den anderen Engines nachgestellt
    if (ENGINE !== "chromium") return page.evaluate(async d => {
      const m = document.getElementById("map"), r = m.getBoundingClientRect(), x = r.x + r.width / 2 - d / 2, send = (type, clientX) => m.dispatchEvent(new PointerEvent(type, { pointerId: 9, pointerType: "touch", clientX, clientY: r.y + r.height / 2, bubbles: true }));
      m.setPointerCapture = () => { }; send("pointerdown", x); for (let i = 1; i <= 6; i++) { send("pointermove", x + d * i / 6); await new Promise(requestAnimationFrame); } send("pointerup", x + d);
    }, d);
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
  check("Logo weicht, wo der Platz knapp ist", !await page.locator("#studio").isVisible());
  if (name === "portrait") { await page.setViewportSize({ width, height: 844 }); check("Logo auf einem hohen Handy", await page.locator("#studio").evaluate(e => e.offsetHeight > 0 && e.naturalWidth > 0)); await startFits("mit Logo"); await page.setViewportSize({ width, height }); }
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
  await tap(400, 186 + Math.floor(field / 8) * 60); await page.waitForFunction(i => parzelle17.state.fields[i].soil === "tilled", field, { timeout: TIMEOUT }).catch(() => { });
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

/* Auf Handys verschiedener Breite: Ein Tippen darf nur eines bewirken, die Karte nie kurz verschwinden, und alles muss in seinen Kasten passen */
async function narrow(browser, width) {
  const context = await browser.newContext({ ...PHONE, viewport: { width, height: 640 } }), page = await context.newPage(), check = (t, x) => ok(`${width} breit: ${t}`, x);
  page.on("pageerror", e => check(`Skriptfehler ${e.stack}`, false));
  await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(250); await page.locator("#start-season .primary").tap();
  const open = () => page.evaluate(() => parzelle17.dialogOpen), dismissAll = async () => { while (await open()) { await page.waitForTimeout(250); await page.locator("#dialog-options button:enabled").first().tap(); } };
  await dismissAll();

  // Die Rückfrage öffnet sich unter dem Finger, in jeder Beetreihe liegt etwas anderes darunter
  const answered = [];
  for (let row = 0; row < 6; row++) {
    const i = row * 8 + 3;
    await page.evaluate(i => { const s = parzelle17.state; s.fields[i] = { soil: "tilled", crop: "radish", growth: 0 }; Object.assign(s, { tool: "hoe", x: 280 + i % 8 * 60, y: 196 + Math.floor(i / 8) * 60 }); parzelle17.render(); }, i);
    await still(page); const r = await page.locator("#map").boundingBox(), c = await page.evaluate(() => ({ ...parzelle17.camera }));
    await page.touchscreen.tap(r.x + (280 + 3 * 60 - c.x) / c.w * r.width, r.y + (186 + row * 60) / 600 * r.height); await reaches(page, i => parzelle17.dialogOpen || !parzelle17.state.fields[i].crop, i); await page.waitForTimeout(150);
    if (!await open() || !await page.evaluate(i => parzelle17.state.fields[i].crop, i)) answered.push(row + 1);
    await dismissAll();
  }
  check("Antippen beantwortet die Rückfrage nicht gleich mit" + (answered.length ? `, Reihe ${answered}` : ""), !answered.length);
  await page.evaluate(() => { const s = parzelle17.state; Object.assign(s, { x: 460, y: 316, energy: 20 }); parzelle17.render(); }); await still(page);

  // Ändert sich die Größe der Karte, muss sie noch im selben Bild neu gezeichnet sein
  const alpha = await page.evaluate(() => new Promise(done => {
    const map = document.getElementById("map"), seen = []; new ResizeObserver(() => seen.push(map.getContext("2d").getImageData(map.width >> 1, map.height >> 1, 1, 1).data[3])).observe(document.getElementById("stage"));
    setTimeout(() => { parzelle17.state.steps = { hoe: true, seed: true, can: true, talk: true, sleep: true }; parzelle17.render(); }, 100); const look = () => seen.length > 1 ? done(seen) : requestAnimationFrame(look); look(); setTimeout(() => done(seen), 20000);
  }));
  check("Karte bleibt beim Größenwechsel stehen", alpha.length > 1 && alpha.every(x => x === 255));

  // Texte in Knöpfen und Kästen
  const tight = selector => page.evaluate(selector => [...document.querySelectorAll(selector)].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.slice(0, 30)), selector);
  await page.evaluate(() => { const s = parzelle17.state; s.season.week = 3; s.season.unlocked = ["pea", "strawberry"]; s.tool = "seed"; parzelle17.render(); });
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); await page.waitForTimeout(250); await page.locator("#start-season .primary").tap(); await dismissAll(); // Sorten übernimmt das Spiel beim Laden
  let l = await tight("#tools button, #seeds button"); check("Werkzeuge und Saatgut passen in ihre Knöpfe " + l.join(" | "), !l.length); await image(page, `mobile-${width}-tools`);
  await page.evaluate(() => { const s = parzelle17.state; s.season.unlocked = ["gnome", "hedgehogHouse", "rainBarrel", "bench"]; s.tool = "decor"; parzelle17.render(); });
  l = await tight("#seeds button"); await page.evaluate(() => { parzelle17.state.season.unlocked.push("roseArch", "lantern", "birdBath"); parzelle17.render(); }); // ab sechs Sorten zweizeilig
  l.push(...await tight("#seeds button")); check("Dekoration passt in ihre Knöpfe " + l.join(" | "), !l.length); await image(page, `mobile-${width}-decor`);
  const cut = [];
  for (const unlocks of await page.evaluate(() => BALANCE.SEASON.UNLOCKS.map((_, i) => i + 1))) { // jede Vergünstigung einmal zeigen
    await page.evaluate(week => { const s = parzelle17.state; Object.assign(s, { day: 7, clock: 1000, hedge: 119, x: 114, y: 290, filed: false }); s.season.week = week; s.season.unlocked = []; s.season.chosen = 0; s.season.scenes = {}; s.phase = "playing"; s.extraRules = []; s.fields.forEach(f => { delete f.crop; f.harvested = true; }); parzelle17.render(); }, unlocks);
    await still(page); const r = await page.locator("#map").boundingBox(), c = await page.evaluate(() => ({ ...parzelle17.camera })); await page.touchscreen.tap(r.x + (114 - c.x) / c.w * r.width, r.y + r.height / 3); await dialogShown(page);
    await page.locator("#dialog-options button", { hasText: "Begehung" }).tap();
    for (let i = 0; i < 14 && !await page.locator(".choices").count(); i++) { await page.waitForTimeout(60); await page.locator("#dialog-options button:enabled").first().tap(); }
    cut.push(...await tight(".choices > div, .choices p")); if (unlocks === 3) await image(page, `mobile-${width}-choices`);
    await page.waitForTimeout(60); await page.locator("#dialog-options button").first().tap(); await dismissAll();
  }
  check("Vergünstigungen passen in ihre Karten " + cut.join(" | "), !cut.length);
  await page.waitForTimeout(200); await page.locator("#records").tap(); await dialogShown(page); check("Aktenordner mit Saisonwochen ist nicht leer", !(await page.locator("#dialog-text").textContent()).includes("noch leer"));
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  const runs = [...SIZES.map(g => () => mobile(browser, g).catch(e => ok(`${g[0]}: ${e.message}`, false))), ...[320, 360, 375, 390].map(w => () => narrow(browser, w).catch(e => ok(`${w} breit: ${e.stack}`, false)))];
  try { if (ENGINE === "chromium") await Promise.all(runs.map(f => f())); else for (const f of runs) await f(); } // die anderen Engines zeichnen hier ohne Grafikkarte und sind zu langsam für alles zugleich
  finally { await browser.close(); }
  finish();
})();
