/* Vicino Service Worker: macht die App offline nutzbar */
const CACHE = "vicino-v7";
const ASSETS = ["./", "index.html", "config.js", "manifest.webmanifest", "vendor/supabase.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/apple-touch-icon-152.png", "icons/apple-touch-icon-167.png",
  "rechtliches/impressum.html", "rechtliches/datenschutz.html", "rechtliches/nutzungsbedingungen.html", "rechtliches/konto-loeschen.html"];
const LIB = "cdn.jsdelivr.net";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
function netFirst(r, key) {
  return fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(key || r, c)); } return res; })
    .catch(() => caches.match(key || r).then(m => m || caches.match("index.html")));
}
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.host === LIB) { // Supabase-Bibliothek: einmal laden, dann aus dem Speicher
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; })));
    return;
  }
  if (u.origin !== location.origin) return; // Server-Anfragen nie zwischenspeichern
  if (r.mode === "navigate") { const app = u.pathname.endsWith("/") || u.pathname.endsWith("/index.html"); e.respondWith(app ? netFirst(r, "index.html") : netFirst(r)); return; }
  if (u.pathname.endsWith("/config.js")) { e.respondWith(netFirst(r)); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
    return res;
  })));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});
