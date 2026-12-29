// Merkt sich die grossen Spieldateien auf dem Geraet: der zweite Start braucht kaum Netz.
// Nur Dateien mit ?v=<Fassung> werden gemerkt. Seiten kommen immer frisch aus dem Netz.
const LAGER = "marseille-3d", GUELTIG = ["index.js?v=83650374", "index.wasm?v=83650374", "index.pck?v=83650374", "ep2.pck?v=a0a020f2", "ep3.pck?v=87dd60bf", "ep4.pck?v=a6bb9141"];
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  const c = await caches.open(LAGER);
  for (const q of await c.keys()) if (q.url.startsWith(self.registration.scope) && !GUELTIG.includes(q.url.slice(self.registration.scope.length))) await c.delete(q);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const name = e.request.url.slice(self.registration.scope.length);
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope) || !GUELTIG.includes(name)) return;
  e.respondWith((async () => {
    const c = await caches.open(LAGER).catch(() => null), da = c && await c.match(e.request);
    if (da) return da;
    const a = await fetch(e.request);
    if (c && a.ok) e.waitUntil(c.put(e.request, a.clone()).catch(() => {}));
    return a;
  })());
});
