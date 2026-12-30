const CACHE_NAME = "mnt-pediatrica-v1"
const ASSETS = [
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
  "./manifest.json",
]

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)))
  self.skipWaiting()
})

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))))
  self.clients.claim()
})

self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)))
})
