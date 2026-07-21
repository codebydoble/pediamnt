# PediaMNT — Manual for Comprehensive Pediatric Patient Care using Natural and Traditional Medicine (NTM) Modalities

Progressive Web App (PWA) for quick reference regarding
Natural and Traditional Medicine (NTM) in pediatric patients, based on the manual:

> Manual designed for comprehensive care of pediatric patients
> using Natural and Traditional Medicine modalities.
> Author: Leidi Tamara Véliz Guerra.
> Developer: Yoandy Doble Herrera

![PWA PediaMNT quick reference regarding
Natural and Traditional Medicine by codebydoble](/assets/images/PediaMNT-preview.png)

## Content

- 60 pharmacological equivalencies (conventional medication ↔ natural product)
- 16 modalities × 5 age groups (indications table)
- 15 contraindication rules, used as a blocking layer
- 18 emergency acupuncture points with location and usage
- Chinese ear microsystem and hand microsystem (Dr. Yoo)
- 9 pathology sections by body system (skin, respiratory,
  cardiovascular, digestive, genitourinary, hemolymphopoietic, endocrine,
  nervous, immune)
- Section on prevention, fruit therapy, and ozone therapy
- Bibliographic references cited in the manual

## Architecture

This uses a simple three-layer pattern—suitable for a prototype but not for a long-term production codebase:

```
data-store.js   → data access (JSON fetching) + simple business logic
(search, filtering, age-based contraindication rules)
router.js       → screen-to-screen routing (no external libraries)
screens/*.js    → one render function per screen; mixes presentation
logic with direct calls to data-store
```

## Folder structure

```
index.html              Main shell + bottom navigation bar
manifest.json           PWA installation manifest
sw.js                   Service worker (offline-first cache)
css/app.css             Design system (dark mode only)
js/
app.js                App initialization
router.js             Screen router
data-store.js         Data loading and querying
screens/
home.js             Home screen (3 entries + quick access)
drug-search.js      Drug search
pathology.js        Search by symptom/system
age.js              Age group selection
acupuncture.js      Points and microsystems (diagram + list)
detail.js           Shared detail screen (with hard-blocking
contraindication banner)
icons/                  PWA installation icons (placeholder)
data/                   Data extracted from the manual (JSON)
```

## How to run locally

This project requires no build step or dependencies. It must be served via HTTP (not `file://`) because it uses `fetch()` to load the JSON data.

```bash
# With Python
python3 -m http.server 8080

# With Node (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.
