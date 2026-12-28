/* Als App installieren, ohne Netz spielen, neue Fassungen übernehmen.
   Der Service Worker läuft nur über https. Lokal bleibt er aus, damit Änderungen sofort sichtbar sind;
   zum Ausprobieren „npm start“ und http://localhost:8017/?pwa öffnen. */
(() => {
  const knopf = document.getElementById("app");
  const zeige = (text, f) => { knopf.textContent = text; knopf.onclick = f; knopf.hidden = false; };
  let neu = false;

  // Chrome, Edge und Android melden, wenn sich das Spiel installieren lässt
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); if (neu) return;
    zeige("Installieren", () => { knopf.hidden = true; e.prompt(); });
  });
  addEventListener("appinstalled", () => { if (!neu) knopf.hidden = true; });

  if (!("serviceWorker" in navigator) || !(location.protocol === "https:" || new URLSearchParams(location.search).has("pwa"))) return;
  const sw = navigator.serviceWorker;
  const melde = arbeiter => {
    neu = true;
    zeige("Neue Fassung", () => { // der Spielstand wird beim Verlassen der Seite gespeichert
      knopf.disabled = true; sw.addEventListener("controllerchange", () => location.reload(), { once: true }); arbeiter.postMessage("uebernehmen");
    });
  };
  sw.register("sw.js").then(r => {
    if (r.waiting && sw.controller) melde(r.waiting);
    r.addEventListener("updatefound", () => {
      const a = r.installing; a.addEventListener("statechange", () => { if (a.state === "installed" && sw.controller) melde(a); });
    });
    // installierte Apps bleiben oft tagelang offen: beim Zurückkommen nachsehen
    document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update().catch(() => { /* ohne Netz später */ }); });
  }).catch(() => { /* ohne Service Worker spielbar, nur nicht offline */ });
})();
