"use strict";
/* Intro von Soft Cap Games: erscheint vor dem Spiel, endet von selbst, kommt nach dem Neuladen nicht wieder,
   und was es überspringt, erreicht das Spiel nicht. Alle anderen Tests sehen es nie, weil navigator.webdriver gesetzt ist. */
const { chromium, ENGINE, PAGE_URL, ok, finish, image, press, TIMEOUT } = require("./helpers");

const DESKTOP = { viewport: { width: 1280, height: 800 } };
const PHONE = { viewport: { width: 390, height: 763 }, hasTouch: true, isMobile: true };

(async () => {
  const browser = await chromium.launch(ENGINE === "chromium" ? { args: ["--autoplay-policy=document-user-activation-required"] } : {}); // wie bei Spielern: kein Ton vor der ersten Eingabe
  /* Neue Sitzung, in der sich der Browser wie bei Spielern verhält */
  const visit = async (options = DESKTOP) => {
    const context = await browser.newContext({ locale: "de-DE", ...options }), page = await context.newPage();
    page.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
    await page.addInitScript(() => Object.defineProperty(navigator, "webdriver", { get: () => false }));
    return page;
  };
  const shown = page => page.locator("#softcap-splash").isVisible();
  const ended = page => page.waitForFunction(() => !softCapSplash.active, null, { timeout: TIMEOUT });
  const untouched = page => page.evaluate(() => parzelle17.startScreen && document.getElementById("dialog").hidden);
  const sounding = page => page.waitForFunction(() => parzelle17.sound.state === "running" && parzelle17.sound.volume > 0, null, { timeout: 5000 }).then(() => true, () => false);
  const buttonCenter = async page => { const r = await page.locator("#start-week .primary").boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  try {
    let page = await visit();
    // Das Skript des Spiels lässt auf sich warten: Bis dahin darf nichts vom Spiel zu sehen sein
    let release; const held = new Promise(f => { release = f; });
    await page.route("**/game.js", async route => { await held; await route.continue(); });
    const loading = page.goto(PAGE_URL); await page.locator("footer").waitFor({ state: "attached" });
    ok("Vor dem Intro ist nichts vom Spiel zu sehen", await page.evaluate(() => [...document.body.children].every(e => getComputedStyle(e).visibility === "hidden")));
    release(); await loading;
    ok("Intro erscheint", await shown(page));
    ok("Intro liegt über dem ganzen Spiel", await page.evaluate(() => [[5, 5], [innerWidth / 2, innerHeight / 2], [innerWidth - 5, innerHeight - 5]].every(([x, y]) => document.elementFromPoint(x, y).id === "softcap-splash")));
    ok("Während des Intros ist es still", await page.evaluate(() => parzelle17.sound.volume === 0));
    await page.waitForTimeout(1000); await image(page, "splash");
    ok("Intro läuft nach einer Sekunde noch", await shown(page));
    await ended(page);
    ok("Intro endet von selbst auf dem Startbildschirm", !await shown(page) && await untouched(page) && await page.locator("#start").isVisible());
    await page.reload(); await page.waitForFunction(() => parzelle17.startScreen);
    ok("Nach dem Neuladen kommt es nicht wieder", !await shown(page) && !await page.evaluate(() => softCapSplash.active));
    await press(page, "1"); ok("Danach nimmt das Spiel Tasten an", await page.evaluate(() => !parzelle17.startScreen));
    await page.context().close();

    for (const key of ["1", "Enter", "Space", "Escape"]) {
      page = await visit(); await page.goto(PAGE_URL); await page.waitForTimeout(500);
      await page.keyboard.press(key); await page.waitForTimeout(100); await page.keyboard.press(key); // auch während des Ausblendens
      await ended(page);
      ok(`Taste ${key} überspringt das Intro und erreicht das Spiel nicht`, !await shown(page) && await untouched(page));
      if (key === "Enter") ok("Danach spielt der Ton ohne weitere Eingabe", await sounding(page));
      await page.context().close();
    }

    for (const [name, options] of [["Klick", DESKTOP], ["Tippen", PHONE]]) {
      page = await visit(options); await page.goto(PAGE_URL);
      const spot = await buttonCenter(page), hit = () => options.hasTouch ? page.touchscreen.tap(...spot) : page.mouse.click(...spot);
      await page.waitForTimeout(1000); if (options.hasTouch) await image(page, "splash-mobile");
      await hit(); await page.waitForTimeout(100); await hit(); await ended(page);
      ok(`${name} auf einen verdeckten Knopf überspringt das Intro und erreicht das Spiel nicht`, !await shown(page) && await untouched(page));
      ok(`${name}: Danach spielt der Ton ohne weitere Eingabe`, await sounding(page));
      await image(page, options.hasTouch ? "splash-after-mobile" : "splash-after");
      await page.waitForTimeout(200); await hit(); await page.waitForFunction(() => !parzelle17.startScreen, null, { timeout: 2000 }).catch(() => { });
      ok(`${name} danach erreicht das Spiel`, !await page.evaluate(() => parzelle17.startScreen));
      await page.context().close();
    }

    page = await (await browser.newContext()).newPage(); await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen);
    ok("Gesteuerte Browser kommen direkt ins Spiel", !await shown(page));
  } finally { await browser.close(); }
  finish();
})().catch(e => { ok(e.stack, false); finish(); });
