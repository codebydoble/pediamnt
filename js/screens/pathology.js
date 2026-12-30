import { DataStore } from "../data-store.js"
import { Router } from "../router.js"
import { escapeHtml, debounce, sanitizeQuery } from "../utils.js"

export const ScreenPathology = (() => {
  async function render(root) {
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      <button class="back-btn" id="back"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>Inicio</button>
      <h1 class="screen-title">Patologías por sistema</h1>
      <p class="screen-sub">Fitoterapia, terapia floral y otras modalidades según sistema del cuerpo.</p>
      <form role="search" id="path-search-bar" class="searchbar" action="#" method="get">
        <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
         viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/>
            <path d="M21 21l-6 -6"/>
        </svg>
        <label class="searchbar-label" for="path-search">
      <span class="visually-hidden">Buscar patologías por fitoterapia, terapia floral y otras modalidades según sistema del cuerpo</span>
      <input
        type="search"
        id="path-search"
        name="path-query"
        placeholder="Ej: Prurito, Diarrea, Ansiedad..."
        autocomplete="off"
        enterkeyhint="search"
        maxlength="80"
      >
    </label>
    <button type="submit" id="path-search-submit" class="searchbar-button"
            aria-label="Buscar">
      <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
           fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M5 12l14 0"/>
        <path d="M13 18l6 -6"/>
        <path d="M13 6l6 6"/>
      </svg>
      <span class="visually-hidden">Buscar</span>
    </button>
  </form>
      <div id="path-results"></div>
      <div id="sys-list"></div>
    `
    root.appendChild(screen)
    screen.querySelector("#back").addEventListener("click", () => Router.go("home"))

    const pathForm = screen.querySelector("#path-search-bar")
    const input = screen.querySelector("#path-search")
    const results = screen.querySelector("#path-results")
    const sysList = screen.querySelector("#sys-list")
    const TAG_LABEL = { phyto: "Fitoterapia", acu: "Acupuntura", homeo: "Homeopatía", api: "Apiterapia" }

    function drawSystems() {
      sysList.innerHTML = DataStore.allPathologySystems()
        .map(
          (s) => `
        <div class="card" data-key="${s.key}">
          <div class="card-title">${escapeHtml(s.label)}</div>
          <p class="card-sub">Ver tratamientos según patología para este sistema.</p>
          <div class="card-foot"><span class="tag tag-${s.tag}">${TAG_LABEL[s.tag]}</span></div>
        </div>
      `,
        )
        .join("")
      sysList.querySelectorAll("[data-key]").forEach((c) => {
        c.addEventListener("click", () => Router.go("detail", { type: "system", key: c.dataset.key, fromTab: "pathology" }))
      })
    }

    function drawPath(query) {
      if (!query) {
        results.innerHTML = ""
        sysList.style.display = ""
        return
      }
      sysList.style.display = "none"
      const hits = DataStore.searchPathologies(query)
      if (hits.length === 0) {
        results.innerHTML = `<div class="empty-state">Error cargando datos. Intenta nuevamente.</div>`
        return
      }
      results.innerHTML = hits
        .slice(0, 25)
        .map(
          (h) => `
          <div class="card" data-key="${h.systemKey}">
            <div class="card-title">${escapeHtml(h.systemLabel)}</div>
            <p class="card-sub">${escapeHtml(h.line)}</p>
          </div>
        `,
        )
        .join("")
      results.querySelectorAll("[data-key]").forEach((c) => {
        c.addEventListener("click", () => Router.go("detail", { type: "system", key: c.dataset.key, fromTab: "pathology" }))
      })
    }

    const drawDebounced = debounce((raw) => {
      drawPath(sanitizeQuery(raw))
    }, 200)

    try {
      await DataStore.load()
      drawSystems()
    } catch {
      results.innerHTML = `<div class="empty-state">Error cargando datos. Intenta nuevamente.</div>`
    }

    pathForm.addEventListener("submit", (e) => {
      e.preventDefault()
      drawPath(sanitizeQuery(input.value))
    })

    input.addEventListener("input", () => {
      drawDebounced(input.value)
    })
  }

  return { render }
})()
