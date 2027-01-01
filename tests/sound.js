"use strict";
/* Geräuschkulisse: was wann zu hören ist, der Tonknopf und ob wirklich Ton entsteht, ohne zu übersteuern. 
   Dazu Startbildschirm, erste Eingabe, Hintergrund und Rückkehr. Dauer: etwa eine halbe Minute. */
const { chromium, ENGINE, PAGE_URL, ok, finish, newPage, start, press, reaches, image } = require("./helpers");

/* Hängt vor jeden Ausgang ein Messgerät: loudness() liefert Lautstärke und Spitze der letzten Zehntelsekunden */
function meter() {
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (to, ...rest) {
    if (to === this.context.destination && !(this instanceof AnalyserNode)) {
      if (!window.analyser) { window.analyser = this.context.createAnalyser(); analyser.fftSize = 32768; connect.call(analyser, this.context.destination); }
      return connect.call(this, analyser);
    }
    return connect.call(this, to, ...rest);
  };
  window.loudness = () => { const d = new Float32Array(analyser.fftSize); analyser.getFloatTimeDomainData(d); return { rms: Math.sqrt(d.reduce((a, x) => a + x * x, 0) / d.length), peak: d.reduce((a, x) => Math.max(a, Math.abs(x)), 0) }; };
}

const running = page => reaches(page, () => parzelle17.sound.state === "running"), silent = page => reaches(page, () => parzelle17.sound.state === "suspended"), time = page => page.evaluate(() => parzelle17.sound.time);
/* Der Testbrowser hält jede Seite für sichtbar und aktiv. Verdeckt zeichnet ein Browser keine Bilder, das gehört dazu */
const AWAY = {
  "Anderer Tab, minimiert oder gesperrt": [() => {
    window.realFrame ??= requestAnimationFrame; window.waiting = []; window.requestAnimationFrame = f => waiting.push(f);
    Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange"));
  }, () => { delete document.hidden; window.requestAnimationFrame = realFrame; waiting.forEach(f => realFrame(f)); document.dispatchEvent(new Event("visibilitychange")); }],
  "Anderes Fenster aktiv": [() => dispatchEvent(new Event("blur")), () => dispatchEvent(new Event("focus"))],
};
const countVoices = () => { window.voices = 0; const start = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function (...a) { voices++; return start.apply(this, a); }; window.contexts = 0; window.AudioContext = class extends AudioContext { constructor(...a) { super(...a); contexts++; } }; };
const launch = policy => chromium.launch(ENGINE === "chromium" ? { args: [`--autoplay-policy=${policy}`] } : {});
async function visit(browser, name) { const page = await newPage(browser, name, null); await page.addInitScript(countVoices); await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); return page; }

/* Ton beim Laden, soweit der Browser ihn erlaubt, sonst ab der ersten Eingabe */
async function firstInput() {
  if (ENGINE === "chromium") {
    const open = await launch("no-user-gesture-required"), page = await visit(open, "autoplay");
    ok("Erlaubt es der Browser, spielt der Ton schon beim Laden", await running(page)); await open.close();
  }
  const browser = await launch("document-user-activation-required");
  for (const [name, input] of [["Klick neben alle Knöpfe", page => page.mouse.click(5, 5)], ["Taste ohne Funktion", page => page.keyboard.press("x")]]) {
    const page = await visit(browser, name); await page.waitForTimeout(500);
    if (ENGINE === "chromium") ok("Gesperrt: Vor der ersten Eingabe bleibt es still", await page.evaluate(() => parzelle17.sound.state === "suspended"));
    await input(page); ok(`${name}: Der Ton beginnt auf dem Startbildschirm`, await running(page) && await page.evaluate(() => parzelle17.startScreen && parzelle17.sound.volume > 0)); await page.context().close();
  }
  await browser.close();
}

/* Wechsel zwischen Menüs, in den Hintergrund und zurück, mit und ohne „Musik im Hintergrund“ */
async function background() {
  const browser = await launch("document-user-activation-required"), page = await visit(browser, "background"), option = text => page.locator("#dialog-options button", { hasText: text });
  const openSettings = async () => { await page.getByRole("button", { name: "Einstellungen" }).click(); await page.waitForTimeout(250); };
  await page.mouse.click(5, 5); await running(page); const before = await time(page);
  await openSettings(); ok("Der Schalter steht anfangs auf aus", await option("Musik im Hintergrund: aus").isVisible()); await image(page, "settings");
  await press(page, "4"); await press(page, "1"); await press(page, "1"); await press(page, "r");
  ok("Durch Menüs und ins Spiel läuft derselbe Ton weiter", await page.evaluate(() => contexts === 1 && parzelle17.sound.state === "running" && parzelle17.sound.volume > 0) && await time(page) > before);
  await press(page, "1");

  for (const [name, [leave, comeBack]] of Object.entries(AWAY)) {
    await page.evaluate(leave); ok(`${name}: Der Ton verstummt`, await silent(page));
    const stopped = await time(page); await page.waitForTimeout(600); ok("und bleibt stehen", await time(page) === stopped);
    await page.evaluate(comeBack); ok("Rückkehr: Es geht ohne Eingabe an derselben Stelle weiter", await running(page) && await time(page) - stopped < .5 && await page.evaluate(() => contexts === 1));
    await page.evaluate(`(${leave})(); (${comeBack})();`); await page.waitForTimeout(400); ok("auch nach ganz kurzem Wechsel", await page.evaluate(() => parzelle17.sound.state === "running"));
  }

  await press(page, "r"); await page.waitForTimeout(250); await option("Einstellungen").click(); await page.waitForTimeout(250); await option("Musik im Hintergrund").click();
  ok("Umgeschaltet, der Dialog bleibt offen und der Fokus auf dem Schalter", await option("Musik im Hintergrund: an").evaluate(b => b === document.activeElement));
  await page.reload(); await page.waitForFunction(() => parzelle17.startScreen); ok("Die Wahl übersteht das Neuladen", (await page.evaluate(() => parzelle17.sound.background)) === true);
  await page.mouse.click(5, 5); await running(page);
  for (const [name, [leave, comeBack]] of Object.entries(AWAY)) {
    await page.evaluate(() => { parzelle17.state.clock = 19 * 60; }); await page.evaluate(leave); await page.waitForTimeout(300); await page.evaluate(() => { voices = 0; });
    ok(`${name}, Schalter an: Es wird weiter gesungen und gezirpt`, await reaches(page, () => voices > 6) && await page.evaluate(() => parzelle17.sound.state === "running")); await page.evaluate(comeBack);
  }

  // Der Schalter hebt „Ton aus“ nicht auf, und das gilt auch auf dem Startbildschirm
  await openSettings(); await option("Ton an").click(); await page.waitForTimeout(250); ok("Nur Effekte: Startbildschirm ohne Kulisse", await page.evaluate(() => parzelle17.sound.volume === 0));
  await option("Nur Effekte").click(); ok("Ton aus: alles still", await silent(page)); await page.waitForTimeout(250); await press(page, "4");
  for (const [leave, comeBack] of Object.values(AWAY)) { await page.evaluate(leave); await page.evaluate(comeBack); } await page.mouse.click(5, 5); await page.waitForTimeout(300);
  ok("und bleibt es nach Rückkehr und Klick", await page.evaluate(() => parzelle17.sound.state === "suspended"));
  await browser.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await newPage(browser, "sound", null); await page.addInitScript(meter); await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen);
    const sound = () => page.evaluate(() => parzelle17.sound), button = page.locator("#sound");
    await page.locator("#sign").click(); ok("Startbildschirm: leiser als im Garten, aber zu hören", (await sound()).volume > 0 && await reaches(page, () => parzelle17.sound.state === "running" && window.analyser && loudness().rms > .0005));
    await start(page); await press(page, "1"); await press(page, "1");
    await page.waitForFunction(() => parzelle17.sound.state === "running", null, { timeout: 5000 });
    /* Uhr anhalten, indem sie bei jeder Messung neu gestellt wird; liefert Pegel und Messung nach dem Überblenden */
    const at = async (hour, effects = {}) => {
      await page.evaluate(([m, effects]) => { const s = parzelle17.state; s.day = 3; s.noticeEffects = effects; clearInterval(window.hold); s.clock = m; window.hold = setInterval(() => { s.clock = m; }, 50); }, [hour * 60, effects]);
      await page.waitForTimeout(2600); let rms = 0, peak = 0; for (let i = 0; i < 5; i++) { const l = await page.evaluate(() => loudness()); rms = Math.max(rms, l.rms); peak = Math.max(peak, l.peak); await page.waitForTimeout(300); }
      return { ...(await sound()).levels, rms, peak };
    };
    const morning = await at(9), quiet = await at(13.5), choir = await at(14.5, { 3: ["choir", 0] }), evening = await at(19.5);
    console.log("        Lautstärke:", Object.entries({ morning, quiet, choir, evening }).map(([k, x]) => `${k} ${x.rms.toFixed(4)} (Spitze ${x.peak.toFixed(2)})`).join(", "));
    ok("Morgens singen die Vögel, Grillen und Chor schweigen", morning.birds === 1 && !morning.crickets && !morning.choir && morning.rms > .002);
    ok("Mittagsruhe ist hörbar still", !quiet.birds && !quiet.crickets && !quiet.choir && quiet.rms < morning.rms / 2);
    ok("Chorprobe: Nur der Chor singt", choir.choir === 1 && !choir.birds && choir.rms > quiet.rms * 4);
    ok("Abends zirpen Grillen, die Vögel werden weniger", evening.crickets === 1 && evening.birds < .5 && evening.rms > quiet.rms);
    ok("Nichts übersteuert", [morning, quiet, choir, evening].every(x => x.peak < .9));

    const full = (await sound()).volume; await press(page, "r"); ok("Im Dialog wird es leiser", (await sound()).volume < full); await press(page, "1");
    ok("Der Knopf steht auf „Ton an“", await button.textContent() === "Ton an");
    await button.click(); let s = await sound(); ok("Erster Klick: Nur Effekte", await button.textContent() === "Nur Effekte" && s.volume === 0 && s.state === "running");
    await button.click(); await page.waitForTimeout(200); s = await sound(); ok("Zweiter Klick: Ton aus", await button.textContent() === "Ton aus" && s.state === "suspended");
    await page.locator("#map").click({ position: { x: 300, y: 300 } }); await page.waitForTimeout(300); ok("und bleibt aus, auch beim Spielen", (await sound()).state === "suspended");
    await page.reload(); await start(page); await page.waitForTimeout(300); s = await sound(); ok("auch nach dem Neuladen", s.mode === "off" && await button.textContent() === "Ton aus" && !s.state);
    await button.click(); await page.waitForTimeout(300); s = await sound(); ok("Dritter Klick: alles wieder da", s.mode === "on" && s.volume > 0 && s.state === "running");
  } catch (e) { ok(e.message, false); }
  await browser.close();
  try { await firstInput(); await background(); } catch (e) { ok(e.stack, false); }
  finish();
})();
