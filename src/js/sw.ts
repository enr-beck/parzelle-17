"use strict";
/* Service Worker: legt das ganze Spiel im Gerät ab, damit es ohne Netz startet.
   __VERSION__ und __FILES__ setzt scripts/build.js ein. So bekommt jede Fassung
   ihren eigenen Vorrat, und alte und neue Dateien mischen sich nie. */
declare const self: ServiceWorkerGlobalScope;
declare const __VERSION__: string, __FILES__: string[];

const PREFIX = "parzelle17-", CACHE = PREFIX + __VERSION__;
const FILES = __FILES__;

self.addEventListener("install", e => {
  // am Zwischenspeicher des Browsers vorbei, sonst landen alte Dateien in der neuen Fassung
  e.waitUntil(caches.open(CACHE).then(v => v.addAll(FILES.map(d => new Request(d, { cache: "reload" })))));
});

self.addEventListener("activate", e => {
  // nur eigene Vorräte löschen: andere Seiten unter derselben Adresse teilen sich den Speicher
  e.waitUntil(caches.keys().then(all => Promise.all(all.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n)))));
});

// Eine neue Fassung wartet, bis das Spiel geschlossen ist oder der Knopf „Update laden“ sie ruft (pwa.ts).
// Der alte deutsche Name muss bleiben: Die Seite, die eine neue Fassung ruft, ist immer noch die vorherige.
self.addEventListener("message", e => { if (e.data === "activate" || e.data === "uebernehmen") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url), base = new URL("./", self.location.href).href;
  if (e.request.method !== "GET" || !url.href.startsWith(base)) return;
  const file = url.origin + url.pathname;
  const wanted = file === base + "index.html" ? base : file;
  e.respondWith(caches.open(CACHE).then(v => v.match(wanted)).then(r => r || fetch(e.request)));
});
