importScripts("./version.js");
const PREFIX = `chabudai-dopaa:${self.registration.scope}:`;
const CACHE = PREFIX + globalThis.CHABUDAI_VERSION;
const entry = new URL("./index.html", self.registration.scope).href;
const files = [
  "./index.html", "./style.css", "./app.js", "./rules.js", "./art.js", "./manifest.webmanifest",
  "./version.js", "./drawing.js", "./encounter-art.js",
  "./assets/chabudai-ready.png", "./assets/chabudai-side.png",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png",
].map(path => new URL(path, self.registration.scope).href);
const cachedAssets = new Set(files);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(files.map(url => new Request(url, { cache: "reload" })))));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  if (request.mode === "navigate" && [self.registration.scope, entry].includes(url.origin + url.pathname)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(entry)) ?? fetch(request)));
  } else if (cachedAssets.has(request.url)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) ?? fetch(request)));
  }
});
