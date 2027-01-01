import { DataStore } from "../data-store.js"
import { Router } from "../router.js"
import { sanitizeQuery, escapeHtml, debounce, emptyStateHtml, loadingStateHtml } from "../utils.js"

export const ScreenDrugSearch = (() => {
  async function render(root, params) {
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      <button class="back-btn" id="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Inicio</button>
      <h1 class="screen-title">Equivalencias farmacológicas</h1>
      <p class="screen-sub">60 medicamentos convencionales con su alternativa natural.</p>
      <form role="search" id="drug-search-bar" class="searchbar" action="#" method="get">
        <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
         viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/>
            <path d="M21 21l-6 -6"/>
        </svg>
        <label class="searchbar-label" for="drug-input">
      <span class="visually-hidden">Buscar medicamento o equivalente natural</span>
      <input
        type="search"
        id="drug-input"
        name="drug-query"
        placeholder="Buscar Diazepam, Aspirina..."
        autocomplete="off"
        enterkeyhint="search"
        maxlength="80"
      >
    </label>
    <button type="submit" id="drug-search-submit" class="searchbar-button"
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
      <div id="drug-results" role="list"></div>
    `
    root.appendChild(screen)

    screen.querySelector("#back").addEventListener("click", () => Router.go("home"))

    const searchForm = screen.querySelector("#drug-search-bar")
    const input = screen.querySelector("#drug-input")
    const results = screen.querySelector("#drug-results")

    function draw(query) {
      const list = DataStore.searchDrugs(query)
      if (list.length === 0) {
        results.innerHTML = emptyStateHtml("Sin resultados. Prueba otro término.")
        return
      }
      results.innerHTML = list
        .map(
          (d) => `
        <button type="button" class="card card-drug" data-no="${escapeHtml(d.no)}" role="listitem">
          <div class="card-title">${escapeHtml(d.conventional)}</div>
          <p class="card-sub">${escapeHtml(d.natural)}</p>
          <div class="card-foot"><span class="tag tag-generic">${escapeHtml(d.unit)}</span></div>
        </button>
      `,
        )
        .join("")
      results.querySelectorAll("[data-no]").forEach((c) => {
        c.addEventListener("click", () =>
          Router.go("detail", { type: "drug", no: c.dataset.no, fromTab: "drug" }),
        )
      })
    }

    // Una sola instancia de debounce — reutilizada en cada input
    const drawDebounced = debounce((raw) => {
      draw(sanitizeQuery(raw))
    }, 200)

    results.innerHTML = loadingStateHtml("Cargando fármacos…")
    try {
      await DataStore.load()
      const initial = sanitizeQuery(params?.query)
      if (initial) input.value = initial
      draw(initial)
    } catch {
      results.innerHTML = emptyStateHtml("Error cargando datos. Intenta nuevamente.")
    }

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault()
      draw(sanitizeQuery(input.value))
    })

    input.addEventListener("input", () => {
      drawDebounced(input.value)
    })
  }

  return { render }
})()
