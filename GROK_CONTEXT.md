# PediaMNT Work Context for Grok

## Purpose

This document gives Grok enough context to continue work on PediaMNT without re-reading the full repository or assuming that uncommitted work is complete.

PediaMNT is a dependency-free, Spanish-language, offline-first PWA for quick reference in pediatric Natural and Traditional Medicine. It is based on the supplied clinical manual and is implemented with native HTML, CSS, JavaScript modules, JSON data files, and a service worker.

## Product objective

PediaMNT should function as a calm clinical lookup instrument rather than a wellness or marketing page.

Verified product requirements from the repository design documents:

- Search is search-first.
- Supported global search covers drugs and pathologies/symptoms.
- Acupuncture points belong to a separate dedicated route; global search does not currently index points.
- The interface is dark-mode-only.
- Contraindication and warning information must retain the manual's existing hard-blocking behavior.
- Therapy colors are semantic labels, not decoration or navigation states.
- Desktop layouts may use two related columns, but phone layouts must remain single-column.
- The existing bottom navigation and safe-area behavior must remain usable.

Source of truth:

- [DESIGN.md](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/DESIGN.md)
- [DESIGN_PEDIAMNT.md](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/DESIGN_PEDIAMNT.md)
- [README.md](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/README.md)

## Architecture

The app uses:

- [index.html](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/index.html): app shell and fixed bottom navigation.
- [css/app.css](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/css/app.css): visual system and responsive rules.
- [js/app.js](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/js/app.js): application initialization.
- [js/router.js](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/js/router.js): hash-based screen routing.
- [js/data-store.js](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/js/data-store.js): JSON loading and lookup logic.
- [js/screens/](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/js/screens): one module per screen.
- [sw.js](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/sw.js): offline shell and clinical-data caching.
- [data/](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/data): JSON content extracted from the manual.

There is no package manifest or build step. Run the app through HTTP, not `file://`, because it loads JSON with `fetch()`.

```bash
python3 -m http.server 8000
```

## Design workflow used

The work used the repository design documents before implementation. The selected skill approach was:

- Taste/frontend design for existing-app hierarchy, responsive behavior, and restrained UI.
- design-anti-slop for a conceptual, structural, and visual audit.
- design-system for token and component consistency.
- Hallmark-style preservation/comparison principles for screenshots and changed-file audits.
- Motion and gesture skills were not used because no substantial gesture or choreography work was part of the task.

The design work was not treated as a blank-site build. It preserved existing routes, screen modules, clinical data, contraindication logic, and PWA behavior.

The design direction was:

1. Use search as the primary home action.
2. Replace the generic two-column home card grid with a compact route list.
3. Keep secondary manual references outside the primary lookup hierarchy.
4. Use neutral surfaces, thin borders, and restrained therapy accents.
5. Remove the theme toggle and retain dark mode only.
6. Preserve large touch targets and visible keyboard focus.
7. Keep fixed navigation above page content on narrow screens.

## Work completed

Completed and directly checked work includes:

- Created [DESIGN.md](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/DESIGN.md).
- Updated the home screen to present:
  - a search field;
  - Fármacos;
  - Síntomas;
  - Edad;
  - secondary manual references.
- Updated dark-only visual tokens and responsive styles.
- Removed hidden theme-toggle markup and theme-toggle CSS.
- Fixed the extra unmatched CSS closing brace.
- Raised the fixed navigation stacking context to `z-index: 50` with `isolation: isolate`.
- Bumped the PWA service-worker cache name to `mnt-pediatrica-v4`.
- Added a global search screen for drugs and symptoms/pathologies.
- Preserved existing router calls and `data-go` behavior.

## Verification performed

Empirical checks completed:

- JavaScript syntax checks passed for `js/app.js`, `js/screens/home.js`, `js/router.js`, and `js/screens/search.js`.
- CSS brace counts were balanced: 135 opening braces and 135 closing braces.
- Stale `theme-toggle`, `themeInput`, and `data-theme` references were searched and removed from the active HTML/CSS.
- Search for "aspirina" returned a drug result and opened `#/search?query=aspirina&q=aspirina`.
- Bottom-navigation routes were exercised for `#/drug`, `#/pathology`, `#/age`, and `#/acupuncture`.
- A 390x844 Playwright viewport successfully opened `#/drug` after the navigation stacking fix.
- A cache-busted stylesheet computed `.tabbar` with `z-index: 50` and `isolation: isolate`.
- Desktop and mobile screenshots were saved under [artifacts/design-review/](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/artifacts/design-review).

The local HTTP server used for browser validation was stopped.

## Review findings handled

All selected code-review comments were resolved:

1. Removed the unmatched CSS closing brace.
2. Raised the fixed mobile navigation above page content.
3. Removed theme-toggle markup from the app shell.
4. Removed stale theme-toggle CSS.
5. Updated the service-worker cache name so shell assets can refresh.

## Current worktree

The repository has both pre-existing and in-session changes. Grok should preserve them and inspect diffs before editing.

At handoff, key modified files include:

- `css/app.css`
- `index.html`
- `js/app.js`
- `js/data-store.js`
- `js/router.js`
- `js/screens/drug-search.js`
- `js/screens/home.js`
- `js/screens/pathology.js`
- `js/utils.js`
- `sw.js`

There is also a deleted `icons/favicon.ico` and untracked `js/screens/search.js`.

Do not assume deletion or modification ownership without reviewing the current diff. Use [DESIGN.md](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/DESIGN.md) as the design source of truth and [DESIGN_PEDIAMNT.md](/media/Datos/Programacion/Workspaces/GithubSSH/pediamnt/DESIGN_PEDIAMNT.md) as the compact token/component specification.

## Recommended next steps for Grok

1. Start from a clean HTTP server and verify the browser at 390x844 and 1440x900.
2. Unregister the old PWA service worker and clear old caches before comparing screenshots.
3. Run route tests for home, search, drugs, symptoms, age, acupuncture, and detail screens.
4. Verify contraindication and hard-blocking behavior against `data/contraindications.json`.
5. Audit contrast, focus states, touch targets, text scaling, and horizontal overflow.
6. Inspect the full diff rather than assuming every changed file belongs to the redesign.
7. Do not add a light theme or reintroduce the theme toggle.
8. Do not claim point-search behavior until global search is deliberately extended to acupoints.

## Accuracy rules for continuation

- Do not present a design inference as a verified fact.
- Distinguish repository evidence, browser observations, and inference.
- Run the smallest direct test covering a change before making broader claims.
- Shift left: detect a parsing or routing problem before adding more UI.
- Preserve clinical wording and existing safety logic.
- Use no build-system or dependency changes unless the user explicitly requests them.
- Keep new changes consistent with the static PWA architecture.
