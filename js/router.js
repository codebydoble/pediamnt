import { ScreenHome } from "./screens/home.js"
import { ScreenDrugSearch } from "./screens/drug-search.js"
import { ScreenPathology } from "./screens/pathology.js"
import { ScreenAge } from "./screens/age.js"
import { ScreenAcupuncture } from "./screens/acupuncture.js"
import { ScreenDetail } from "./screens/detail.js"
import { ScreenSearch } from "./screens/search.js"

/**
 * Hash router — location.hash is the source of truth.
 * Format: #/route?key=value  (query also accepted as q)
 * State machine: hashchange | start → parse → render → tabbar
 */
export const Router = (() => {
  let current = "home"
  let params = {}

  const el = () => document.getElementById("app")

  const screens = {
    home: () => ScreenHome.render(el()),
    drug: () => ScreenDrugSearch.render(el(), params),
    pathology: () => ScreenPathology.render(el(), params),
    age: () => ScreenAge.render(el(), params),
    acupuncture: () => ScreenAcupuncture.render(el(), params),
    detail: () => ScreenDetail.render(el(), params),
    search: () => ScreenSearch.render(el(), params),
  }

  function encodeParams(p) {
    const q = new URLSearchParams()
    Object.entries(p || {}).forEach(([k, v]) => {
      if (v != null && v !== "") q.set(k, String(v))
    })
    const s = q.toString()
    return s ? `?${s}` : ""
  }

  function parseHash() {
    const raw = (window.location.hash || "#/home").replace(/^#\/?/, "")
    const [pathPart, queryPart] = raw.split("?")
    const route = (pathPart || "home").replace(/\/$/, "") || "home"
    const p = {}
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((v, k) => {
        p[k] = v
      })
    }
    if (p.q && !p.query) p.query = p.q
    if (p.query && !p.q) p.q = p.query
    return { route: screens[route] ? route : "home", params: screens[route] ? p : {} }
  }

  function hashFor(route, p = {}) {
    const flat = { ...p }
    if (flat.query && !flat.q) flat.q = flat.query
    return `#/${route}${encodeParams(flat)}`
  }

  function renderFromState() {
    const root = el()
    if (!root) return
    root.innerHTML = ""
    const run = screens[current]
    if (run) run()
    updateTabbar()
    window.scrollTo(0, 0)
  }

  function applyFromHash() {
    const { route, params: p } = parseHash()
    current = route
    params = p
    renderFromState()
  }

  /** Navigate: only mutates hash; hashchange performs render (single pass). */
  function go(route, p = {}) {
    if (!screens[route]) route = "home"
    const next = hashFor(route, p)
    if (window.location.hash === next) {
      // same URL — still re-render (e.g. refresh list)
      current = route
      params = { ...p }
      if (params.q && !params.query) params.query = params.q
      renderFromState()
      return
    }
    window.location.hash = next
  }

  function updateTabbar() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const route = btn.dataset.route
      let active = route === current
      if (current === "detail" && params.fromTab) active = route === params.fromTab
      if (current === "search") active = route === "home"
      btn.classList.toggle("active", !!active)
      if (active) btn.setAttribute("aria-current", "page")
      else btn.removeAttribute("aria-current")
    })
  }

  function start() {
    window.addEventListener("hashchange", applyFromHash)
    if (!window.location.hash || window.location.hash === "#") {
      window.location.hash = "#/home"
      // hashchange will fire; if not (same), apply manually
    }
    applyFromHash()
  }

  return { go, start, updateTabbar, parseHash }
})()
