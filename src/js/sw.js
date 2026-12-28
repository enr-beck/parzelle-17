"use strict";
/* Service Worker: legt das ganze Spiel im Gerät ab, damit es ohne Netz startet.
   __FASSUNG__ und __DATEIEN__ setzt werkzeuge/bauen.js ein. So bekommt jede Fassung
   ihren eigenen Vorrat, und alte und neue Dateien mischen sich nie. */
const PRAEFIX = "parzelle17-", VORRAT = PRAEFIX + __FASSUNG__;
const DATEIEN = __DATEIEN__;

self.addEventListener("install", e => {
  // am Zwischenspeicher des Browsers vorbei, sonst landen alte Dateien in der neuen Fassung
  e.waitUntil(caches.open(VORRAT).then(v => v.addAll(DATEIEN.map(d => new Request(d, { cache: "reload" })))));
});

self.addEventListener("activate", e => {
  // nur eigene Vorräte löschen: andere Seiten unter derselben Adresse teilen sich den Speicher
  e.waitUntil(caches.keys().then(alle => Promise.all(alle.filter(n => n.startsWith(PRAEFIX) && n !== VORRAT).map(n => caches.delete(n)))));
});

// Eine neue Fassung wartet, bis das Spiel geschlossen ist oder der Knopf „Neue Fassung“ sie ruft (pwa.js)
self.addEventListener("message", e => { if (e.data === "uebernehmen") self.skipWaiting(); });

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url), basis = new URL("./", self.location).href;
  if (e.request.method !== "GET" || !url.href.startsWith(basis)) return;
  const datei = url.origin + url.pathname;
  const gesucht = datei === basis + "index.html" ? basis : datei;
  e.respondWith(caches.open(VORRAT).then(v => v.match(gesucht)).then(r => r || fetch(e.request)));
});
