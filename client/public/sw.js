/* Frontier Ledger service worker: works offline after the first visit.
   Bump CACHE when you change any file so installed copies update. */
const CACHE = "frontier-ledger-mern-v82";
const FONTS = "frontier-ledger-fonts-v1";
const ASSETS = [
  "/",
  "/ledger-engine.js",
  "/manifest.webmanifest",
  "/icons/favicon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/gta6-logo.svg",
  "/bond-logo.svg",
  "/characters/arthur-morgan.webp",
  "/characters/dutch-van-der-linde.webp",
  "/characters/hosea-matthews.webp",
  "/characters/micah-bell.webp",
  "/characters/charles-smith.webp",
  "/characters/sadie-adler.webp",
  "/characters/javier-escuella.webp",
  "/characters/uncle.webp",
  "/characters/miss-grimshaw.webp",
  "/characters/lenny-summers.webp",
  "/characters/abigail-marston.webp",
  "/characters/john-marston.webp",
  "/characters/pearson.webp",
  "/characters/jack-marston.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Google Fonts: serve the cached copy at once and refresh it in the background.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open(FONTS).then((cache) =>
        cache.match(req).then((hit) => {
          const net = fetch(req).then((res) => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }).catch(() => hit || Response.error());
          return hit || net;
        })
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return; // never cache API calls

  // Pages: try the network, fall back to the cached app shell.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("/", copy));
        return res;
      }).catch(() => caches.match("/"))
    );
    return;
  }

  // The tracker script is not fingerprinted, so always try the network first (cached copy is the offline fallback).
  if (url.pathname === "/ledger-engine.js") {
    event.respondWith(
      fetch(req, { cache: "no-cache" }).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // Everything else from this site: cache first.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }))
  );
});
