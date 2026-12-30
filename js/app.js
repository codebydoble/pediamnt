import { Router } from "./router.js"

const elements = {
  htmlEl: document.documentElement,
  theme: document.querySelector("#themeInput"),
  iconSun: document.querySelector(".theme-toggle__icon--sun"),
  iconMoon: document.querySelector(".theme-toggle__icon--moon"),
}

function syncThemeIcons(theme) {
  const isDark = theme === "dark"
  if (elements.iconSun) elements.iconSun.classList.toggle("hidden", isDark)
  if (elements.iconMoon) elements.iconMoon.classList.toggle("hidden", !isDark)
}

;(function initTheme() {
  const savedTheme = localStorage.getItem("theme")
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
  const initialTheme = savedTheme ?? (prefersDark ? "dark" : "light")
  elements.htmlEl.setAttribute("data-theme", initialTheme)

  if (elements.theme) {
    elements.theme.checked = initialTheme === "dark"
  }
  syncThemeIcons(initialTheme)
})()

function handleThemeChange() {
  const newTheme = elements.theme.checked ? "dark" : "light"
  localStorage.setItem("theme", newTheme)
  elements.htmlEl.setAttribute("data-theme", newTheme)
  syncThemeIcons(newTheme)
}

document.addEventListener("DOMContentLoaded", () => {
  if (elements.theme) {
    elements.theme.addEventListener("change", handleThemeChange)
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => Router.go(btn.dataset.route))
  })

  Router.go("home")

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {})
  }
})
