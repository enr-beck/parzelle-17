"use strict";
/* Geräuschkulisse: was wann zu hören ist, der Tonknopf und ob wirklich Ton entsteht, ohne zu übersteuern. Dauer: wenige Sekunden. */
const { chromium, PAGE_URL, ok, finish, newPage, start, press } = require("./helpers");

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

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await newPage(browser, "sound", null); await page.addInitScript(meter); await page.goto(PAGE_URL); await page.waitForFunction(() => parzelle17.startScreen);
    const sound = () => page.evaluate(() => parzelle17.sound), button = page.locator("#sound");
    ok("Startbildschirm ist still", (await sound()).volume === 0);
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
  await browser.close(); finish();
})();
