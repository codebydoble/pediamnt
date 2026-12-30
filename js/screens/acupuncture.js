import { DataStore } from "../data-store.js"
import { Router } from "../router.js"
import { escapeHtml } from "../utils.js"

export const ScreenAcupuncture = (() => {
  let activeTab = "body"

  function render(root) {
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      <button class="back-btn" id="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Inicio</button>
      <h1 class="screen-title">Puntos y microsistemas</h1>
      <p class="screen-sub">18 puntos de urgencia. Se recomienda usar agujas solo en mayores de 10 años.</p>

      <div class="microsystem-tabs">
        <div class="msys-tab active" data-tab="body">Cuerpo (18 puntos)</div>
        <div class="msys-tab" data-tab="ear">Oreja china</div>
        <div class="msys-tab" data-tab="hand">Mano (Dr. Yoo)</div>
      </div>

      <div id="msys-content"></div>
    `
    root.appendChild(screen)
    screen.querySelector("#back").addEventListener("click", () => Router.go("home"))

    screen.querySelectorAll(".msys-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeTab = tab.dataset.tab
        screen.querySelectorAll(".msys-tab").forEach((t) => t.classList.toggle("active", t === tab))
        drawContent()
      })
    })

    const content = screen.querySelector("#msys-content")

    function drawContent() {
      if (activeTab === "body") {
        DataStore.load().then(() => {
          const points = DataStore.getAcupoints()
          content.innerHTML = `
            <div class="body-map-wrap">${bodyOutlineSvg()}</div>
            <div class="point-list">
              ${points
                .map(
                  (p, i) => `
                <div class="point-row" data-idx="${i}">
                  <span class="point-code">P${i + 1}</span>
                  <span class="point-name">${escapeHtml(p.label.replace(/^Punto\s*/, ""))}</span>
                </div>
              `,
                )
                .join("")}
            </div>
          `
          content.querySelectorAll("[data-idx]").forEach((row) => {
            row.addEventListener("click", () =>
              Router.go("detail", { type: "acupoint", idx: row.dataset.idx, fromTab: "acupuncture" }),
            )
          })
        })
      } else if (activeTab === "ear") {
        DataStore.load().then(() => {
          const lines = DataStore.getEarMicrosystem()
          content.innerHTML = `
            <div class="body-map-wrap">${earSvg()}</div>
            ${lines
              .slice(0, 12)
              .map((l) => `<p class="detail-value" style="font-size:13.5px; margin-bottom:8px;">${escapeHtml(l)}</p>`)
              .join("")}
          `
        })
      } else if (activeTab === "hand") {
        DataStore.load().then(() => {
          const lines = DataStore.getHandMicrosystem()
          content.innerHTML = `
            <div class="body-map-wrap">${handSvg()}</div>
            ${lines.map((l) => `<p class="detail-value" style="font-size:13.5px; margin-bottom:8px;">${escapeHtml(l)}</p>`).join("")}
          `
        })
      }
    }

    drawContent()
  }

  function bodyOutlineSvg() {
    return `
    <svg class="body-map" viewBox="0 0 200 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse class="silhouette" cx="100" cy="30" rx="22" ry="26"/>
      <path class="silhouette" d="M78 55 Q60 70 55 110 L50 170 M122 55 Q140 70 145 110 L150 170"/>
      <path class="silhouette" d="M78 55 L60 170 L70 300 L90 300 L95 180 L105 180 L110 300 L130 300 L140 170 L122 55"/>
      <path class="silhouette" d="M55 110 L40 160 M145 110 L160 160"/>
      <circle class="marker-c" cx="100" cy="20" r="4" fill="#4A8FBF"/>
      <g class="marker" data-p="0"><circle cx="50" cy="150" r="6"/></g>
      <g class="marker" data-p="1"><circle cx="60" cy="130" r="6"/></g>
      <g class="marker" data-p="2"><circle cx="65" cy="115" r="6"/></g>
      <g class="marker" data-p="3"><circle cx="150" cy="130" r="6"/></g>
      <g class="marker" data-p="4"><circle cx="55" cy="150" r="6"/></g>
      <g class="marker" data-p="5"><circle cx="95" cy="230" r="6"/></g>
      <g class="marker" data-p="6"><circle cx="105" cy="250" r="6"/></g>
      <g class="marker" data-p="7"><circle cx="90" cy="260" r="6"/></g>
      <g class="marker" data-p="8"><circle cx="80" cy="280" r="6"/></g>
      <g class="marker" data-p="9"><circle cx="70" cy="290" r="6"/></g>
      <g class="marker" data-p="10"><circle cx="95" cy="300" r="6"/></g>
      <g class="marker" data-p="11"><circle cx="105" cy="230" r="6"/></g>
      <g class="marker" data-p="12"><circle cx="100" cy="180" r="6"/></g>
      <g class="marker" data-p="13"><circle cx="100" cy="195" r="6"/></g>
      <g class="marker" data-p="14"><circle cx="120" cy="175" r="6"/></g>
      <g class="marker" data-p="15"><circle cx="80" cy="175" r="6"/></g>
      <g class="marker" data-p="16"><circle cx="100" cy="58" r="6"/></g>
    </svg>`
  }

  function earSvg() {
    return `
    <svg class="body-map" viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path class="silhouette" d="M100 20 C50 20 40 90 60 140 C75 175 70 220 110 230 C150 235 160 190 140 170 C170 160 175 100 150 60 C135 35 120 20 100 20 Z"/>
      <path class="silhouette" d="M100 45 C75 50 65 90 78 120 C88 140 85 165 100 175"/>
      <g class="marker"><circle cx="95" cy="70" r="5"/></g>
      <g class="marker"><circle cx="105" cy="100" r="5"/></g>
      <g class="marker"><circle cx="90" cy="130" r="5"/></g>
      <g class="marker"><circle cx="115" cy="150" r="5"/></g>
      <g class="marker"><circle cx="100" cy="190" r="5"/></g>
    </svg>`
  }

  function handSvg() {
    return `
    <svg class="body-map" viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path class="silhouette" d="M85 240 L80 140 Q78 130 85 128 Q92 126 94 138 L96 180 M96 180 L94 100 Q93 90 100 89 Q107 88 108 98 L110 178 M110 178 L112 90 Q112 80 120 80 Q128 80 128 90 L128 178 M128 178 L132 105 Q133 96 140 97 Q147 98 146 108 L142 175 M85 240 Q80 250 90 252 L135 252 Q145 250 142 240 L142 175 Q150 165 148 150"/>
      <g class="marker"><circle cx="86" cy="150" r="5"/></g>
      <g class="marker"><circle cx="98" cy="120" r="5"/></g>
      <g class="marker"><circle cx="111" cy="110" r="5"/></g>
      <g class="marker"><circle cx="128" cy="115" r="5"/></g>
      <g class="marker"><circle cx="140" cy="130" r="5"/></g>
    </svg>`
  }


  return { render }
})()
