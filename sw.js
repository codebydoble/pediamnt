const CACHE_NAME = "mnt-pediatrica-v4"

const SHELL = [
  "./",
  "./index.html",
  "./css/app.css",
  "./js/app.js",
  "./js/utils.js",
  "./js/router.js",
  "./js/data-store.js",
  "./js/screens/home.js",
  "./js/screens/drug-search.js",
  "./js/screens/pathology.js",
  "./js/screens/age.js",
  "./js/screens/acupuncture.js",
  "./js/screens/detail.js",
  "./js/screens/search.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
]

const DATA = [
  "./data/drugs.json",
  "./data/modality_grid.json",
  "./data/contraindications.json",
  "./data/acupoints.json",
  "./data/pathologies.json",
  "./data/prevention.json",
  "./data/frutoterapia.json",
  "./data/ozonoterapia.json",
  "./data/ear_microsystem.json",
  "./data/hand_microsystem.json",
  "./data/references.json",
  "./data/credits.json",
]

async function cacheAllSettled(cache, urls) {
  await Promise.all(
    urls.map((url) =>
      cache.add(url).catch((err) => {
        console.warn("[sw] skip cache", url, err)
      }),
    ),
  )
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME)
      await cacheAllSettled(cache, [...SHELL, ...DATA])
      self.skipWaiting()
    })(),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      self.clients.claim()
    })(),
  )
})

function isDataRequest(url) {
  return url.pathname.includes("/data/") && url.pathname.endsWith(".json")
}

self.addEventListener("fetch", (event) => {
  const req = event.request
  if (req.method !== "GET") return

  const url = new URL(req.url)

  // JSON data: network-first, fallback cache (fresher clinical content)
  if (isDataRequest(url)) {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req)
          if (fresh && fresh.ok) {
            const cache = await caches.open(CACHE_NAME)
            cache.put(req, fresh.clone())
          }
          return fresh
        } catch {
          const cached = await caches.match(req)
          if (cached) return cached
          throw new Error("offline and uncached")
        }
      })(),
    )
    return
  }

  // App shell: cache-first
  event.respondWith(
    (async () => {
      const cached = await caches.match(req)
      if (cached) return cached
      try {
        const fresh = await fetch(req)
        if (fresh && fresh.ok && url.origin === self.location.origin) {
          const cache = await caches.open(CACHE_NAME)
          cache.put(req, fresh.clone())
        }
        return fresh
      } catch {
        if (req.mode === "navigate") {
          return caches.match("./index.html")
        }
        throw new Error("network fail")
      }
    })(),
  )
})
