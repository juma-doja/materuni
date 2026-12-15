const VERSION = "materuni-pwa-v1";
const SHELL = `${VERSION}-shell`;
const RUNTIME = `${VERSION}-runtime`;
const PRECACHE = [
  "/",
  "/offline.html",
  "/materuni-app-192.png",
  "/materuni-app-512.png",
  "/materuni-app-maskable-512.png",
  "/materuni-app-apple.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL).then((cache) => cache.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("materuni-pwa-") && key !== SHELL && key !== RUNTIME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            event.waitUntil(caches.open(SHELL).then((cache) => cache.put(request, copy)));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("/")) || (await caches.match("/offline.html")),
      ),
    );
    return;
  }

  if (!["image", "script", "style", "font"].includes(request.destination)) return;
  if (/\.(mp4|webm|mov|m3u8|pbf|mvt)(?:$|\?)/i.test(url.pathname)) return;

  event.respondWith(
    caches.open(RUNTIME).then(async (cache) => {
      const cached = await cache.match(request);
      const network = fetch(request).then(async (response) => {
        const length = Number(response.headers.get("content-length") || 0);
        if (response.ok && (!length || length <= 5 * 1024 * 1024)) {
          await cache.put(request, response.clone());
          const keys = await cache.keys();
          if (keys.length > 60) await cache.delete(keys[0]);
        }
        return response;
      });
      return cached || network.catch(() => Response.error());
    }),
  );
});
