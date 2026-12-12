const CACHE_NAME = "digitalquintino-static-v6";
const APP_FILES = [
  "./",
  "./index.html",
  "./vitrine.html",
  "./privacy.html",
  "./terms.html",
  "./videos.html",
  "./testimonials.html",
  "./styles.css",
  "./catalog.js",
  "./app.js",
  "./vitrine.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./assets/L3eAjgtbKhYLzuwAswTCLK.jpg",
  "./assets/gAfLxqJ8adAJxQp92jYrC3.jpg"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(async () => (await caches.match(request)) || caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
    return response;
  })));
});
