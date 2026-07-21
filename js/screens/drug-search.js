const ScreenDrugSearch = (() => {
  function render(root, params) {
    const screen = document.createElement("div");
    screen.className = "screen";
    screen.innerHTML = `
      <button class="back-btn" id="back"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>Inicio</button>
      <h1 class="screen-title">Equivalencias farmacológicas</h1>
      <p class="screen-sub">60 medicamentos convencionales con su alternativa natural.</p>
      <div class="searchbar">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input type="text" id="drug-input" placeholder="Ej: Diazepam, Aspirina...">
      </div>
      <div id="drug-results"></div>
    `;
    root.appendChild(screen);

    screen.querySelector("#back").addEventListener("click", () => Router.go("home"));

    const input = screen.querySelector("#drug-input");
    const results = screen.querySelector("#drug-results");

    function draw(query) {
      const list = DataStore.searchDrugs(query);
      if (list.length === 0) {
        results.innerHTML = `<div class="empty-state">Sin resultados. Prueba otro término.</div>`;
        return;
      }
      results.innerHTML = list.map(d => `
        <div class="card" data-no="${d.no}">
          <div class="card-title">${escapeHtml(d.conventional)}</div>
          <p class="card-sub">${escapeHtml(d.natural)}</p>
          <div class="card-foot"><span class="tag tag-generic">${escapeHtml(d.unit)}</span></div>
        </div>
      `).join("");
      results.querySelectorAll("[data-no]").forEach(c => {
        c.addEventListener("click", () => Router.go("detail", { type: "drug", no: c.dataset.no, fromTab: "drug" }));
      });
    }

    DataStore.load().then(() => {
      draw(params.query || "");
      if (params.query) input.value = params.query;
    });

    input.addEventListener("input", () => draw(input.value));
  }

  function escapeHtml(s) {
    return (s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  return { render };
})();
