const ScreenPathology = (() => {
  function render(root) {
    const screen = document.createElement("div");
    screen.className = "screen";
    screen.innerHTML = `
      <button class="back-btn" id="back"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>Inicio</button>
      <h1 class="screen-title">Patologías por sistema</h1>
      <p class="screen-sub">Fitoterapia, terapia floral y otras modalidades según sistema del cuerpo.</p>
      <div class="searchbar">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="var(--text-muted)" fill="none" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input type="text" id="path-search" placeholder="Ej: prurito, diarrea, ansiedad...">
      </div>
      <div id="path-results"></div>
      <div id="sys-list"></div>
    `;
    root.appendChild(screen);
    screen.querySelector("#back").addEventListener("click", () => Router.go("home"));

    const input = screen.querySelector("#path-search");
    const results = screen.querySelector("#path-results");
    const sysList = screen.querySelector("#sys-list");

    DataStore.load().then(() => {
      drawSystems();
      input.addEventListener("input", () => {
        const q = input.value.trim();
        if (!q) { results.innerHTML = ""; sysList.style.display = ""; return; }
        sysList.style.display = "none";
        const hits = DataStore.searchPathologies(q);
        if (hits.length === 0) {
          results.innerHTML = `<div class="empty-state">Sin resultados. Prueba otro término.</div>`;
          return;
        }
        results.innerHTML = hits.slice(0, 25).map(h => `
          <div class="card" data-key="${h.systemKey}">
            <div class="card-title">${escapeHtml(h.systemLabel)}</div>
            <p class="card-sub">${escapeHtml(h.line)}</p>
          </div>
        `).join("");
        results.querySelectorAll("[data-key]").forEach(c => {
          c.addEventListener("click", () => Router.go("detail", { type: "system", key: c.dataset.key, fromTab: "pathology" }));
        });
      });
    });

    function drawSystems() {
      sysList.innerHTML = DataStore.allPathologySystems().map(s => `
        <div class="card" data-key="${s.key}">
          <div class="card-title">${escapeHtml(s.label)}</div>
          <p class="card-sub">Ver tratamientos según patología para este sistema.</p>
          <div class="card-foot"><span class="tag tag-${s.tag}">Fitoterapia</span></div>
        </div>
      `).join("");
      sysList.querySelectorAll("[data-key]").forEach(c => {
        c.addEventListener("click", () => Router.go("detail", { type: "system", key: c.dataset.key, fromTab: "pathology" }));
      });
    }
  }

  function escapeHtml(s) {
    return (s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  return { render };
})();
