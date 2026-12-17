"use strict";
/* APEX NEXUS PWA — cache shell saja. Data Supabase/API tidak pernah di-cache. */
var CACHE = "apex-nexus-shell-v79";
var SHELL = ["./", "index.html", "mesin-langsung.js", "modul/fase1.js", "modul/fase2.js", "modul/fase3.js", "manifest.webmanifest",
  "icon.svg", "icon-192.png", "icon-512.png"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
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
  /* Shell: jaringan dulu agar update cepat sampai, cache sebagai cadangan. */
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      var network = fetch(event.request).then(function (res) {
        if (res && res.ok && url.origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return network.then(function (res) {
        return res && res.ok ? res : cached;
      }).catch(function () { return cached; });
    })
  );
});
