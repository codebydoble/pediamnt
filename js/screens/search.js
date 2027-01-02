import { DataStore } from "../data-store.js"
import { Router } from "../router.js"
import { sanitizeQuery, escapeHtml, emptyStateHtml, loadingStateHtml } from "../utils.js"

/**
 * Global search results: fármacos + patologías/síntomas.
 */
export const ScreenSearch = (() => {
  async function render(root, params) {
    const screen = document.createElement("div")
    screen.className = "screen"
    const initialQ = sanitizeQuery(params?.query || params?.q || "")

    screen.innerHTML = `
      <button type="button" class="back-btn" id="back">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        Inicio
      </button>
      <h1 class="screen-title">Resultados de búsqueda</h1>
      <p class="screen-sub">Fármacos y síntomas/patologías que coinciden con tu consulta.</p>
      <form role="search" id="global-search-bar" class="searchbar" action="#" method="get">
        <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
          <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
          <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/>
          <path d="M21 21l-6 -6"/>
        </svg>
        <label class="searchbar-label" for="global-search-input">
          <span class="visually-hidden">Buscar fármaco o síntoma</span>
          <input type="search" id="global-search-input" name="q"
            placeholder="Fármaco o síntoma..." autocomplete="off"
            enterkeyhint="search" maxlength="80" value="${escapeHtml(initialQ)}">
        </label>
        <button type="submit" class="searchbar-button" aria-label="Buscar">
          <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            aria-hidden="true" focusable="false">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/>
          </svg>
          <span class="visually-hidden">Buscar</span>
        </button>
      </form>
      <div id="global-results">${loadingStateHtml("Buscando…")}</div>
    `
    root.appendChild(screen)

    screen.querySelector("#back").addEventListener("click", () => Router.go("home"))

    const input = screen.querySelector("#global-search-input")
    const results = screen.querySelector("#global-results")
    const form = screen.querySelector("#global-search-bar")

    function draw(query) {
      const q = sanitizeQuery(query)
      if (!q) {
        results.innerHTML = emptyStateHtml("Escribe un término para buscar en fármacos y síntomas.")
        return
      }
      const { drugs, pathologies } = DataStore.searchGlobal(q)
      if (drugs.length === 0 && pathologies.length === 0) {
        results.innerHTML = emptyStateHtml("Sin resultados. Prueba otro término o busca por edad.")
        return
      }

      let html = ""
      if (drugs.length) {
        html += `<h2 class="detail-label">Fármacos (${drugs.length})</h2>`
        html += drugs
          .map(
            (d) => `
          <button type="button" class="card card-drug" data-kind="drug" data-no="${escapeHtml(d.no)}">
            <div class="card-title">${escapeHtml(d.conventional)}</div>
            <p class="card-sub">${escapeHtml(d.natural)}</p>
            <div class="card-foot"><span class="tag tag-generic">${escapeHtml(d.unit)}</span></div>
          </button>`,
          )
          .join("")
      }
      if (pathologies.length) {
        html += `<h2 class="detail-label" style="margin-top:1rem">Síntomas / sistemas (${pathologies.length})</h2>`
        html += pathologies
          .map(
            (h) => `
          <button type="button" class="card" data-kind="system" data-key="${escapeHtml(h.systemKey)}">
            <div class="card-title">${escapeHtml(h.systemLabel)}</div>
            <p class="card-sub">${escapeHtml(h.line)}</p>
          </button>`,
          )
          .join("")
      }
      results.innerHTML = html
      results.querySelectorAll("[data-kind]").forEach((c) => {
        c.addEventListener("click", () => {
          if (c.dataset.kind === "drug") {
            Router.go("detail", { type: "drug", no: c.dataset.no, fromTab: "home" })
          } else {
            Router.go("detail", { type: "system", key: c.dataset.key, fromTab: "pathology" })
          }
        })
      })
    }

    try {
      await DataStore.load()
      draw(initialQ)
    } catch {
      results.innerHTML = emptyStateHtml("Error cargando datos. Intenta de nuevo.")
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault()
      const q = sanitizeQuery(input.value)
      Router.go("search", { query: q, q })
    })
  }

  return { render }
})()
