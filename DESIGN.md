# PediaMNT Design System

## Purpose

PediaMNT is a Spanish-language, offline-first quick reference for pediatric Natural and Traditional Medicine (NTM). A clinician should be able to find a drug equivalency, check the relevant age and contraindication, and reach the source without navigating a marketing-style experience.

**Design direction:** a calm clinical instrument: search-first, legible in a dim environment, and explicit about safety and provenance. Keep the product dark-mode-only. Use Apple's restraint and surface discipline, Oura's semantic approach to color and data, and clinical references' prioritization of lookup and warnings. Do not copy their branding or assume their current app screens use the same design as their websites.

This document is a proposal for the product's visual and interaction language. It does not change clinical content, contraindication rules, or the existing information architecture by itself.

## Research method and confidence

Reviewed live web search results and the official product pages listed below on **2027-01-01**. Search-result snippets were used to locate current official product pages; a page was treated as direct evidence only when its content was accessible. Several sites expose marketing pages rather than app screens, and some pages were access-restricted. Accordingly, the design takeaways below are deliberately narrower than claims about a site's complete visual system.

| Reference | Current evidence reviewed | Useful pattern for PediaMNT | Confidence and boundary |
|---|---|---|---|
| [Epocrates](https://www.epocrates.com/online/interaction-check) | Official search results describe a drug reference and an interaction checker that screens prescription, OTC, and herbal products. The checker page itself did not load during this review. | Put the lookup first; keep warnings attached to the item and its result, not hidden in secondary navigation. Treat natural products as searchable reference entries where the data supports them. | Product capabilities verified from the official listing/search result; current screen layout and visual tokens not verified. |
| [Medscape](https://reference.medscape.com/drug-interactionchecker) | The live checker exposes a drug search and visible result states. Its page lists severity labels including “Contraindicated,” “Serious - Use Alternative,” “Monitor Closely,” and “Minor,” and explains mechanism and possible action. | A result should show the level, reason, and next step together. Use clear headings and a predictable severity order. | Direct page reviewed. Do not import Medscape's severity taxonomy into PediaMNT: use the manual's own rules and terminology. |
| [UpToDate](https://www.uptodate.com/home) | Search results identify it as an evidence-based clinical decision-support resource. The product page was access-restricted in this review. | Keep the common clinical lookup close to the main search entry point; make deeper reference content scannable and source-aware. | Search-result/product description only. Exact search behavior and current visual system not verified. |
| [Doximity Ask](https://www.doximity.com/ask/overview) | The current official page describes structured clinical answers with inline citations, drug information, and comparison/table views. | Link related drug, symptom, modality, and point content; show the source beside the relevant information rather than only in a distant bibliography. | Direct official product page reviewed. Its AI-generated-answer interaction is not a model for generating or changing PediaMNT clinical advice. |
| [Ada](https://ada.com/) | The current site leads with a symptom-assessment action and a medical library described as doctor-created and research-grounded. | Offer an optional guided symptom path, with a clear step and a return to direct search. | Direct official page reviewed. The one-question flow is an interaction inference; this review did not inspect the full in-app assessment. |
| [Mayo Clinic](https://www.mayoclinic.org/) | Search confirms the official patient-information site; direct access was restricted in this review. | Aim for calm hierarchy, plain-language headings, and visible content attribution. | The specific navigation, typography, and colors were not verified; do not treat community-made token files as official. |
| [Healthline](https://www.healthline.com/) | Current homepage groups medically reviewed information by topic and includes trending editorial, tools, and topic hubs. | Use clear section headings and scannable groupings when presenting longer reference material. | Direct homepage reviewed. It is a consumer editorial site, so do not borrow its promotional density or content-feed model. |
| [Oura](https://ouraring.com/app) | Current official app page is a product/marketing page. The page source uses a serif display face with a sans-serif UI face; it does not establish the app's current dark-mode palette. | Use a restrained type contrast and let color communicate the meaning of data or state, not decoration. | The page is not an in-app visual audit. Oura's dark UI was not confirmed in this review; dark mode here is PediaMNT's own product decision. |
| [Headspace](https://www.headspace.com/app) | The current official page promotes guided meditation, sleep, and expert-led programs, with app mockups and an illustration-led presentation. | Borrow the clarity of a guided next step only where it helps a symptom lookup. | Direct page reviewed. Illustration and wellness tone are intentionally not adopted for clinical reference screens. |
| [One Medical](https://health.amazon.com/onemedical) | The current official service page describes in-person/virtual care, an intake sequence, care summaries, and follow-up messaging, including pediatric care. | Make a primary action obvious and explain multi-step flows before the user commits. | Direct page reviewed; this is a care-delivery service, not a drug-reference interface. |

### Research conclusion

The strongest and most transferable evidence is about **task structure**, not a shared health-app palette: Epocrates and Medscape put lookup and interaction results at the center; Doximity makes citations and related content visible; Ada and One Medical use guided entry points; UpToDate and Healthline organize deeper material into scannable reference content.

Oura's live public page does not substantiate a dark app theme. Use Oura as inspiration for restrained type and semantic data color, not as proof of a dark palette. PediaMNT's dark-only decision comes from the product brief and its own design constraints.

## Product principles

1. **Lookup before browsing.** The home experience prioritizes direct search across the supported drug and symptom content.
2. **Safety before treatment detail.** A matching contraindication is visible before the relevant treatment detail. Never soften, paraphrase, or hide the manual's safety language.
3. **Meaning before decoration.** Color has a defined semantic role. Neutral surfaces carry most of the interface.
4. **Source before authority claims.** Show where content came from and distinguish manual content from app navigation or explanatory text. Do not imply independent medical validation.
5. **Fast path and guided path coexist.** Direct lookup remains available; an optional symptom flow must not become a diagnostic promise or a gate to the reference.
6. **One calm action at a time.** Present a clear primary action without consumer conversion patterns, gamification, or unnecessary promotional cards.
7. **Offline is part of the experience.** Typography and all core reference content must remain usable without a network connection.

## Information hierarchy

### Home

1. **Product identity and task context:** PediaMNT, identified as a pediatric NTM reference, without a theme switch or marketing hero.
2. **Primary task:** one search for a drug or symptom. Points remain in their dedicated section until global search indexes them.
3. **Common routes:** Fármacos, Síntomas, and Edad as a compact, labeled list of actions, not three equal feature cards.
4. **Secondary reference:** points/microsystems, prevention, frutoterapia, ozonoterapia, references, and credits grouped below the lookup.
5. **Persistent navigation:** keep the five existing destinations, with a neutral active state and readable labels.

### Search and detail

1. Preserve the user's query and identify the result type.
2. Show age context and a matching contraindication before treatment details.
3. Present the equivalency or relevant manual content in plain language.
4. Keep modality, source, and related references close to the content they qualify.

On narrow screens, use a single reading column and reserve safe-area space for bottom navigation. On wide screens, let the working content use a centered, readable layout with secondary reference links alongside it; do not expand phone-sized cards across the viewport or leave a fixed phone-width canvas pinned to one side.

## Color

Dark-only. Do not add a light theme or theme switcher. Keep surface changes subtle and use borders only when a control needs a perceivable boundary.

| Semantic token | Value | Use |
|---|---|---|
| `canvas` | `#0F1416` | Main page background |
| `surface-1` | `#171E21` | Cards, rows, navigation, patient context |
| `surface-2` | `#1E2629` | Nested content, dose lines, diagram frames |
| `surface-3` | `#262F33` | Modal or bottom-sheet surface |
| `hairline` | `#2A3438` | Decorative separators within grouped content |
| `ink` | `#E8ECEE` | Primary text |
| `ink-secondary` | `#9BAAB0` | Supporting text |
| `ink-muted` | `#8A999F` | Hints, metadata, inactive navigation |
| `action` | `#E8ECEE` | Primary control fill; pair with `on-action` |
| `on-action` | `#0F1416` | Text/icons on the action fill |
| `focus-ring` | `#FFFFFF` | Keyboard and visible focus |

### Semantic accents

Therapy hues are **labels and markers**, not button colors or global navigation colors. A hue must always be paired with a text label or icon; never encode status by color alone.

| Family / state | Marker | Surface | Text |
|---|---|---|---|
| Plant-based / fitoterapia | `#5B9B6B` | `#16261C` | `#9BD4AB` |
| Homeopathy | `#8B6FB3` | `#211A2C` | `#C6B3E0` |
| Acupuncture / points | `#4A8FBF` | `#16232D` | `#9FC7E8` |
| Apitherapy | `#C99A3E` | `#2B2110` | `#E8C374` |
| Contraindication | `#C7433F` | `#2A1618` | `#F0A6A3` |

Red is reserved for contraindications. Precautions use a neutral surface, an explicit label, and an icon; no “all clear” green is needed. Do not use therapy colors for selected tabs, primary actions, or decorative charts.

## Typography

Use a restrained serif/sans split: **Source Serif 4** for screen and section titles; **Inter** for interface and reading text; **JetBrains Mono** for codes and dose strings. Use local/self-hosted font files where available so the PWA remains readable offline; otherwise use the listed system fallbacks. Confirm Spanish glyph coverage before shipping.

| Role | Size / weight | Line height | Use |
|---|---:|---:|---|
| Screen title | 28px / 600 | 1.15 | One clear title per screen |
| Section title | 22px / 600 | 1.2 | App bar and section headings |
| Content title | 20px / 600 | 1.25 | Result and guided-step titles |
| Body | 17px / 400 | 1.47 | Default reading text |
| Emphasized body | 17px / 600 | 1.3 | Drug names and primary list labels |
| Supporting text | 15px / 400 | 1.45 | Secondary descriptions |
| Caption | 13px / 400 | 1.4 | Sources, dates, age ranges |
| Tag / tab label | 12px / 600 | 1.0 | Compact labeled UI only |
| Code / dose | 14px / 400 | 1.4 | Codes and dose strings, with tabular numerals |

Keep long-form content at readable line lengths. Do not use tiny legal text to carry safety-critical information. Support browser text scaling without clipping or horizontal page scrolling.

## Layout and shape

- Use an 8px spacing rhythm: `4, 8, 12, 16, 24, 32, 48px`.
- Keep phone layouts single-column with 16px screen gutters. Use 12px between related cards and 24px between content groups.
- Use 44px as the minimum interactive hit area; common fields and buttons should be at least 48px tall.
- Use 18px rounded rectangles for content containers, 8px for compact nested elements, and full pills for controls and tags.
- Use surface steps and hairlines to group content. No decorative gradients and no drop shadows.
- At tablet/desktop widths, add room for a result list beside detail content only where it preserves the same search-to-answer flow. Do not simply stretch phone cards across the whole viewport.
- Respect device safe areas around fixed navigation and bottom sheets.

## Core components

### Search and results

- Put one prominent search field at the start of the home/lookup task. Suggested Spanish placeholder: **“Buscar fármaco o síntoma”**.
- Group mixed results by content type, with the most relevant drug-equivalency results easy to scan.
- A result row shows a clear title, one short identifying detail, and a labeled modality tag when relevant.
- A result detail presents the applicable age/context, equivalency, and any contraindication before secondary explanatory content.
- Keep search state and result type visible when opening a detail so that users can understand what they selected.
- Provide explicit empty, no-match, and loading states; do not make a no-match state look like a clinical “all clear.”

### Warnings and clinical trust

- A contraindication banner is full-width and appears before the affected treatment detail. Include a text heading, the relevant rule verbatim, and the source context.
- Preserve the existing hard-blocking behavior for contraindicated content. If the product permits viewing through an override, keep the warning visible after acknowledgement.
- A precaution is distinct from a contraindication in both wording and visual prominence; use the manual's own language.
- Never imply that a missing rule means a treatment is safe. Use wording such as “No hay contraindicaciones registradas en el manual para esta edad” only with the needed source/clinical caveat.
- Show the manual's title, author, and content version on detail/reference surfaces. Do not add a “medically reviewed” badge unless that review actually occurred.

### Navigation and patient context

- Keep primary navigation compact and neutral. The selected destination must not use a therapy-family accent.
- Make patient age easy to find wherever age-dependent information is read. Selection must be labeled and persistent for the session; no patient identity or history is required for this design.
- If a context control cannot fit in the app bar, place it in a consistent bar directly below it rather than burying it in a separate setup flow.

### Guided symptom entry

- Offer guided mode as an alternative to direct search, not a replacement.
- Ask one concise, answerable question at a time, show progress and a back action, and permit exit to search.
- End with relevant manual references and related content, not an automated diagnosis or generated treatment recommendation.
- Avoid Headspace-style gamification, streaks, and illustrative characters in clinical decision content.

### Diagrams and doses

- Treat acupuncture and microsystem diagrams as content, not decoration. Pair every interactive point marker with an accessible list entry using the same point code.
- Give point markers a larger invisible hit target than their visible dot.
- Set dose strings apart with a monospaced face and preserve the source wording and units verbatim. Do not calculate or normalize a dose as a visual convenience.

## Interaction and accessibility

- Keyboard focus is always visible; use a high-contrast outline with offset.
- Meet WCAG AA contrast for text and non-text controls. Check actual rendered color pairs, including muted labels, tag text, focus, and disabled states.
- Communicate selected, warning, and contraindication states with text/icon/shape as well as color.
- Honor reduced-motion settings. Keep transitions short and functional; do not animate clinical warnings in a way that delays reading.
- Use semantic headings, buttons, labels, and live regions for search result updates. Ensure touch targets remain large at narrow widths.
- Avoid frosted/blurred fixed bars unless performance and readability are verified on low-end devices; use opaque surfaces as the reliable fallback.

## Voice and content

Use concise, neutral Spanish appropriate for a clinician using a quick reference. Prefer the manual's terminology and quote safety rules rather than rewriting them. Distinguish clearly between:

- content reproduced from the manual;
- interface guidance written for navigation;
- any future editorial explanation, which must be reviewed before it appears as clinical advice.

## Do and don't

**Do**

- Make the main lookup immediately available.
- Put safety information before the treatment detail it affects.
- Give every result a clear type, age context where relevant, and source.
- Use therapy colors consistently and sparingly.
- Keep the dark theme low-glare without sacrificing contrast.

**Don't**

- Add a light theme, decorative gradients, shadows, or wellness-style charts just to make the interface feel “health-related.”
- Copy another brand's colors, icons, illustrations, or proprietary type.
- Treat Oura as verified evidence of an app-wide dark palette.
- Put a warning only in a badge, tooltip, or color stripe.
- Turn absence of contraindication data into a safety guarantee.
- Let a guided symptom flow delay direct search or make diagnostic claims.

## References and review

Design inputs supplied with this task: `DESIGN APPLE.md`, `DESIGN OURA.md`, and `DESIGN_PEDIAMNT.md`. Those files informed the restrained Apple-like hierarchy, Oura-inspired semantic use of color, and PediaMNT-specific clinical constraints. Where a supplied description conflicts with current public evidence, this document records the uncertainty rather than treating the description as verified.

Official sources reviewed:

- [Epocrates interaction checker](https://www.epocrates.com/online/interaction-check)
- [Medscape interaction checker](https://reference.medscape.com/drug-interactionchecker)
- [UpToDate](https://www.uptodate.com/home)
- [Doximity Ask](https://www.doximity.com/ask/overview)
- [Ada](https://ada.com/)
- [Mayo Clinic](https://www.mayoclinic.org/)
- [Healthline](https://www.healthline.com/)
- [Oura app](https://ouraring.com/app)
- [Headspace app](https://www.headspace.com/app)
- [Amazon One Medical](https://health.amazon.com/onemedical)

Recheck live sources before a major visual redesign. Product pages, app screenshots, and feature names can change; do not promote an inference to a verified design fact without reviewing the current screen itself.
