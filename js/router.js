import { ScreenHome } from "./screens/home.js"
import { ScreenDrugSearch } from "./screens/drug-search.js"
import { ScreenPathology } from "./screens/pathology.js"
import { ScreenAge } from "./screens/age.js"
import { ScreenAcupuncture } from "./screens/acupuncture.js"
import { ScreenDetail } from "./screens/detail.js"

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
  }

  function go(route, p = {}) {
    current = route
    params = p
    render()
    updateTabbar()
    window.scrollTo(0, 0)
  }

  function render() {
    const root = el()
    if (!root) return
    root.innerHTML = ""
    const run = screens[current]
    if (run) run()
  }

  function updateTabbar() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active =
        btn.dataset.route === current ||
        (current === "detail" && btn.dataset.route === params.fromTab)
      btn.classList.toggle("active", active)
      if (active) btn.setAttribute("aria-current", "page")
      else btn.removeAttribute("aria-current")
    })
  }

  return { go, updateTabbar }
})()
