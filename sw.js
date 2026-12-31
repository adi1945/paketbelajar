// Jaringan dulu supaya harga dan QRIS selalu terbaru; cache hanya dipakai saat offline.
const C = "paket-tka-v1";
const FILE = ["./", "index.html", "bayar.html", "qris.png", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(C).then(c => c.addAll(FILE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("paket-tka-") && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(j => {
    if (j.ok) { const s = j.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, s))); }
    return j;
  }).catch(() => caches.match(r, {ignoreSearch: true}).then(h => h || Response.error())));
});
