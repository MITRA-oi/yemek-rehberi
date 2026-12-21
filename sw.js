// Yalnız şifreli sayfayı saklar: önce ağ, ağ yoksa önbellek.
const AD = 'yemek-v1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || e.request.mode !== 'navigate' || u.origin !== self.location.origin) return
  const anahtar = u.origin + u.pathname
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const kopya = r.clone(); e.waitUntil(caches.open(AD).then(c => c.put(anahtar, kopya))) }
    return r
  }).catch(() => caches.match(anahtar).then(r => r || Response.error())))
})
