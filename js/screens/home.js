const ScreenHome = (() => {
  function render(root) {
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      <h1 class="screen-title">PediaMNT</h1>
      <p class="screen-sub">Modalidades de Medicina Natural y Tradicional. Consulta por fármaco, síntoma o edad.</p>

      <div class="searchbar" id="home-search-bar">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input type="text" id="home-search-input" placeholder="Buscar fármaco, síntoma...">
      </div>

      <div class="entry-grid">
        <button class="entry-card" data-go="drug">
          <svg viewBox="0 0 24 24" stroke="var(--c-phyto)"><path d="M6 3h12v4a4 4 0 0 1-4 4h-1v3h3v7H8v-7h3v-3H10a4 4 0 0 1-4-4z"/></svg>
          <span class="entry-label">Por fármaco</span>
          <span class="entry-hint">Equivalente natural de un medicamento convencional</span>
        </button>
        <button class="entry-card" data-go="pathology">
          <svg viewBox="0 0 24 24" stroke="var(--c-homeo)"><path d="M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1-.5-1.5-.5-2.5 2 1 3.5 3.5 3.5 6a5 5 0 0 1-10 0c0-4 3-6 5-10.5z"/></svg>
          <span class="entry-label">Por síntoma</span>
          <span class="entry-hint">Tratamientos por sistema del cuerpo</span>
        </button>
        <button class="entry-card wide" data-go="age">
          <svg viewBox="0 0 24 24" stroke="var(--c-api)"><circle cx="12" cy="8" r="3.2"/><path d="M5 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5"/></svg>
          <div>
            <span class="entry-label">Por edad</span>
            <span class="entry-hint">Modalidades permitidas según franja etaria</span>
          </div>
        </button>
      </div>

      <hr class="section-divider">

      <div class="detail-label">Acceso rápido</div>
      <div class="card" data-go="acupuncture" style="margin-top:8px;">
        <div class="card-title">Puntos de acupuntura y microsistemas</div>
        <p class="card-sub">18 puntos de urgencia, microsistema auricular y de la mano.</p>
        <div class="card-foot"><span class="tag tag-acu">Acupuntura</span></div>
      </div>
      <div class="card" data-go="detail" data-detail-type="prevention">
        <div class="card-title">Prevención</div>
        <p class="card-sub">Recomendaciones generales para prevenir enfermedades en edad pediátrica.</p>
      </div>
      <div class="card" data-go="detail" data-detail-type="frutoterapia">
        <div class="card-title">Frutoterapia</div>
        <p class="card-sub">Propiedades de frutas de uso frecuente en la dieta pediátrica.</p>
        <div class="card-foot"><span class="tag tag-phyto">Fitoterapia</span></div>
      </div>
      <div class="card" data-go="detail" data-detail-type="ozonoterapia">
        <div class="card-title">Ozonoterapia</div>
        <p class="card-sub">Uso del ozono en afecciones del sistema inmunológico.</p>
      </div>
      <div class="card" data-go="detail" data-detail-type="references">
        <div class="card-title">Referencias bibliográficas</div>
        <p class="card-sub">Autores, países y modalidades de estudios referenciados en el manual.</p>
      </div>
      <div class="card" data-go="detail" data-detail-type="credits">
        <div class="card-title">Créditos</div>
        <p class="card-sub">Manual diseñado para la atención integral al paciente en edad pediátrica con modalidades de Medicina Natural y Tradicional.</p>
      </div>
   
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

    const input = screen.querySelector("#home-search-input")
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        Router.go("drug", { query: input.value.trim() })
      }
    })
  }

  return { render }
})()
