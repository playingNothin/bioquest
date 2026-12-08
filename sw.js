/* BioQuest — Service Worker: cache do app shell para uso offline.
 * Assets estáticos e relativos ao escopo (funciona em GitHub Pages /<repo>/). */
var CACHE = "bioquest-v5";
var PRECACHE = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/questions.js",
  "./js/engine.js",
  "./js/tests.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function (cached) {
      var network = fetch(e.request).then(function (res) {
        if (res && res.status === 200 && new URL(e.request.url).origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      // cache-first com atualização em segundo plano
      return cached || network;
    })
  );
});
