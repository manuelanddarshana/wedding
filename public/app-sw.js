// Service worker for the guest app (/wedding/app/).
//
// Goal: guests always get the latest pushed version when online, and the
// last-seen version when offline. So pages are fetched network-first (with
// a timeout for slow mobile connections); hashed build assets, which never
// change under the same name, are served cache-first.
//
// Bump CACHE only if the caching logic itself changes; content updates
// need no change here.
const CACHE = 'dm-guest-app-v1'
const BASE = '/wedding/'
const START = BASE + 'app/'
const NETWORK_TIMEOUT_MS = 4000

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(precacheStartPage())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      await self.clients.claim()
    })(),
  )
})

// Cache the app page plus every build asset it references, so the app
// opens offline right after the first visit.
async function precacheStartPage() {
  const cache = await caches.open(CACHE)
  const res = await fetch(START, { cache: 'no-store' })
  if (!res.ok) return
  const html = await res.clone().text()
  await cache.put(START, res)
  const assets = new Set(
    [...html.matchAll(/(?:href|src)="(\/wedding\/[^"]+)"/g)].map((m) => m[1]),
  )
  await Promise.all([...assets].map((url) => cache.add(url).catch(() => {})))
}

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)

  if (url.origin === self.location.origin && url.pathname.startsWith(BASE)) {
    if (url.pathname.startsWith(BASE + 'assets/')) {
      event.respondWith(cacheFirst(req))
    } else {
      event.respondWith(networkFirst(req))
    }
  } else if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    event.respondWith(cacheFirst(req))
  }
})

async function cacheFirst(req) {
  const cached = await caches.match(req)
  if (cached) return cached
  const res = await fetch(req)
  if (res.ok || res.type === 'opaque') {
    const cache = await caches.open(CACHE)
    cache.put(req, res.clone())
  }
  return res
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE)
  const network = fetch(req).then((res) => {
    if (res.ok && res.type === 'basic') cache.put(req, res.clone())
    return res
  })
  const timeout = new Promise((resolve) =>
    setTimeout(() => resolve(null), NETWORK_TIMEOUT_MS),
  )
  try {
    const res = await Promise.race([network, timeout])
    if (res) return res
  } catch {
    // offline: fall through to the cache
  }
  const cached =
    (await cache.match(req, { ignoreSearch: true })) ||
    (req.mode === 'navigate' && (await cache.match(START)))
  // Timed out and nothing cached: keep waiting for the network after all.
  return cached || network
}
