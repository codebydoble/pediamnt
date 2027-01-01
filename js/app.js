import { Router } from "./router.js"
import { DataStore } from "./data-store.js"

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => Router.go(btn.dataset.route))
  })

  // Preload data at boot (screens still call load(); it's idempotent)
  DataStore.load().catch((err) => console.warn("[PediaMNT] data preload failed", err))

  Router.start()

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {})
  }
})
