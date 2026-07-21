const ScreenDetail = (() => {
  function render(root, params) {
    DataStore.load().then(() => {
      if (params.type === "drug") renderDrug(root, params)
      else if (params.type === "acupoint") renderAcupoint(root, params)
      else if (params.type === "age") renderAge(root, params)
      else if (params.type === "system") renderSystem(root, params)
      else if (params.type === "prevention") renderSimpleList(root, params, "Prevención", DataStore.getPrevention())
      else if (params.type === "frutoterapia") renderSimpleList(root, params, "Frutoterapia", DataStore.getFrutoterapia())
      else if (params.type === "ozonoterapia") renderSimpleList(root, params, "Ozonoterapia", DataStore.getOzonoterapia())
      else if (params.type === "references")
        renderSimpleList(root, params, "Referencias bibliográficas", DataStore.getReferences())
      else if (params.type === "credits") renderSimpleList(root, params, "Créditos", DataStore.getCredits())
    })
  }

  function backButton(fromTab) {
    return `<button class="back-btn" id="back"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>Volver</button>`
  }

  function wire(root, fromTab) {
    document.getElementById("back").addEventListener("click", () => Router.go(fromTab || "home"))
  }

  function contraindicationBanner(ageKey, contextText) {
    if (!ageKey) return ""
    const hits = DataStore.getContraindicationsFor(ageKey, contextText)
    if (hits.length === 0) return ""
    return `
      <div class="banner-danger">
        <svg viewBox="0 0 24 24"><path d="M12 3l10 18H2z"/><line x1="12" y1="9" x2="12" y2="14"/><circle cx="12" cy="17.5" r="0.6" fill="currentColor"/></svg>
        <div>
          <p class="banner-title">Contraindicación para esta edad</p>
          <p class="banner-body">${hits.map(escapeHtml).join(" ")}</p>
        </div>
      </div>
    `
  }

  function renderDrug(root, params) {
    const d = DataStore.getDrug(params.no)
    const screen = document.createElement("div")
    screen.className = "screen"
    if (!d) {
      screen.innerHTML = backButton(params.fromTab) + `<div class="empty-state">No encontrado.</div>`
      root.appendChild(screen)
      wire(root, params.fromTab)
      return
    }

    screen.innerHTML = `
      ${backButton(params.fromTab)}
      <div class="detail-section">
        <div class="detail-label">Medicamento convencional</div>
        <p class="screen-title" style="margin-bottom:0;">${escapeHtml(d.conventional)}</p>
      </div>
      <div class="detail-section">
        <div class="detail-label">Equivalente natural</div>
        <p class="detail-value">${escapeHtml(d.natural)}</p>
      </div>
      <div class="detail-section">
        <div class="detail-label">Unidad de medida</div>
        <p class="detail-value mono">${escapeHtml(d.unit)}</p>
      </div>
      <hr class="section-divider">
      <div class="detail-label">Verificar por edad</div>
      <div class="age-grid" id="age-check" style="margin-top:8px;"></div>
      <div id="banner-slot" style="margin-top:14px;"></div>
    `
    root.appendChild(screen)
    wire(root, params.fromTab)

    const ageCheck = screen.querySelector("#age-check")
    ageCheck.innerHTML = DataStore.ageBracketList()
      .map(
        (a) => `
      <div class="age-row" data-key="${a.key}" style="padding:10px 14px;">
        <div class="age-name" style="font-size:13.5px;">${a.label}</div>
        <div class="age-range">${a.range}</div>
      </div>
    `,
      )
      .join("")
    const bannerSlot = screen.querySelector("#banner-slot")
    ageCheck.querySelectorAll("[data-key]").forEach((row) => {
      row.addEventListener("click", () => {
        ageCheck.querySelectorAll(".age-row").forEach((r) => (r.style.borderColor = "var(--border)"))
        row.style.borderColor = "var(--border-strong)"
        bannerSlot.innerHTML =
          contraindicationBanner(row.dataset.key, d.natural + " " + d.conventional) ||
          `<p class="screen-sub" style="margin:0;">Sin contraindicaciones registradas para esta edad.</p>`
      })
    })
  }

  function renderAcupoint(root, params) {
    const points = DataStore.getAcupoints()
    const p = points[Number(params.idx)]
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      ${backButton(params.fromTab)}
      <div class="detail-section">
        <div class="detail-label">Punto de urgencia</div>
        <p class="screen-title" style="margin-bottom:0;">${escapeHtml(p.label.replace(/^Punto\s*/, ""))}</p>
      </div>
      <div class="detail-section">
        <div class="detail-label">Localización, zona de influencia y uso</div>
        <p class="detail-value">${escapeHtml(p.detail)}</p>
      </div>
      <div id="banner-slot">${contraindicationBanner("escolar", "agujas acupuntura")}</div>
      <p class="screen-sub">Se recomienda el uso de agujas solo en mayores de 10 años. No aplicar sobre piel húmeda o con lesiones.</p>
    `
    root.appendChild(screen)
    wire(root, params.fromTab)
  }

  function renderAge(root, params) {
    const bracket = DataStore.ageBracketList().find((a) => a.key === params.key)
    const rows = DataStore.modalityGridForAge(params.key)
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      ${backButton(params.fromTab)}
      <h1 class="screen-title">${bracket.label}</h1>
      <p class="screen-sub">${bracket.range} — modalidades permitidas y su alcance.</p>
      <div class="mod-table">
        ${rows
          .map(
            (r) => `
          <div class="mod-row ${r.active ? "mod-active" : "mod-inactive"}">
            <div style="display:flex;align-items:center;">
              <span class="mod-dot"></span>
              <span class="mod-name">${escapeHtml(r.modality)}</span>
            </div>
            <span class="mod-status">${escapeHtml(r.active ? (r.value === "X" || r.value.toLowerCase() === "x" ? "Indicado" : r.value) : "No indicado")}</span>
          </div>
        `,
          )
          .join("")}
      </div>
    `
    root.appendChild(screen)
    wire(root, params.fromTab)
  }

  function renderSystem(root, params) {
    const sys = DataStore.allPathologySystems().find((s) => s.key === params.key)
    const data = DataStore.getPathology(params.key)
    const screen = document.createElement("div")
    screen.className = "screen"

    const blocks = []
    let current = null
    ;(data.content || []).forEach((line) => {
      const isHeading = /:$/.test(line.trim()) && !line.trim().startsWith("-") && line.trim().length < 60
      if (isHeading) {
        if (current) blocks.push(current)
        current = { title: line.replace(/:$/, ""), lines: [] }
      } else if (current) {
        current.lines.push(line)
      } else {
        current = { title: sys.label, lines: [line] }
      }
    })
    if (current) blocks.push(current)

    screen.innerHTML = `
      ${backButton(params.fromTab)}
      <h1 class="screen-title">${escapeHtml(sys.label)}</h1>
      <p class="screen-sub">Tratamientos según patología, extraídos del manual fuente.</p>
      ${blocks
        .map(
          (b) => `
        <div class="detail-section">
          <div class="detail-label">${escapeHtml(b.title)}</div>
          ${b.lines.map((l) => `<p class="detail-value" style="font-size:13.5px; margin-bottom:6px;">${escapeHtml(l)}</p>`).join("")}
        </div>
      `,
        )
        .join("")}
    `
    root.appendChild(screen)
    wire(root, params.fromTab)
  }

  function renderSimpleList(root, params, title, lines) {
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      ${backButton(params.fromTab)}
      <h1 class="screen-title">${escapeHtml(title)}</h1>
      <p class="screen-sub">Contenido extraído directamente del manual fuente.</p>
      ${(lines || []).map((l) => `<p class="detail-value" style="margin-bottom:8px;">${escapeHtml(l)}</p>`).join("")}
      ${!lines || lines.length === 0 ? `<div class="empty-state">Sin contenido disponible.</div>` : ""}
    `
    root.appendChild(screen)
    wire(root, params.fromTab)
  }

  function escapeHtml(s) {
    return (s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c])
  }

  return { render }
})()
