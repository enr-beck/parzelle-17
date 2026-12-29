"use strict";
/* Logo von Soft Cap Games vor dem Startbildschirm. In allen anderen Tests bleibt es aus, weil der Browser ferngesteuert ist. */
const { chromium, PAGE_URL, ok, finish, image } = require("./helpers");

const shown = page => page.locator("#softcap-splash").count().then(n => n > 0);
const gone = page => page.locator("#softcap-splash").waitFor({ state: "detached", timeout: 9000 });

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await (await browser.newContext({ locale: "de-DE", viewport: { width: 1280, height: 800 } })).newPage();
    page.on("pageerror", e => ok(`Skriptfehler: ${e.stack}`, false));
    await page.goto(PAGE_URL); ok("Im ferngesteuerten Browser kein Logo", !await shown(page));

    await page.addInitScript(() => Object.defineProperty(navigator, "webdriver", { get: () => false }));
    await page.reload(); ok("Logo erscheint", await shown(page));
    await page.waitForTimeout(1800); await image(page, "splash");
    await gone(page); ok("Endet von selbst auf dem Startbildschirm", await page.evaluate(() => parzelle17.startScreen));
    await page.reload(); ok("Nur einmal je Sitzung", !await shown(page));

    await page.evaluate(() => sessionStorage.clear()); await page.reload(); await page.waitForTimeout(500);
    await page.keyboard.press("1"); await gone(page);
    ok("Taste überspringt das Logo, startet aber kein Spiel", await page.evaluate(() => parzelle17.startScreen));
  } finally { await browser.close(); }
  finish();
})();
