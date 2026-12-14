const prefix = 'memopop-shell-'
const version = prefix + '2'
const root = self.registration.scope
const assets = ['./','manifest.webmanifest','icon-192.png','icon-512.png','maskable.png','apple-touch-icon.png']
  .map(path => new URL(path, root).href)

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(assets.map(url => new Request(url, {cache:'reload'})))))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== version) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.searchParams.has('release-check')) return
  url.search = ''
  if (url.href === root + 'index.html') url.href = root
  if (!assets.includes(url.href)) return
  event.respondWith((async () => {
    const cache = await caches.open(version)
    const saved = await cache.match(url.href)
    if (saved && url.href !== root) return saved
    try {
      const response = await fetch(request, {cache:'no-cache'})
      if (!response.ok || response.redirected) return saved || response
      try { await cache.put(url.href, response.clone()) } catch {}
      return response
    } catch (error) {
      if (saved) return saved
      throw error
    }
  })())
})

self.addEventListener('message', event => {
  if (event.data === 'activate') event.waitUntil(self.skipWaiting())
})
