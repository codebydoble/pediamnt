# Context for Grok: PediaMNT design proposal workflow

Prepared 2027-01-01 by Claude (Sonnet 5.5) for a handoff. This file is model-agnostic. It states what was done, how, what was decided, and what is still open. Evidence labels used throughout:

- **Verified**: I saw it in a file, a tool result, or a source during this project.
- **Inference**: my reasoning from verified facts.
- **Proposal**: a design decision of mine, not a fact.
- **Unverified**: I looked and could not confirm it, or I have not looked yet.

Read this file first, then the project doc `DESIGN.md` (and `DESIGN_PEDIAMNT.md` if the user supplies it).

---

## 1. Project snapshot

| Item | Value |
|---|---|
| App | **PediaMNT**: a Spanish-language, offline-first PWA for quick reference on pediatric Natural and Traditional Medicine (NTM) |
| Source content | "Manual diseñado para la atención integral al paciente en edad pediátrica con modalidades de Medicina Natural y Tradicional", by Dra. Leidi Tamara Véliz Guerra |
| Developer (the user) | Yoandy Doble Herrera |
| Repository | `github.com/codebydoble/pediamnt`, branch `main`. Verified HEAD on 2027-01-01: `955c7d4` "Merge pull request #6 from codebydoble/credits-hotfix" |
| Stack | Vanilla HTML/CSS/JS, no build step, service worker for offline. Must be served over HTTP, not `file://` |
| Architecture | Simple three layers: `data-store.js` (data + rules), `router.js`, `screens/*.js`. **It is not clean architecture.** Fine for a prototype, not for long-term production |

Files in the repo on `main` (Verified by listing): `index.html`, `manifest.json`, `sw.js`, `css/app.css`, `js/app.js`, `js/router.js`, `js/data-store.js`, `js/utils.js`, `js/screens/{home,drug-search,pathology,age,acupuncture,detail}.js`, `data/*.json` (including `credits.json`), `icons/*`, `assets/images/*`, `README.md`.

Important: the repo has files my earlier prototype did not (`js/utils.js`, `data/credits.json`, a full icon set, an Open Graph image). The user has kept developing it. **Always work from the current repo, never from my old prototype zip.** I have cloned the repo but **have not yet audited its code** (Unverified what `app.css` and `data-store.js` contain today).

## 2. Source manual facts (Verified by extracting the .doc)

Method: converted the legacy `.doc` to `.docx` with LibreOffice, then read it with python-docx. 572 paragraphs, 5 tables, 21 embedded images.

- **60** drug equivalencies (conventional generic drug to natural product), for example Acetazolamida 250 mg to Caña santa and Té de riñón, Diazepam 5 mg to Tilo and Pasiflora.
- **16** modality rows by **5** age groups (Recién nacido, Lactante, Transicional, Escolar, Adolescente).
- **15** usage rules ("Recomendaciones para el uso correcto de MNT en edades pediátricas"). Six have numeric age limits: homeopathy under 6 months; bee honey under 6 months; hydro-alcoholic syrups under 2 years; moxas under 5 years; needles under 10 years; infusions under 12 years. The rest cover open skin, homeopathic drop handling (no food 20 minutes before or after, away from appliances, dilution for under 2 years), and acupuncture (not on wet or injured skin, no baths 30 minutes before or after).
- **18** emergency acupuncture points: Hegu, Lieque, Neiguan (PC6), Chize, Quohi, Waiguan, Shenmen, Zusanli, Sanyinjiao, Weizhong, Kunlun, Taichong, Yanglingquan, Zhongwan, Qihai, Dashu, Goshu, Renzhong.
- **Two microsystems**: the Chinese ear hologram and Dr. Yoo's hand hologram. The hand microsystem was not in the client's original summary; I found it by inspection.
- **9** pathology sections: skin, respiratory, cardiovascular, digestive, genitourinary, hemolymphopoietic, endocrine-metabolic, central nervous, immune. Plus prevention, frutoterapia, ozonoterapia, references.
- **21 images**: 1 JPEG plus 20 WMF. They map to: a cover image, the 18 points, the ear hologram, the hand hologram. WMF must be converted to SVG or PNG before use.
- A precaution exists in the manual for the Hegu point: it can be abortive, so care is needed with pregnant adolescents.

## 3. Decisions the user confirmed (do not reopen without asking)

1. Quick-reference tool, not a guided instructional course.
2. Three independent entry points: by drug, by symptom/pathology, by age. The user picks age by **tapping the bracket name** (for example "Lactante"), not by entering exact months.
3. Contraindications are a **hard-blocking safety layer**.
4. **Dark mode only.** No light theme, no toggle.
5. The PWA **UI stays in Spanish**. Assistant replies are in English.
6. The acupuncture/microsystem screen is **diagram-first** and covers the 18 points, the ear and the hand.
7. Current instruction: refactor the PWA's CSS and screens to the design system: an **age bar**, **new tokens**, **self-hosted fonts**, **rewritten copy**.
8. **Deferred by the user** ("I'll ask you later"): raising the needle-age conflict with the author (see section 9). Do not push it.

## 4. The workflow I followed, in order

1. **Phased loop.** The user required phase-by-phase work, never the whole solution at once, with at most two validation questions at the end of each response. Phases: (1) requirements and use cases, (2) information architecture and data model, (3) UI design, (4) platform evaluation.
2. **Extract before assuming.** I did not trust the user's summary. I read the manual itself and confirmed its structure, which caught the hand microsystem and the two acupuncture points (Hegu, PC6) that my first extraction pass missed.
3. **Platform evaluation.** No-code tools (MIT App Inventor, Kodular, Thunkable) versus a PWA. Conclusion (Inference, not benchmarked): a PWA fits the three-entry search, the hard-blocking layer and tappable diagrams better. React Native was left as an open question. Deliverable: `NTM_App_Roadmap.docx` with a cost and maintenance comparison table.
4. **Prototype.** Wireframes for five screens as static HTML, and a working PWA seeded with real extracted JSON. Validation was by running code: JSON integrity, `node -c` syntax checks, HTTP status on assets. No headless browser was available, so **visual rendering was never checked**.
5. **Design research.** Web searches on ten sites: Epocrates, Medscape, Oura, Ada, UpToDate, Doximity, Mayo Clinic, Healthline, Headspace, One Medical. I separated what was verified from what was not, and fetched Oura's own blog to settle a conflict (see section 8).
6. **Design system document.** I wrote `DESIGN_PEDIAMNT.md` in the structure of the attached Apple and Oura design files: YAML tokens, then prose sections. I validated it with scripts: YAML parses, all `{token.refs}` resolve, and every quoted contrast ratio matches a computed WCAG value.
7. **User added project `DESIGN.md`.** A more conservative version. I reviewed it against mine (section 7).
8. **Refactor (current).** Repo cloned; audit of the current code is next. Nothing has been refactored yet.

Habits to keep: run code before commenting on it; compute contrast instead of estimating; label unverified claims; quote clinical wording verbatim; report defects found even when they are in my own earlier work.

## 5. Artifacts and where they are

| Artifact | Status |
|---|---|
| `NTM_App_Roadmap.docx` | Phases 1 to 4 consolidated, with the platform comparison table |
| `mnt_wireframes.zip` | Five static wireframes (Spanish labels, dark) |
| `mnt_pwa_prototype.zip` | My first prototype. **Superseded by the repo**; use only as history |
| `DESIGN_PEDIAMNT.md` | My design system proposal (about 640 lines) |
| Project doc `DESIGN.md` | The user's current design doc; treat as the working authority unless the user says otherwise (Proposal) |
| Repo `codebydoble/pediamnt` | The real code |

I do not know what files or tools Grok has in the user's session (Unverified). The user may need to paste these in.

## 6. The design system in one screen

Palette (identical in both design docs):

| Token | Value | Use |
|---|---|---|
| canvas | `#0F1416` | page |
| surface-1 / 2 / 3 | `#171E21` / `#1E2629` / `#262F33` | cards and bars / nested content / sheets |
| hairline | `#2A3438` | decorative dividers only |
| ink / ink-secondary / ink-muted | `#E8ECEE` / `#9BAAB0` / `#8A999F` | text |
| action / on-action | `#E8ECEE` / `#0F1416` | the one interactive fill (bone-white pill) |
| focus-ring | `#FFFFFF` | visible focus |
| therapy families | plant `#5B9B6B`, homeopathy `#8B6FB3`, acupuncture `#4A8FBF`, apitherapy `#C99A3E` | tags and markers only, **never buttons or nav** |
| contraindication | `#C7433F` on `#2A1618`, text `#F0A6A3` | **the only red** |

Contrast (Verified by script): ink on canvas 15.60:1; ink-secondary on surface-1 7.05:1; ink-muted on surface-1 5.74:1 (the old `#6B7A80` failed AA for text at 4.17:1 on canvas and 3.79:1 on cards); danger-text on danger-surface 8.72:1.

Type: **Source Serif 4** for screen and section titles, **Inter** for UI and reading, **JetBrains Mono** for point codes and dose strings. Scale: 28 / 22 / 20 / 17 body / 15 / 13 / 12. Weights 400, 600, 700 only (no 500). Shape: 18px rounded containers, 8px nested, pills for controls and tags. No shadows, no gradients. Spacing on an 8px rhythm. Minimum hit area 44px.

Principles, in order of importance:

1. **Safety before treatment detail.** A matching contraindication shows before the treatment it affects, in the manual's own words.
2. **One alarm color.** Red for contraindications only. Precautions use a neutral surface, an icon and a label.
3. **Meaning before decoration.** Hue always pairs with a label or icon; never color alone.
4. **Silence is not safety.** Never show an "all clear". A no-rule state says only what the manual registers, plus a caveat.
5. **Source visible.** Manual title, author and content version on detail surfaces. No "medically reviewed" badge, because that review did not happen.
6. **Offline includes fonts.**

## 7. Where the two design documents differ

| Topic | My `DESIGN_PEDIAMNT.md` | Project `DESIGN.md` | Working assumption for the refactor |
|---|---|---|---|
| Frosted/blurred bars | Allowed, with an opaque fallback | Avoid unless verified on low-end devices | **Opaque bars** (Proposal) |
| Home layout | Search-first, plus three entry buttons | One search, then a compact labeled list of routes (not three equal cards) | Follow the project doc |
| Wide screens | Master-detail at 1024px, tab bar to a left rail | Room for a result list beside detail; do not stretch phone cards; no phone-width canvas pinned to one side | Follow the project doc; keep it modest |
| Severity tiers | Contraindicación, Precaución, Información | Contraindication versus precaution; never imply safety | Compatible |
| Source line | Title, author, content version | Title, author, content version | Same; needs a content version value |
| Research claims | Mostly search-based, two page fetches | States live pages reviewed on 2027-01-01 | I cannot verify those direct-page claims (Unverified) |

## 8. Research limits (what not to over-claim)

- **Oura's dark theme was not verified.** Oura's own blog says its redesigned app uses color to signal body states and has three tabs, and says nothing about dark mode. The attached Oura file describes a cream website, and a community-made file from the same site describes black. The dark palette here is PediaMNT's own decision.
- **Healthline and One Medical**: I found nothing usable about their visual design. Mayo Clinic and Headspace: only community-made summaries.
- **Medscape** severity labels (Contraindicated, Serious - Use Alternative, Monitor Closely, Minor) came from a third-party summary in my searches. Do not import that taxonomy; use the manual's own rules.
- For Epocrates, Medscape, Ada, UpToDate and Doximity I verified features, not colors or typography.

## 9. Known defects and open questions

**Defects I found in my own prototype** (Verified from code I wrote; Unverified in current repo HEAD until audited):

1. Muted text `#6B7A80` fails AA. New value `#8A999F`.
2. The active tab used the acupuncture blue, colliding with the acupuncture tag. Make it neutral.
3. "Indicated" dots used the plant-family green for every modality. Use a filled versus hollow ink dot.
4. Fonts loaded from Google Fonts and were not in the service worker cache, so offline typography broke. Self-host WOFF2 and cache them.
5. The age check only ran after tapping into a detail page. It should be a global bar.
6. Copy "Sin contraindicaciones registradas para esta edad" could read as an all-clear.
7. **Rule-engine logic flaw (Inference, high importance).** I mapped each age bracket to one representative month value (recién nacido 1, lactante 8, transicional 18, escolar 60, adolescente 144) and tested `ageMonths < threshold`. A bracket spans a range, so the banner can be missed. Example: Escolar spans about 2 to 10 years but is tested as 60 months, so "moxas under 5 years" would not trigger for a 3-year-old in that bracket. Adolescente tested as 144 months would not trigger "infusions under 12 years" for a 10 to 12 year old. Safer approach (Proposal): evaluate against the bracket's **lower bound**, and flag if any part of the bracket falls under the limit, or show a "partly applies" state.
8. The bracket age ranges themselves (for example Lactante as 29 days to 1 year) were **my estimates**, not boundaries stated in the manual.

**Open questions:**

- **Manual inconsistency (deferred by the user).** The rules say no needles under 10 years, but pathology sections list acupuncture "for over 7 years", and for sinusitis "for over 6 years". Until the author decides, the blocking layer and the pathology content contradict each other. Do not resolve this silently; do not raise it with the user unless relevant.
- Mapping the 16 modalities to 4 color families needs a clinical read.
- Marker coordinates on the body, ear and hand diagrams are placeholders until the WMF images are converted to SVG.
- Not tested: backdrop blur performance, screen-reader behavior of diagrams, Spanish diacritics in the chosen font subsets (`á é í ó ú ü ñ ¿ ¡`).

## 10. Refactor checklist (from the user's instruction and project `DESIGN.md`)

1. **Tokens.** Replace hardcoded values in `css/app.css` with CSS custom properties matching section 6. Remove shadows, gradients and weight 500. Radii: 18 / 8 / pill.
2. **Self-hosted fonts.** WOFF2 for Source Serif 4, Inter, JetBrains Mono under `assets/fonts/`; `@font-face` with `font-display: swap`; add the files to the service worker cache; bump the cache name; remove the Google Fonts links.
3. **Age bar.** A sticky patient-context bar under the app bar with the five brackets as 44px chips; selection persists for the session only (no patient data stored); selected state is filled and has a check, not just color.
4. **Rule engine.** Fix defect 7 before relying on the banner.
5. **Banners.** Contraindication banner: heading "CONTRAINDICACIÓN", rule verbatim, source line; collapses the affected detail behind an override; after the override the banner stays visible and the content gets a red left rule. Precaution banner: neutral, icon, "PRECAUCIÓN".
6. **Copy (Spanish).**
   - Search placeholder: "Buscar fármaco o síntoma"
   - Age hint: "Elige la edad del paciente para comprobar contraindicaciones"
   - Override button: "Ver información de todos modos"
   - No-rule state: "No hay contraindicaciones registradas en el manual para esta edad. Esto no sustituye el juicio clínico."
   - Source footer: "Fuente: Manual para la atención integral al paciente en edad pediátrica con modalidades de MNT. Autora: Dra. Leidi Tamara Véliz Guerra." plus a content version.
7. **States.** Explicit empty, no-match and loading states. A no-match must not look like an all-clear.
8. **Accessibility.** Visible focus ring; `aria-live` region for search result updates; semantic headings and buttons; `prefers-reduced-motion`; safe-area padding for the bottom bar; text scaling without horizontal scroll; `lang="es"`.
9. **Navigation.** Keep the five destinations with a neutral active state.
10. **Diagrams and doses.** Point markers get a 44px hit area, each with a list entry using the same code; dose strings in mono, verbatim, never recomputed.
11. **Wide layout.** A centered readable column; do not stretch phone cards across the viewport.
12. **Home.** One search field, then a compact list of routes (Fármacos, Síntomas, Edad), then secondary reference (puntos y microsistemas, prevención, frutoterapia, ozonoterapia, referencias, créditos).

**Acceptance tests** (run them, do not assume): every file in the service worker list exists; the app loads with the network off after first visit, including fonts; each of the six numeric rules triggers for every bracket it partly covers; no contrast pair below 4.5:1 for text or below 3:1 for control borders; no element smaller than 44px; no `font-weight: 500`, `box-shadow` or `gradient` left in `app.css`.

## 11. Working rules the user gave (apply them)

- Label unverified content at the start of the sentence: **Inference**, **Speculation**, **Unverified**. If any part of a response is unverified, label the whole response.
- If something cannot be verified, say so ("I cannot verify this", "I do not have access to that information"). Do not guess or fill gaps; ask for clarification when information is missing.
- Do not paraphrase or reinterpret the user's input unless asked.
- Label any claim using "prevent", "guarantee", "will never", "fixes", "eliminates" or "ensure that" unless it is sourced.
- Claims about LLM behavior, including your own, must be labeled Inference or Unverified.
- If you break these rules, say: "Correction, I previously made an unverified claim. That was incorrect and should have been labeled."
- Answer in English. The PWA interface is Spanish.
- The user's code conventions: JSDoc on every function; at least two `console.log` test calls per function; files runnable offline; run submitted code before commenting on it. My first prototype did **not** follow the JSDoc and console.log conventions; apply them in the refactor.
- In the phased design loop, end with at most two validation questions.

## 12. Suggested first message to Grok

> I am continuing a project from another assistant. Read `GROK_CONTEXT_PEDIAMNT.md`, then the project `DESIGN.md`. Do not start coding yet. First, confirm you have read both, list anything in section 9 you would resolve differently, and audit `css/app.css` and `js/data-store.js` in the current repo. Then propose the refactor in the order of section 10, starting with the rule-engine fix.
