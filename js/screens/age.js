import { DataStore } from "../data-store.js"
import { Router } from "../router.js"

export const ScreenAge = (() => {
  function render(root) {
    const screen = document.createElement("div")
    screen.className = "screen"
    screen.innerHTML = `
      <button class="back-btn" id="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Inicio</button>
      <h1 class="screen-title">Franjas de edad</h1>
      <p class="screen-sub">Toca una franja para ver la tabla completa de modalidades permitidas.</p>
      <div class="age-grid" id="age-list"></div>
    `
    root.appendChild(screen)
    screen.querySelector("#back").addEventListener("click", () => Router.go("home"))

    DataStore.load().then(() => {
      const list = screen.querySelector("#age-list")
      list.innerHTML = DataStore.ageBracketList()
        .map(
          (a) => `
        <div class="age-row" data-key="${a.key}">
          <div>
            <div class="age-name">${a.label}</div>
            <div class="age-range">${a.range}</div>
          </div>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </div>
      `,
        )
        .join("")
      list.querySelectorAll("[data-key]").forEach((row) => {
        row.addEventListener("click", () => Router.go("detail", { type: "age", key: row.dataset.key, fromTab: "age" }))
      })
    })
  }
  return { render }
})()
