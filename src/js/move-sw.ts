"use strict";
/* Ersetzt an der alten Adresse den Service Worker des Spiels. Installierte Apps melden damit wie gewohnt eine neue
   Fassung, und „Update laden“ führt zur Umzugsseite: Der Vorrat des Spiels ist dann gelöscht, der Service Worker auch. */
declare const self: ServiceWorkerGlobalScope;

self.addEventListener("message", e => { if (e.data === "activate" || e.data === "uebernehmen") self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(all => Promise.all(all.filter(n => n.startsWith("parzelle17-")).map(n => caches.delete(n)))).then(() => self.registration.unregister()));
});
