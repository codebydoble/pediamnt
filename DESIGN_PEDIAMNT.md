---
version: alpha
name: PediaMNT Design System
description: A dark-only, Spanish-language clinical quick-reference system for pediatric Natural and Traditional Medicine (NTM). It borrows Apple's discipline (one interactive voice, surface steps instead of chrome, no decorative shadow) and Oura's semantic color and serif/sans split, then applies them to a safety-first lookup tool where red exists only for contraindications and chroma otherwise means "which therapy family".

colors:
  canvas: "#0F1416"
  surface-1: "#171E21"
  surface-2: "#1E2629"
  surface-3: "#262F33"
  scrim: "#000000"
  hairline: "#2A3438"
  border-control: "#6B7A80"
  ink: "#E8ECEE"
  ink-secondary: "#9BAAB0"
  ink-muted: "#8A999F"
  action: "#E8ECEE"
  on-action: "#0F1416"
  focus-ring: "#FFFFFF"
  phyto: "#5B9B6B"
  phyto-surface: "#16261C"
  phyto-text: "#9BD4AB"
  homeo: "#8B6FB3"
  homeo-surface: "#211A2C"
  homeo-text: "#C6B3E0"
  acu: "#4A8FBF"
  acu-surface: "#16232D"
  acu-text: "#9FC7E8"
  api: "#C99A3E"
  api-surface: "#2B2110"
  api-text: "#E8C374"
  danger: "#C7433F"
  danger-surface: "#2A1618"
  danger-text: "#F0A6A3"

typography:
  screen-title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.3px
  section-title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.2px
  title:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.2px
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: -0.17px
  body-strong:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.17px
  body-sm:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.1px
  caption:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  caption-strong:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0
  eyebrow:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 1px
  tag:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.1px
  button:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.17px
  nav-label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  none: 0px
  sm: 8px
  md: 12px
  lg: 18px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  tap: 44px

components:
  app-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.section-title}"
    rounded: "{rounded.none}"
    height: 56px
    padding: "{spacing.sm} {spacing.md}"
  patient-context-bar:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    height: 60px
    padding: "{spacing.xs} {spacing.md}"
  patient-chip:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    height: 44px
    padding: "{spacing.xs} {spacing.md}"
  patient-chip-selected:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    height: 44px
    padding: "{spacing.xs} {spacing.md}"
  search-field:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    borderColor: "{colors.border-control}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: "{spacing.sm} {spacing.lg}"
  result-card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  list-row:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    height: 56px
    padding: "{spacing.sm} {spacing.md}"
  tag-phyto:
    backgroundColor: "{colors.phyto-surface}"
    textColor: "{colors.phyto-text}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xxs} {spacing.xs}"
  tag-homeo:
    backgroundColor: "{colors.homeo-surface}"
    textColor: "{colors.homeo-text}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xxs} {spacing.xs}"
  tag-acu:
    backgroundColor: "{colors.acu-surface}"
    textColor: "{colors.acu-text}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xxs} {spacing.xs}"
  tag-api:
    backgroundColor: "{colors.api-surface}"
    textColor: "{colors.api-text}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xxs} {spacing.xs}"
  tag-neutral:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "{spacing.xxs} {spacing.xs}"
  banner-contraindication:
    backgroundColor: "{colors.danger-surface}"
    textColor: "{colors.danger-text}"
    borderColor: "{colors.danger}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  banner-precaution:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    borderColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: "{spacing.sm} {spacing.lg}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.border-control}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: "{spacing.sm} {spacing.lg}"
  button-override:
    backgroundColor: "{colors.danger-surface}"
    textColor: "{colors.danger-text}"
    borderColor: "{colors.danger}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: 48px
    padding: "{spacing.sm} {spacing.lg}"
  tab-bar:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.nav-label}"
    rounded: "{rounded.none}"
    height: 64px
  tab-item-active:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-label}"
    rounded: "{rounded.none}"
    height: 64px
  diagram-frame:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-secondary}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  point-marker:
    backgroundColor: "{colors.acu}"
    textColor: "{colors.canvas}"
    borderColor: "{colors.canvas}"
    rounded: "{rounded.full}"
    size: 28px
  point-marker-selected:
    backgroundColor: "{colors.acu}"
    textColor: "{colors.canvas}"
    borderColor: "{colors.focus-ring}"
    rounded: "{rounded.full}"
    size: 28px
  dose-line:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs} {spacing.sm}"
  guided-step:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  bottom-sheet:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  source-footer:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg} {spacing.md}"
---

## Overview

PediaMNT is a tool a pediatrician opens between patients, often at night, often one-handed. The design job is the opposite of a marketing site: it has to get out of the way, answer in two taps, and make one kind of information impossible to miss. The system therefore follows two rules taken from the reference files and one rule added for safety.

From Apple (attached `DESIGN_APPLE.md`): **one interactive voice, and surface steps instead of chrome.** Apple carries every "click me" signal in a single blue, separates sections by changing the surface color rather than drawing borders, and allows exactly one shadow. PediaMNT keeps the structure and changes the values for a dark-only clinical tool: the interactive voice is a bone-white pill, sections are separated by a step from `{colors.canvas}` to `{colors.surface-1}`, and there are zero shadows, because shadows do not read on near-black.

From Oura (attached `DESIGN_OURA.md`): **color carries meaning, never decoration, and serif is for feeling while sans is for facts.** Oura keeps its earth-tone ramps off buttons and reserves them for bands and data. PediaMNT keeps its four therapy-family hues off buttons and uses them only as modality tags. Big statements (screen titles) are set in a serif; everything a clinician reads for a decision (doses, ages, rules) is set in Inter.

Added for safety: **exactly one alarm color.** Red (`{colors.danger}`) is used for contraindications and nothing else. Precautions are marked with an icon, a label and a weight change, not a second alarm hue. The reason is alert fatigue: published work on drug-alert interfaces reports very high override rates when alerts are noisy, so the system spends its single loud signal only where the manual says "do not use".

**Key Characteristics:**
- Dark mode only. There is no light theme and no theme toggle.
- The UI is Spanish (`lang="es"`). This document is in English; all microcopy examples are given in Spanish.
- Quick-reference, not instruction: no onboarding carousels, no long-form lessons, no gamification.
- A persistent **Patient Context Bar** (age bracket) lives under the app bar on every screen, so contraindications are evaluated before the clinician opens a detail page.
- Bone-white (`{colors.action}`) is the only interactive fill. Hue is reserved for meaning: four therapy families and one danger color.
- Diagram-first on the acupuncture and microsystem screens: the diagram is the hero, the chrome recedes.
- Offline-first includes typography: fonts are self-hosted and cached, never fetched from a CDN at run time.

## Research Basis

Evidence legend: **Verified** means found in a source during this research. **Inference** means my reasoning from verified facts. **Proposal** means a design decision of mine. **Not verified** means I looked and could not confirm it.

| Site | Verified | Pattern taken | Not verified |
|---|---|---|---|
| Epocrates | App Store listing: drug monographs with adult and pediatric dosing, contraindications and black box warnings; an interaction checker for up to 30 medications; a herbs and supplements database with known interactions; weight- and age-based dosing calculators | Age-aware lookup; herbal/natural entries treated as first-class reference content with their own interaction warnings | Its actual colors, type and layout (listing text only, no screenshots reviewed) |
| Medscape | A third-party summary (not Medscape itself) lists four interaction severities: Contraindicated, Serious - Use Alternative, Monitor Closely, Minor | A small fixed severity ladder. PediaMNT uses three tiers: Contraindicación, Precaución, Información | Visual styling of those tiers |
| Oura | Oura's own blog: the redesigned app uses color to signal body states from biometrics; three tabs (Today, Vitals, My Health) | Color as state, not decoration; a small number of top-level destinations; one "big thing" per view | Any dark-theme tokens for the app (the blog says nothing about dark mode). Also a conflict: your attached file describes a cream website, while a community-derived file from the same website describes black `#000000`. I could not determine which is current |
| Ada | Listing and review: guided conversational Q&A, search for a primary symptom first, follow-up questions, a condition library, exportable PDF report, Spanish supported | Optional guided mode (`guided-step`): one question per screen | Visual tokens |
| UpToDate | Its design page: drug information is nearly half of all searches and is reachable directly from the search box; about a third of daily searches are on mobile | Search-first home with typed results grouped by kind; drug lookup is the fastest path | Visual tokens |
| Doximity | Its blog: a cross-linked content design; on desktop the assistant sits in a right-hand sidebar beside the work | Cross-links between drug, pathology and point; side-by-side layout on wide screens | Mobile visual tokens |
| Mayo Clinic | Only a community-derived file (not official): white institutional nav, blue service actions, yellow notice band, serif display with sans body | A calm institutional tone and a persistent source/authorship line | Anything official |
| Healthline | Nothing usable. Results contained only a third-party portfolio concept | None. Excluded from decisions | All of it |
| Headspace | 2024 rebrand by Italic Studio with a custom typeface and illustration at the core of the identity. A community-derived token file reports one saturated action color and no second one | Borrow only the restraint of a single action color. Illustration style not adopted | Official tokens; fit with a clinical audience |
| One Medical | The site was designed by an agency and the app handles booking, reminders and messaging | None. Excluded from decisions | Visual tokens |

Supporting evidence used in the safety pattern: the FDA boxed-warning format places a bold heading and summary inside a box and points to the full prescribing information; AAFP notes that physicians may still use professional judgment with a boxed warning; research on drug-alert interfaces reports alert fatigue with high override rates; Penn Medicine and UNC publish web standards that target WCAG AA contrast.

## Colors

> Contrast ratios below were computed with a script (WCAG 2.x relative luminance), not estimated.

### Surfaces
- **Canvas** (`{colors.canvas}` #0F1416): the page. Near-black with a faint cool bias, carried over from the existing prototype so the new system is a refinement, not a reskin.
- **Surface 1** (`{colors.surface-1}` #171E21): cards, list rows, the tab bar, the patient context bar.
- **Surface 2** (`{colors.surface-2}` #1E2629): raised content inside a card: dose lines, diagram frames, the precaution banner.
- **Surface 3** (`{colors.surface-3}` #262F33): bottom sheets and modal surfaces only.
- **Scrim** (`{colors.scrim}` at 60% alpha): behind sheets.
- **Hairline** (`{colors.hairline}` #2A3438): decorative dividers inside cards and rows. Not used where a boundary must be perceivable.
- **Border Control** (`{colors.border-control}` #6B7A80): borders of interactive controls (search field, secondary button). It is 4.17:1 against the canvas and 3.79:1 against Surface 1, above the 3:1 non-text minimum.

### Text
- **Ink** (`{colors.ink}` #E8ECEE): primary text. 15.60:1 on canvas, 14.20:1 on Surface 1.
- **Ink Secondary** (`{colors.ink-secondary}` #9BAAB0): supporting text. 7.75:1 on canvas, 7.05:1 on Surface 1, 6.43:1 on Surface 2.
- **Ink Muted** (`{colors.ink-muted}` #8A999F): hints, placeholders, inactive tab labels, source lines. 5.74:1 on Surface 1 and 5.23:1 on Surface 2. It replaces the prototype's `#6B7A80`, which measured 4.17:1 on canvas and 3.79:1 on Surface 1 and therefore fails AA for text.

### Interactive
- **Action** (`{colors.action}` #E8ECEE) with **On Action** (`{colors.on-action}` #0F1416): the single interactive fill, a bone-white pill with dark text at 15.60:1. Proposal: this is deliberately not a hue, because every hue in this product already means something (a therapy family or danger). The attached Apple file also uses a neutral fill for its utility buttons and keeps its blue for the primary action; PediaMNT has no conversion action, so the neutral fill takes the primary role.
- **Focus Ring** (`{colors.focus-ring}` #FFFFFF): 2px outline, 2px offset, on every focusable element.

### Therapy families (tags and markers only, never buttons)
Each family has a border/marker hue, a dark surface and a light text color. All four text/surface pairs measure above 8.7:1.

| Family | Marker | Surface | Text | Ratio |
|---|---|---|---|---|
| Fitoterapia and plant-based | `{colors.phyto}` | `{colors.phyto-surface}` | `{colors.phyto-text}` | 9.34:1 |
| Homeopatía | `{colors.homeo}` | `{colors.homeo-surface}` | `{colors.homeo-text}` | 8.75:1 |
| Acupuntura and point-based | `{colors.acu}` | `{colors.acu-surface}` | `{colors.acu-text}` | 9.00:1 |
| Apiterapia | `{colors.api}` | `{colors.api-surface}` | `{colors.api-text}` | 9.41:1 |

Unverified: the manual's modality grid has 16 rows, and the mapping of all 16 into these four families plus neutral still needs a pass over `data/modality_grid.json` and a clinical read. Anything that does not clearly belong uses `{component.tag-neutral}`.

### Safety
- **Danger** (`{colors.danger}` #C7433F): border and icon of the contraindication banner. It is 3.80:1 on canvas, enough for a border or icon but not for text.
- **Danger Surface** (`{colors.danger-surface}` #2A1618) and **Danger Text** (`{colors.danger-text}` #F0A6A3): banner fill and banner text, 8.72:1.

There is no success green, no warning amber and no info blue. A green "OK" next to a therapy would collide with the Fitoterapia family and could read as an endorsement. Absence of a warning is shown as absence.

### Gradients
None. Depth comes from surface steps.

## Typography

### Font family
- **Source Serif 4** (600): screen titles and section titles only. Serif for feeling.
- **Inter** (400 / 600 / 700): every other piece of text. Sans for facts.
- **JetBrains Mono** (400): acupuncture point codes (`P7`, `PC6`) and dose lines, because digits and units must align.
- All three are open-source and are stand-ins for nothing proprietary, so no substitution note is needed.
- Unverified: confirm that the subset you ship renders `á é í ó ú ü ñ ¿ ¡` correctly in all three families before release.

### Hierarchy

| Token | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `{typography.screen-title}` | 28px | 600 | 1.15 | -0.3px | One per screen |
| `{typography.section-title}` | 22px | 600 | 1.2 | -0.2px | App bar title, section heads |
| `{typography.title}` | 20px | 600 | 1.25 | -0.2px | Card titles, guided questions |
| `{typography.body}` | 17px | 400 | 1.47 | -0.17px | Default reading text |
| `{typography.body-strong}` | 17px | 600 | 1.3 | -0.17px | Drug names, list rows |
| `{typography.body-sm}` | 15px | 400 | 1.45 | -0.1px | Secondary lines |
| `{typography.caption}` | 13px | 400 | 1.4 | 0 | Source lines, age ranges |
| `{typography.caption-strong}` | 13px | 600 | 1.3 | 0 | Patient chips |
| `{typography.eyebrow}` | 12px | 700 | 1.2 | 1px | Uppercase section overlines |
| `{typography.tag}` | 12px | 600 | 1 | 0.1px | Modality tags |
| `{typography.button}` | 17px | 600 | 1 | -0.17px | Buttons |
| `{typography.nav-label}` | 12px | 600 | 1 | 0 | Tab labels |
| `{typography.mono}` | 14px | 400 | 1.4 | 0 | Codes and doses |

### Principles
- **Body is 17px, not 15.** The attached Apple file runs paragraphs at 17px to set a "reading, not scanning" pace; for a tired reader at night it is also the safer floor. The prototype's 13.5px and 15px reading text is retired.
- **Nothing under 12px,** and nothing under 13px unless it is a tag or a tab label.
- **No weight 500.** Steps are 400, 600 and 700, as in both reference files. The prototype used 500 in a few places.
- **Slight negative tracking above 15px** to keep headlines tight, and none at 13px and below.
- **All sizes in `rem`,** so the user's system font scaling works. Layouts must survive 200% text scaling without horizontal scroll.
- **Tabular numerals** on doses and ages so columns line up.

## Layout

### Spacing
Base unit 8px. Tokens: `{spacing.xxs}` 4 · `{spacing.xs}` 8 · `{spacing.sm}` 12 · `{spacing.md}` 16 · `{spacing.lg}` 24 · `{spacing.xl}` 32 · `{spacing.xxl}` 48. `{spacing.tap}` (44px) is the minimum touch target. Screen gutters are `{spacing.md}`. Gap between cards is `{spacing.sm}`. Gap between sections is `{spacing.lg}`.

### Screen skeleton (phone)
1. **App bar** (`{component.app-bar}`), 56px, with a title and one optional action.
2. **Patient context bar** (`{component.patient-context-bar}`), 60px, sticky. Five chips: Recién nacido, Lactante, Transicional, Escolar, Adolescente. Tapping a chip sets the patient bracket for the whole session. This is the tap-the-bracket decision, promoted from a single screen to global state.
3. **Content** on `{colors.canvas}`, with groups sitting on `{colors.surface-1}` cards.
4. **Tab bar** (`{component.tab-bar}`), 64px plus the safe-area inset. Five destinations: Inicio, Fármacos, Síntomas, Edad, Puntos.

Proposal: keep five tabs. Oura's redesigned app has three; PediaMNT has three entry points plus two reference areas, and collapsing them would add a tap to the most common task.

### Grid
Single column up to 767px. Cards are full width. Modality tables are single column. Age rows are full width with a chevron.

### Whitespace
Tighter than Apple and Oura, deliberately. Those systems use whitespace as a pedestal for photography; here density is a feature because the reader is scanning. The rhythm is: 16px inside cards, 12px between cards, 24px between groups.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | Canvas, no border | Page |
| Step | `{colors.surface-1}` fill, optional 1px `{colors.hairline}` | Cards, rows, bars |
| Raised | `{colors.surface-2}` fill | Content nested in a card |
| Overlay | `{colors.surface-3}` fill plus `{colors.scrim}` at 60% | Bottom sheets |
| Frosted | Bar fill at 80% alpha with `backdrop-filter: saturate(180%) blur(20px)` | App bar and tab bar when content scrolls under them |

**No drop shadows anywhere.** Apple allows a single shadow for product photography; PediaMNT has no product photography, so it has none. On near-black, shadows are invisible and only add paint cost. Separation comes from the surface step.

Unverified: `backdrop-filter` performance on low-end Android devices. Every frosted bar must fall back to a solid `{colors.surface-1}` fill when the property is unsupported or when the device is in a power-saving mode.

## Shapes

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0 | Bars and full-bleed bands |
| `{rounded.sm}` | 8px | Dose lines and small inner elements |
| `{rounded.md}` | 12px | Reserved; not used by current components |
| `{rounded.lg}` | 18px | Cards, rows, banners, diagram frames, sheets |
| `{rounded.pill}` | 9999px | Every action and every tag: buttons, chips, search, tags |
| `{rounded.full}` | 9999px | Point markers |

One grammar, as in the Apple file: pills mean "you can act on this" or "this is a label"; 18px rounded rectangles mean "this is a container". The prototype's 6 / 10 / 16px radii are retired.

## Components

### Navigation and context

**`app-bar`** — 56px, canvas, `{typography.section-title}`. Frosted when content scrolls beneath it. Back affordance is a 44×44px chevron button on the left.

**`patient-context-bar`** — sticky under the app bar. Contains the five `patient-chip`s in a horizontally scrollable row and no other controls. When no bracket is chosen, a one-line prompt replaces nothing: chips are simply all unselected and content shows a quiet hint ("Elige la edad del paciente para comprobar contraindicaciones").

**`patient-chip` / `patient-chip-selected`** — 44px tall pills. Selected state inverts to `{colors.action}` on `{colors.on-action}`. Selection is never communicated by color alone: the selected chip is also the filled one and has a check glyph.

**`tab-bar`** — five items, icon above label. Active item uses `{colors.ink}` for icon and label; inactive uses `{colors.ink-muted}`. The prototype colored the active tab with the Acupuntura blue, which is the same hue as a therapy family and would read as "acupuncture" on every screen. Active state is now neutral.

### Search and lists

**`search-field`** — 48px pill. Placeholder: "Buscar fármaco, síntoma o punto". Results are grouped under eyebrow headings (FÁRMACOS, SÍNTOMAS, PUNTOS) with a small type glyph per row. Proposal, from the UpToDate finding that drug information is the most common search: drug matches always list first.

**`result-card`** — the shared card from Phase 2. Structure, top to bottom: optional banner, title (`{typography.body-strong}`), one supporting line (`{typography.body-sm}`), then a foot row of tags. Banner always precedes treatment content.

**`list-row`** — for age brackets, systems and points: 56px, title left, chevron right, optional mono code chip on the left for points.

**`tag-phyto`, `tag-homeo`, `tag-acu`, `tag-api`, `tag-neutral`** — dot plus label, never color only. A tag is never the only carrier of meaning and is never tappable. The prototype showed an "indicated" dot in the Fitoterapia green for every modality row; that collides with the tag meaning. "Indicado" is now a filled ink dot and "No indicado" a hollow one.

**`dose-line`** — a single line on Surface 2 in `{typography.mono}`, used for quantities such as "5 cc cada 8 horas" and "10 gotas en medio vaso de agua". It is a verbatim copy of the manual's wording, never recomputed.

### Safety

**`banner-contraindication`** — red border, danger fill, danger text, a stop icon, the label "CONTRAINDICACIÓN" in `{typography.eyebrow}`, then the manual's own sentence verbatim (for example: "No utilizar homeopatía en menores de 6 meses."), then a source line ("Manual, Recomendaciones para el uso correcto de MNT en edades pediátricas"). Full width, non-collapsible, never shrinks into a badge. See *Hard-blocking behavior* below.

**`banner-precaution`** — Surface 2 fill, a 4px left rule in `{colors.ink-secondary}`, a triangle icon, the label "PRECAUCIÓN", then the manual's sentence verbatim. Example from the manual's Hegu point: "Puede ser abortivo por lo que hay que tener cuidado en las adolescentes embarazadas." Not dismissible, but it does not block content.

**`button-override`** — "Ver información de todos modos". Danger-outlined pill, visually quieter than the banner, placed directly under it.

### Actions

**`button-primary`** — bone pill, 48px. Used once per view at most.
**`button-secondary`** — outlined pill. Press state for every button: `transform: scale(0.95)` for 120ms, as in the Apple file.

### Diagrams

**`diagram-frame`** — Surface 2, 18px radius, 16px padding. The diagram is SVG drawn with `currentColor` strokes in `{colors.ink-secondary}`.

**`point-marker` / `point-marker-selected`** — 28px visible circle, 44×44px invisible hit area. Selected state adds a 2px `{colors.focus-ring}` ring. Each marker has an adjacent list row with the same code, so the diagram is never the only way to reach a point.

Note: the prototype's marker coordinates are illustrative. Real coordinates must come from converting the manual's 21 embedded WMF images to SVG.

### Guided mode (optional, later)

**`guided-step`** — one question per screen: age, then complaint, then results. A progress row of dots, a Back pill, and a summary screen at the end. Modeled on Ada's flow of search-a-symptom-first and one-question-at-a-time. Proposal: ship this after the reference screens are solid; it is not part of the quick-reference core.

### Trust

**`source-footer`** — every detail screen ends with: "Fuente: Manual para la atención integral al paciente en edad pediátrica con modalidades de MNT. Autora: Dra. Leidi Tamara Véliz Guerra." plus the app's content version. Proposal: a visible source line in place of a medical-review badge, which I could not verify as a pattern in the sites researched.

## Hard-blocking behavior

The Phase 1 decision was that contraindications are a hard-blocking layer. This section turns that into a testable spec.

| State | Trigger | What the user sees |
|---|---|---|
| No context | No age bracket chosen | Content is visible. A quiet hint asks for an age. No banners can be evaluated |
| Clear | Bracket chosen; no rule matches the item | Content visible. No "all clear" message |
| Blocked | A contraindication rule matches the bracket and the item's modality | `banner-contraindication` at the top; treatment details are collapsed behind `button-override` |
| Acknowledged | User taps "Ver información de todos modos" | Banner stays pinned at the top of the scroll area; content shows with a 3px `{colors.danger}` rule on its left edge |
| Precaution | A precaution sentence applies | `banner-precaution` above content; content visible |

Rules:
1. **One alarm.** Only contraindication rules use red. The prototype has 15 rule sentences; six have numeric age thresholds in code.
2. **Blocked is a collapse, not a deletion.** AAFP notes that physicians may use professional judgment even with a boxed warning, so the clinician can always read on, but the banner travels with the content.
3. **The banner leads, and the words are the manual's.** Heading, verbatim rule, source, in that order, following the FDA boxed-warning anatomy of a bold heading and summary inside a box.
4. **Acknowledgement is not stored.** The app keeps only the chosen age bracket for the session. It keeps no patient identifiers, no history of overrides and no per-patient data.
5. **Silence is not safety.** When nothing matches, the screen says nothing. If a message is needed, it is: "No hay contraindicaciones registradas en el manual para esta edad. Esto no sustituye el juicio clínico." The prototype's wording "Sin contraindicaciones registradas para esta edad" can be read as an all-clear and is replaced.
6. **Severity is never color alone.** Icon shape (stop versus triangle), a text label, and position all carry it.

## Acupuncture and microsystem screen

Apple's tiles put photography first; here, the **diagram is the photograph**. Frame it, give it the widest space on the screen, and let every other element recede.

- Three tabs: Cuerpo (18 puntos), Oreja china, Mano (Dr. Yoo).
- Tabs are text pills, selected state is filled bone, as with the patient chips.
- Tapping a marker opens a bottom sheet (`{component.bottom-sheet}`) with: the point code in mono, the name, Localización, Zona de influencia, Utilización, then any precaution banner.
- The needle rule ("No utilizar agujas en menores de 10 años") is evaluated against the patient bracket on this screen; see Known Gaps for a conflict in the source.
- Below the diagram, a plain list of the same points so the screen works without the diagram.

## Motion

- Press: `scale(0.95)`, 120ms, ease-out.
- Screen change: 150ms opacity fade only. No slides, no parallax.
- Bottom sheet: 200ms translate from bottom, scrim fades with it.
- `prefers-reduced-motion: reduce` removes the scale and the sheet translate, leaving opacity only.
- No looping animation anywhere.

## Accessibility

- **Contrast:** body text 15.60:1 against canvas; smallest secondary text 5.23:1. Everything listed in Colors was computed, not estimated. Target is WCAG AA as a floor; primary reading text exceeds AAA.
- **Not color alone:** severity, selection, indicated status and modality all have a shape, label or fill difference in addition to hue.
- **Touch targets:** 44×44px minimum, following the Apple file. Proposal: 48px for `button-override` and `button-primary`.
- **Focus:** visible 2px `{colors.focus-ring}` outline on every focusable element, including diagram markers.
- **Language:** `<html lang="es">`; `aria-label`s in Spanish; banners use `role="alert"` only when they appear after an interaction, and `role="note"` on initial render so a screen reader is not flooded.
- **Text scaling:** `rem` units; verify at 200%.
- Unverified: screen-reader behavior of the SVG diagrams has not been tested.

## Responsive Behavior

| Name | Width | Changes |
|---|---|---|
| Small phone | ≤ 419px | Single column. Chips scroll horizontally. Title drops to 26px |
| Phone | 420–767px | Single column. Content max 480px, centered |
| Tablet | 768–1023px | Two-column card grids. Tab bar stays at the bottom |
| Desktop | ≥ 1024px | Proposal: master-detail. List on the left (360px), detail on the right, patient context bar spans the top. Doximity's desktop assistant sits beside the working content in a similar arrangement. Tab bar becomes a left rail |

## Do's and Don'ts

### Do
- Use `{colors.action}` for every interactive fill and nothing else.
- Keep red for contraindications only.
- Quote the manual's words verbatim in every rule, dose and precaution.
- Evaluate the patient's age bracket before the user opens a detail screen.
- Separate sections by a surface step; use hairlines only inside cards.
- Set reading text at 17px, and never below 12px.
- Self-host fonts and cache them in the service worker.
- Give every therapy family tag a dot and a label.
- Keep the diagram the largest element on the acupuncture screen.

### Don't
- Don't add a light theme.
- Don't introduce a success green, a warning amber or an info blue.
- Don't color the active tab with a therapy-family hue.
- Don't use weight 500.
- Don't add shadows.
- Don't round anything except with the documented grammar: 18px containers, pills for actions and labels.
- Don't paraphrase clinical wording, or compute a dose the manual does not state.
- Don't show a "safe" or "all clear" message.
- Don't store anything about a patient.
- Don't load fonts, icons or scripts from a CDN at run time.

## Changes from the current prototype

| Area | Prototype (CSS written earlier in this conversation) | This system |
|---|---|---|
| Muted text | `#6B7A80`, measured 4.17:1 on canvas and 3.79:1 on cards | `{colors.ink-muted}` `#8A999F`, 5.74:1 on cards |
| Active tab | Acupuntura blue | Neutral ink |
| "Indicated" dot | Fitoterapia green on every modality row | Filled versus hollow ink dot |
| Age check | Only after opening a drug detail page | Global patient context bar, evaluated before opening any detail |
| No-result copy | "Sin contraindicaciones registradas para esta edad" | "No hay contraindicaciones registradas en el manual para esta edad. Esto no sustituye el juicio clínico." |
| Fonts | Loaded from Google Fonts, not in the service worker cache | Self-hosted WOFF2, listed in the cache |
| Reading size | 13.5px to 15px | 17px body, 15px secondary |
| Weights | 500 in some rules | 400 / 600 / 700 |
| Radii | 6 / 10 / 16px | 8 / 18px and pills |
| Pathology lines | Raw manual lines with leading dashes | Cleaned into list items; indications and age limits on their own line, doses in `dose-line` |

## Iteration Guide

1. Change one component at a time and reference it by its YAML key (`{component.banner-contraindication}`).
2. Variants live as separate keys (`-selected`, `-active`); document only default and pressed states.
3. Use `{token.refs}` everywhere; never inline a hex in component CSS.
4. When in doubt about emphasis, step the surface before adding a border or a color.
5. When in doubt about a color, use none. Hue is reserved for meaning.
6. Any new warning-like content must first be placed in the tier table (contraindication, precaution, information) and must not create a fourth tier.
7. Re-run the contrast check whenever a color token changes.

## Known Gaps

- **Source inconsistency that affects the blocking layer.** The manual's rules say needles are not to be used under 10 years, yet its pathology sections list "Acupuntura para mayores de 7 años" (and for sinusitis, "mayores de 6 años"). If the blocking layer enforces the 10-year rule, it will contradict the pathology content. This needs a decision from the author before the layer is treated as clinically final.
- The age bracket ranges in the prototype (for example Lactante as 29 days to 1 year) and the month cutoffs used by the rule engine are my estimates, not figures stated as exact boundaries in the manual.
- Mapping the 16 modalities to four color families needs clinical review.
- Oura's dark-theme tokens were not verifiable. The dark palette here is built from the Apple and Oura files you attached plus the existing prototype, and is not a copy of any app.
- Mayo Clinic, Healthline, Headspace and One Medical: visual details could not be confirmed from official sources; their influence on this document is limited to what is stated in the Research Basis table.
- Marker coordinates on all three diagrams are placeholders until the WMF images are converted.
- Not tested: backdrop blur performance, screen-reader behavior of the diagrams, and rendering of Spanish diacritics in the chosen font subsets.
- Form validation and error states are not defined because the app has no forms.
