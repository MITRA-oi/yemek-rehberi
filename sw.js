// Yalnız şifreli sayfayı saklar: önce ağ; 3 sn içinde gelmezse ya da ağ yoksa önbellek.
const AD = 'yemek-v1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || e.request.mode !== 'navigate' || u.origin !== self.location.origin) return
  const anahtar = u.origin + u.pathname
  const ag = fetch(e.request, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(AD)).put(anahtar, r.clone())
    return r
  })
  e.waitUntil(ag.catch(() => {}))  // geç gelen yanıt da önbelleğe yazılır
  const bellek = () => caches.match(anahtar)
  const sure = new Promise(c => setTimeout(c, 3000)).then(bellek)
  e.respondWith(Promise.race([ag.catch(() => bellek().then(r => r || Response.error())), sure.then(r => r || ag)]))
})
