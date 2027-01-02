// Data store: loads extracted manual data and provides query/matching logic.
export const DataStore = (() => {
  let drugs = []
  let modalityGrid = { ageLabels: [], grid: [] }
  let contraindications = []
  let acupoints = []
  let loaded = false

  const AGE_KEYS = ["recien_nacido", "lactante", "transicional", "escolar", "adolescente"]
  const AGE_LABELS = {
    recien_nacido: "Recién nacido",
    lactante: "Lactante",
    transicional: "Transicional",
    escolar: "Escolar",
    adolescente: "Adolescente",
  }
  const AGE_RANGES = {
    recien_nacido: "0–28 días",
    lactante: "29 días–1 año",
    transicional: "1–2 años",
    escolar: "2–10 años",
    adolescente: "10–18 años",
  }

  // Manual age-threshold rules derived directly from the contraindications list.
  // Each rule: applies if the patient's age in months is below `belowMonths`.
  const AGE_RULES = [
    { match: /homeopat/i, belowMonths: 6, text: "No utilizar homeopatía en menores de 6 meses." },
    { match: /miel de abejas/i, belowMonths: 6, text: "No utilizar miel de abejas en menores de 6 meses." },
    { match: /jarabes hidro ?alcohólicos/i, belowMonths: 24, text: "No utilizar jarabes hidroalcohólicos en menores de 2 años." },
    { match: /moxas|moxibusti/i, belowMonths: 60, text: "No utilizar moxas en menores de 5 años." },
    { match: /agujas|acupuntura/i, belowMonths: 120, text: "No utilizar agujas en menores de 10 años." },
    { match: /infusiones/i, belowMonths: 144, text: "No utilizar infusiones en menores de 12 años." },
  ]

  const GENERAL_RULES = contraindicationsAlwaysOn()
  function contraindicationsAlwaysOn() {
    return [
      "No utilizar lociones ni cremas en la piel abierta.",
      "No aplicar acupuntura en la piel húmeda.",
      "No aplicar acupuntura en la piel con lesiones.",
      "No baños hasta 30 minutos antes ni después de la acupuntura.",
    ]
  }

  let pathologies = {}
  let prevention = []
  let frutoterapia = []
  let ozonoterapia = []
  let earMicrosystem = []
  let handMicrosystem = []
  let references = []
  let credits = []

  async function fetchJson(url) {
    const r = await fetch(url)
    if (!r.ok) throw new Error(`Failed to load ${url}: ${r.status}`)
    return r.json()
  }

  async function load() {
    if (loaded) return
    const [d, g, c, p, path, prev, fruto, ozono, ear, hand, refs, creators] = await Promise.all([
      fetchJson("data/drugs.json"),
      fetchJson("data/modality_grid.json"),
      fetchJson("data/contraindications.json"),
      fetchJson("data/acupoints.json"),
      fetchJson("data/pathologies.json"),
      fetchJson("data/prevention.json"),
      fetchJson("data/frutoterapia.json"),
      fetchJson("data/ozonoterapia.json"),
      fetchJson("data/ear_microsystem.json"),
      fetchJson("data/hand_microsystem.json"),
      fetchJson("data/references.json"),
      fetchJson("data/credits.json"),
    ])
    drugs = d
    modalityGrid = g
    contraindications = c
    acupoints = p
    pathologies = path
    prevention = prev
    frutoterapia = fruto
    ozonoterapia = ozono
    earMicrosystem = ear
    handMicrosystem = hand
    references = refs
    credits = creators
    loaded = true
  }

  function searchDrugs(query) {
    const q = (query || "").trim().toLowerCase()
    if (!q) return drugs.slice(0, 20)
    return drugs.filter((x) => x.conventional.toLowerCase().includes(q) || x.natural.toLowerCase().includes(q))
  }

  function getDrug(no) {
    return drugs.find((x) => String(x.no) === String(no))
  }

  // returns applicable hard-blocking rules given an ageKey (approx months) + free-text modality/context
  function getContraindicationsFor(ageKey, contextText) {
    const ageMonths =
      {
        recien_nacido: 1,
        lactante: 8,
        transicional: 18,
        escolar: 60,
        adolescente: 144,
      }[ageKey] ?? 999

    const hits = AGE_RULES.filter((r) => r.match.test(contextText || "") && ageMonths < r.belowMonths).map((r) => r.text)
    return hits
  }

  function ageBracketList() {
    return AGE_KEYS.map((k) => ({
      key: k,
      label: AGE_LABELS[k],
      range: AGE_RANGES[k],
    }))
  }

  function modalityGridForAge(ageKey) {
    const idx = AGE_KEYS.indexOf(ageKey)
    return modalityGrid.grid.map((row) => ({
      modality: row.modality.replace(/\s+/g, " "),
      value: row.values[idx] || "",
      active: !!(row.values[idx] && row.values[idx].trim()),
    }))
  }

  function allPathologySystems() {
    // Real system keys extracted directly from the manual's body-system sections
    const tagFor = {
      piel: "phyto",
      respiratorio: "phyto",
      cardiovascular: "acu",
      digestivo: "phyto",
      genitourinario: "phyto",
      hemolinfopoyetico: "api",
      endocrino: "acu",
      nervioso: "homeo",
      inmunologico: "homeo",
    }
    return Object.keys(pathologies).map((key) => ({
      key,
      label: pathologies[key].label,
      tag: tagFor[key] || "phyto",
    }))
  }

  function getPathology(key) {
    return pathologies[key]
  }

  function searchPathologies(query) {
    const q = (query || "").trim().toLowerCase()
    if (!q) return []
    const hits = []
    Object.entries(pathologies).forEach(([key, val]) => {
      val.content.forEach((line) => {
        if (line.toLowerCase().includes(q)) {
          hits.push({ systemKey: key, systemLabel: val.label, line })
        }
      })
    })
    return hits
  }

  function getAcupoints() {
    return acupoints
  }

  function getPrevention() {
    return prevention
  }
  function getFrutoterapia() {
    return frutoterapia
  }
  function getOzonoterapia() {
    return ozonoterapia
  }
  function getEarMicrosystem() {
    return earMicrosystem
  }
  function getHandMicrosystem() {
    return handMicrosystem
  }
  function getReferences() {
    return references
  }

  function getCredits() {
    return credits
  }


  function isLoaded() {
    return loaded
  }

  /**
   * Cross-domain search for home / global search UI.
   * @param {string} query already normalized preferred
   * @returns {{ drugs: object[], pathologies: object[] }}
   */
  function searchGlobal(query) {
    const q = (query || "").trim().toLowerCase()
    if (!q) return { drugs: [], pathologies: [] }
    const drugHits = drugs.filter(
      (x) =>
        (x.conventional || "").toLowerCase().includes(q) ||
        (x.natural || "").toLowerCase().includes(q),
    )
    const pathHits = searchPathologies(q)
    return { drugs: drugHits.slice(0, 15), pathologies: pathHits.slice(0, 15) }
  }

  return {
    load,
    isLoaded,
    searchGlobal,
    searchDrugs,
    getDrug,
    getContraindicationsFor,
    ageBracketList,
    modalityGridForAge,
    allPathologySystems,
    getPathology,
    searchPathologies,
    getAcupoints,
    getPrevention,
    getFrutoterapia,
    getOzonoterapia,
    getEarMicrosystem,
    getHandMicrosystem,
    getReferences,
    getCredits,
    GENERAL_RULES,
  }
})()
