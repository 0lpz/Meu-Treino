/* Meu Treino: deixa o app abrir mesmo sem internet.
   - A página e os ícones: busca na rede primeiro e guarda; sem rede, usa a cópia guardada.
   - Fotos dos exercícios: usa a cópia guardada e atualiza por trás.
   - O banco (Supabase) nunca passa por aqui: os dados são do app, não do cache. */
const CACHE = "meu-treino-v13";
const BASE = ["./", "index.html", "manifest.webmanifest", "fonts/archivo.woff2", "img/icone.svg", "img/icone-192.png", "img/icone-180.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.includes("/rest/v1/")) return;
  const mesmoSite = url.origin === self.location.origin;
  const fonte = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (!mesmoSite && !fonte) return;

  const guardada = /\/img\/ex\//.test(url.pathname) || fonte;
  if (guardada) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      const rede = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || rede;
    }));
    return;
  }
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
