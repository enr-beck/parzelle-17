/* Als App installieren, ohne Netz spielen, neue Fassungen übernehmen.
   Der Service Worker läuft nur über https. Lokal bleibt er aus, damit Änderungen sofort sichtbar sind;
   zum Ausprobieren „npm start“ und http://localhost:8017/?pwa öffnen. */
import { UI } from "./language.ts";

/* Gibt es nur in Chrome, Edge und auf Android, deshalb kennt TypeScript es nicht */
interface InstallPromptEvent extends Event { prompt(): Promise<unknown> }
declare global { interface WindowEventMap { beforeinstallprompt: InstallPromptEvent } }

(() => {
  const button = document.getElementById("app") as HTMLButtonElement, hint = document.getElementById("update-hint")!;
  const show = (text: string, f: () => void) => { button.textContent = text; button.onclick = f; button.hidden = false; };
  let updateReady = false;

  // Chrome, Edge und Android melden, wenn sich das Spiel installieren lässt
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); if (updateReady) return;
    show(UI.app.install, () => { button.hidden = true; e.prompt(); });
  });
  addEventListener("appinstalled", () => { if (!updateReady) button.hidden = true; });

  if (!("serviceWorker" in navigator) || !(location.protocol === "https:" || new URLSearchParams(location.search).has("pwa"))) return;
  const sw = navigator.serviceWorker;
  const announce = (worker: ServiceWorker) => {
    updateReady = true;
    hint.hidden = false; button.title = hint.textContent; // im Spiel ist nur der Knopf zu sehen
    show(UI.app.update, () => { // der Spielstand wird beim Verlassen der Seite gespeichert
      button.disabled = true; button.textContent = UI.app.loading; sw.addEventListener("controllerchange", () => location.reload(), { once: true }); worker.postMessage("activate");
    });
  };
  sw.register("sw.js").then(r => {
    if (r.waiting && sw.controller) announce(r.waiting);
    r.addEventListener("updatefound", () => {
      const a = r.installing!; a.addEventListener("statechange", () => { if (a.state === "installed" && sw.controller) announce(a); });
    });
    // installierte Apps bleiben oft tagelang offen: beim Zurückkommen nachsehen
    document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update().catch(() => { /* ohne Netz später */ }); });
  }).catch(() => { /* ohne Service Worker spielbar, nur nicht offline */ });
})();
