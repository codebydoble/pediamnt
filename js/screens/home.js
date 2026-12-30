import { Router } from "../router.js"
import { sanitizeQuery } from "../utils.js"

export const ScreenHome = (() => {
  function render(root) {
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
    <main class="main-content"> 
        <article class="main-content__search">
            <h2 class="screen-sub">Modalidades de Medicina Natural y Tradicional. Consulta por fármaco, síntoma o edad.</h2>
        <form role="search" id="home-search-bar" class="searchbar" action="#" method="get">
        <svg class="searchbar-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
         viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
            <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/>
            <path d="M21 21l-6 -6"/>
        </svg>
        <label class="searchbar-label" for="home-search-input">
      <span class="visually-hidden">Buscar por fármaco...</span>
      <input
        type="search"
        id="home-search-input"
        name="search-query"
        placeholder="Buscar por fármaco..."
        autocomplete="off"
        enterkeyhint="search"
        maxlength="80"
      >
    </label>
    <button type="submit" id="home-search-submit" class="searchbar-button"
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
</article>

        <div class="entry-grid">
            <button class="entry-card" data-go="drug">
                <svg viewBox="0 0 24 24" stroke="var(--c-phyto)" aria-hidden="true">
                    <path d="M6 3h12v4a4 4 0 0 1-4 4h-1v3h3v7H8v-7h3v-3H10a4 4 0 0 1-4-4z" />
                </svg>
                <span class="entry-label">Por fármaco</span>
                <span class="entry-hint">Equivalente natural de un medicamento convencional</span>
            </button>
            <button class="entry-card" data-go="pathology">
                <svg viewBox="0 0 24 24" stroke="var(--c-homeo)" aria-hidden="true">
                    <path
                        d="M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1-.5-1.5-.5-2.5 2 1 3.5 3.5 3.5 6a5 5 0 0 1-10 0c0-4 3-6 5-10.5z" />
                </svg>
                <span class="entry-label">Por síntoma</span>
                <span class="entry-hint">Tratamientos por sistema del cuerpo</span>
            </button>
            <button class="entry-card wide" data-go="age">
                <svg viewBox="0 0 24 24" stroke="var(--c-api)" aria-hidden="true">
                    <circle cx="12" cy="8" r="3.2" />
                    <path d="M5 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5" />
                </svg>
                <div>
                    <span class="entry-label">Por edad</span>
                    <span class="entry-hint">Modalidades permitidas según franja etaria</span>
                </div>
            </button>
        </div>

        <hr class="section-divider">

        <section class="main-content__access">
            <h2 class="detail-label">Acceso rápido</h2>
            <article class="card" data-go="acupuncture">
                <h3 class="card-title">Puntos de acupuntura y microsistemas</h3>
                <p class="card-sub">18 puntos de urgencia, microsistema auricular y de la mano.</p>
                <div class="card-foot">
                    <span class="tag tag-acu">Acupuntura</span>
                </div>
            </article>
            <article class="card" data-go="detail" data-detail-type="prevention">
                <h3 class="card-title">Prevención</h3>
                <p class="card-sub">Recomendaciones generales para prevenir enfermedades en edad pediátrica.</p>
            </article>
            <article class="card" data-go="detail" data-detail-type="frutoterapia">
                <h3 class="card-title">Frutoterapia</h3>
                <p class="card-sub">Propiedades de frutas de uso frecuente en la dieta pediátrica.</p>
                <div class="card-foot">
                    <span class="tag tag-phyto">Fitoterapia</span>
                </div>
            </article>
            <article class="card" data-go="detail" data-detail-type="ozonoterapia">
                <h3 class="card-title">Ozonoterapia</h3>
                <p class="card-sub">Uso del ozono en afecciones del sistema inmunológico.</p>
            </article>
            <article class="card" data-go="detail" data-detail-type="references">
                <h3 class="card-title">Referencias bibliográficas</h3>
                <p class="card-sub">Autores, países y modalidades de estudios referenciados en el manual.</p>
            </article>
            <article class="card" data-go="detail" data-detail-type="credits">
                <h3 class="card-title">Créditos</h3>
                <p class="card-sub">Manual diseñado para la atención integral al paciente en edad pediátrica con
                    modalidades
                    de
                    Medicina Natural y Tradicional.</p>
            </article>
        </section>
    </main>
    `
    root.appendChild(screen)

    screen.querySelectorAll("[data-go]").forEach((elm) => {
      elm.addEventListener("click", () => {
        if (elm.dataset.detailType) {
          Router.go("detail", { type: elm.dataset.detailType, fromTab: "home" })
        } else {
          Router.go(elm.dataset.go)
        }
      })
    })

    const form = screen.querySelector("#home-search-bar")
    const input = screen.querySelector("#home-search-input")

    function doSearch() {
      const query = sanitizeQuery(input.value)
      if (!query) {
        input.focus()
        return
      }
      Router.go("drug", { query })
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault()
      doSearch()
    })
  }

  return { render }
})()
