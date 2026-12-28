"use strict";
/* Handyansicht: spielt nur mit Tippen und Wischen, hochkant und quer, und prüft Größen und Überläufe. */
const { chromium, SEITE, ok, fertig, bild, dialogDa } = require("./hilfe");

const GROESSEN = [["hochkant", 390, 763, 45], ["hochkant-safari", 390, 664, 34], ["quer", 750, 369, 36], ["quer-schmal", 667, 331, 32]];

async function handy(browser, [name, width, height, feldSoll]) {
  const kontext = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }), seite = await kontext.newPage();
  const pruefe = (t, x) => ok(`${name}: ${t}`, x);
  seite.on("pageerror", e => pruefe(`Skriptfehler ${e.stack}`, false));
  await seite.goto(SEITE); await seite.waitForFunction(() => parzelle17.startbildschirm);
  const weiter = async () => { while (await seite.evaluate(() => parzelle17.dialogOffen)) { await seite.waitForTimeout(250); await seite.locator("#dopt button:enabled").first().tap(); } };
  const k = () => seite.evaluate(() => ({ ...parzelle17.kamera }));
  const ruhig = async () => { await seite.waitForTimeout(150); await seite.evaluate(() => { window.letztesX = NaN; }); await seite.waitForFunction(() => { const x = parzelle17.kamera.x, gleich = x === window.letztesX; window.letztesX = x; return gleich && !parzelle17.stand.laeuft; }, null, { polling: 120 }); };
  const tippe = async (x, y) => { const r = await seite.locator("#karte").boundingBox(), c = await k(); await seite.touchscreen.tap(r.x + (x - c.x) / c.b * r.width, r.y + y / 600 * r.height); };
  const wische = async d => { // echte Touch-Ereignisse über das Entwicklerprotokoll
    const cdp = await kontext.newCDPSession(seite), r = await seite.locator("#karte").boundingBox(), y = r.y + r.height / 2, x = r.x + r.width / 2 - d / 2;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 6; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + d * i / 6, y }] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  const passt = async wann => {
    const raus = await seite.evaluate(() => [...document.querySelectorAll("#kopf *, footer button, #zettel, #hinweis, .blick")].filter(e => e.offsetParent && !e.closest(".balken,#leiste")).filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || (e.tagName === "BUTTON" && e.scrollWidth > e.clientWidth + 1)); }).map(e => `${e.id || e.textContent}`));
    const eng = await seite.evaluate(() => { const r = id => document.getElementById(id).getBoundingClientRect(), g = document.getElementById("geld").parentNode; return r("tag").right > r("uhr").left || g.scrollWidth > g.clientWidth; });
    pruefe(`${wann}: Uhr und Kasse lesbar`, !eng);
    pruefe(`${wann}: alles im Bild ${raus.join(" | ")}`, !raus.length);
  };

  const waehle = async id => { await seite.waitForTimeout(250); await seite.locator(`#start${id} .haupt`).tap(); };
  const startPasst = async wann => pruefe(`${wann}: Startbildschirm ohne Scrollen`, await seite.evaluate(() => { const e = document.getElementById("start"); return e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth; }));
  await startPasst("neu"); await waehle("woche"); await dialogDa(seite);
  pruefe("keine Tastenhinweise", !/\((\d[),]|E\))|WASD|Taste/.test(await seite.locator("body").innerText()));
  await weiter(); await ruhig(); await passt("Einzelwoche"); await bild(seite, `handy-${name}`);
  const g = await seite.evaluate(() => { const r = document.getElementById("karte").getBoundingClientRect(); return r.height / 10; });
  pruefe(`Felder ${g.toFixed(0)} Pixel groß`, g >= feldSoll);

  // Feld antippen: hinlaufen, hacken, und das ganze Beet ist zu sehen
  const feld = await seite.evaluate(() => parzelle17.stand.felder.findIndex((f, i) => i % 8 === 2 && f.b === "wild"));
  await tippe(400, 186 + Math.floor(feld / 8) * 60); await seite.waitForFunction(i => parzelle17.stand.felder[i].b === "erde", feld, { timeout: 9000 }).catch(() => { });
  pruefe("Feld per Tippen gehackt", await seite.evaluate(i => parzelle17.stand.felder[i].b === "erde", feld));
  await ruhig(); let c = await k(); pruefe("ganzes Beet sichtbar", c.x <= 250 && c.x + c.b >= 730);

  // Wischen verschiebt nur den Blick
  const vorher = await seite.evaluate(() => [parzelle17.stand.energie, parzelle17.stand.x].join());
  await wische(-160); await wische(-160); await wische(-160); await ruhig(); c = await k();
  pruefe("Wischen zeigt den Zaun", Math.abs(c.x + c.b - 960) < 1);
  pruefe("Wischen arbeitet und läuft nicht", vorher === await seite.evaluate(() => [parzelle17.stand.energie, parzelle17.stand.x].join()));
  await bild(seite, `handy-${name}-zaun`);
  await tippe(840, await seite.evaluate(() => parzelle17.nachbarin.y - 28)); await dialogDa(seite); pruefe("Frau Kowalke per Tippen erreicht", true);
  await bild(seite, `handy-${name}-gespraech`); await weiter();

  // Knöpfe am Rand führen zur Laube
  for (let i = 0; i < 2 && await seite.locator("#nachlinks").isVisible(); i++) { await seite.locator("#nachlinks").tap(); await ruhig(); }
  c = await k(); pruefe("Knopf zeigt die Laube", c.x < 28);
  await tippe(114, 200); await dialogDa(seite); pruefe("Laube per Tippen betreten", (await seite.locator("#dtitel").textContent()) === "Die Laube");
  await seite.waitForTimeout(250); await seite.getByRole("button", { name: "Wieder hinaus" }).tap();

  // Saison mit allen Freischaltungen in der Mittagsruhe ist der engste Fall
  await seite.waitForTimeout(200); await seite.locator("#ordnung").tap(); await seite.waitForTimeout(250); await seite.locator("#dopt button", { hasText: "Startbildschirm" }).tap(); await waehle("saison"); await weiter();
  await seite.evaluate(() => { const s = parzelle17.stand; s.saison.woche = 3; s.saison.frei = ["moehre", "erbse", "zwerg", "bank"]; s.uhr = 13.5 * 60; s.tag = 3; s.lager.tomate = 12; s.lager.salat = 9; s.lager.radieschen = 7; s.werkzeug = "saat"; s.schritte = {}; parzelle17.anzeige(); });
  // Sorten übernimmt das Spiel beim Laden
  await seite.reload(); await seite.waitForFunction(() => parzelle17.startbildschirm); await startPasst("beide Stände"); await bild(seite, `handy-${name}-start`); await waehle("saison"); await ruhig(); await passt("Saison"); await bild(seite, `handy-${name}-saison`);
  await seite.locator("#werkzeuge button").nth(4).tap(); await seite.waitForTimeout(150); await passt("Dekoration"); await bild(seite, `handy-${name}-deko`);
  await kontext.close();
}

(async () => {
  const browser = await chromium.launch();
  try { await Promise.all(GROESSEN.map(g => handy(browser, g).catch(e => ok(`${g[0]}: ${e.message}`, false)))); } finally { await browser.close(); }
  fertig();
})();
