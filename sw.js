const CACHE_NAME = "ashu-campus-v5";
const APP_SHELL = [
  "/ashu-campus/",
  "/ashu-campus/index.html",
  "/ashu-campus/maintenance.html",
  "/ashu-campus/manifest.json",
  "/ashu-campus/assets/living-themes.css",
  "/ashu-campus/assets/living-themes.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Always ask the network for page navigations and HTML.
  // Never serve a stale homepage or maintenance switch from cache.
  if (request.mode === "navigate" ||
      (request.headers.get("accept") || "").includes("text/html")) {
    event.respondWith(fetch(new Request(request, { cache: "no-store" })));
    return;
  }

  // Other static assets remain network-first, with cache fallback offline.
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      return cached || Response.error();
    }
  })());
});
