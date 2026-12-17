"use strict";
/* APEX NEXUS PWA — cache shell saja. Data Supabase/API tidak pernah di-cache.
   v82: semua modul masuk SHELL berpenanda ?v=81 agar modul lama tidak
   tersaji dari cache HTTP/SW; fetch shell selalu revalidasi jaringan. */
var CACHE = "apex-nexus-shell-v82";
var V = "?v=81";
var SHELL = ["./", "index.html", "manifest.webmanifest",
  "icon.svg", "icon-192.png", "icon-512.png",
  "mesin-langsung.js" + V,
  "modul/fase1.js" + V, "modul/fase2.js" + V, "modul/fase3.js" + V,
  "modul/sinkron-mesin.js" + V,
  "modul/apex-cad.js" + V,
  "modul/mesin-design.js" + V, "modul/mesin-animasi.js" + V,
  "modul/mesin-pemindai.js" + V, "modul/mesin-chatbot.js" + V,
  "modul/mesin-appbuilder.js" + V, "modul/mesin-studio.js" + V,
  "modul/mesin-backsound.js" + V, "modul/mesin-injection.js" + V,
  "modul/mesin-induk.js" + V];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(SHELL.map(function (u) {
        return fetch(u, { cache: "reload" }).then(function (res) {
          if (res && res.ok) return cache.put(u, res);
        }).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var url = new URL(event.request.url);
  /* API / data: selalu jaringan, jangan cache. */
  if (url.hostname.endsWith(".supabase.co") || event.request.method !== "GET") return;
  if (url.origin !== self.location.origin) return;
  /* Shell/modul: revalidasi jaringan dulu (no-cache = abaikan cache HTTP
     lama), cache SW hanya cadangan offline. */
  event.respondWith(
    fetch(event.request, { cache: "no-cache" }).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(event.request, { ignoreSearch: true });
    })
  );
});
