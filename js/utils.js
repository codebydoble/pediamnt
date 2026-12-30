/**
 * Shared pure utilities for PediaMNT (ES module).
 * No DOM, no Router, no DataStore — safe to import from any screen.
 */

/**
 * Normalize search text: trim, lowercase, strip HTML tags, collapse spaces.
 * Keeps Spanish accents and ñ (unlike overly aggressive regexes).
 * @param {String} raw The raw input string from the search bar.
 * @returns {String} Sanitized query string for searching drugs.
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
