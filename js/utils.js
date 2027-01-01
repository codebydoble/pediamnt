/**
 * Shared pure utilities for PediaMNT (ES module).
 * No DOM, no Router, no DataStore — safe to import from any screen.
 */

/**
 * Normalize search text: trim, lowercase, strip HTML tags, collapse spaces.
 * Keeps Spanish accents and ñ (unlike overly aggressive regexes).
 * @param {unknown} raw
 * @returns {string}
 */
export function sanitizeQuery(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .slice(0, 80)
}

/**
 * Escape text for safe insertion into HTML templates.
 * @param {unknown} s
 * @returns {string}
 */
export function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }
    return map[c] || c
  })
}

/**
 * Debounce a function. Create ONE instance and reuse it (e.g. on input).
 * @template {(...args: any[]) => void} T
 * @param {T} fn
 * @param {number} [ms=200]
 * @returns {(...args: Parameters<T>) => void}
 */
export function debounce(fn, ms = 200) {
  let timer = null
  return (...args) => {
    if (timer != null) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = null
      fn(...args)
    }, ms)
  }
}

/**
 * Loading placeholder markup (skeleton-ish).
 * @param {string} [message="Cargando…"]
 * @returns {string}
 */
export function loadingStateHtml(message = "Cargando…") {
  return `<div class="empty-state empty-state--loading" role="status" aria-live="polite">${escapeHtml(message)}</div>`
}

/**
 * Empty / error message markup.
 * @param {string} message
 * @returns {string}
 */
export function emptyStateHtml(message) {
  return `<div class="empty-state" role="status">${escapeHtml(message)}</div>`
}

/** Human labels for pathology system tags */
export const TAG_LABELS = {
  phyto: "Fitoterapia",
  acu: "Acupuntura",
  homeo: "Homeopatía",
  api: "Apiterapia",
}
