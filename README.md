# 4P3X AI™ Unbreakable Audio System Twin

Interactive engineering showcase for:

1. 4P3X AI™ Unbreakable Learning Headphones
2. 4P3X AI™ Unbreakable Learning Buds

Created by Ciaran Kelly and 4P3X AI™. Powered by 4P3X Intelligent AI™. Created by Kyzel Kreates™.

## Included

- Original high-definition product-family, FlexLock™ and retained-bud renders.
- Responsive hardware twin with selectable components, render, engineering, exploded, x-ray, isolate and rotation controls.
- Interactive software twin separating VexSpark™ learner functions from the 4P3X AI™ Safety Agent.
- Drop-energy, safe-listening-dose and battery-runtime screening models with visible equations and limitations.
- Five code-native SVG blueprint sheets.
- Engineering evidence register that separates present concept evidence from planned and independent validation.
- Offline service worker, install manifest, local preferences and Netlify configuration.
- Keyboard navigation, reduced-motion support, high-contrast mode and responsive phone/tablet layouts.

## Run locally

Serve the directory over HTTP so the service worker and install behaviour can operate:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

The project is static and the publish directory is the project root. Upload this directory or ZIP to Netlify, or connect the directory to a repository. No build command or external dependency is required.

## Verification

The release includes repeatable static, served-route, DOM-interaction and Playwright suites in `tests/`.

```bash
python3 tests/static_qa.py
python3 tests/http_qa.py
node --check app.js
```

`tests/dom_qa.cjs` uses jsdom, and `tests/qa.cjs` uses Playwright when those optional QA dependencies are available. Neither is required by the deployed showcase.

## Evidence status

This is an R1 concept and achievable-prototype showcase. Dimensions, release loads, mass, battery life and acoustic behaviour are design targets. It is not a certified product, completed CAD assembly, accredited test report or authorisation to manufacture.

Before physical production, complete parametric CAD and tolerance analysis, child anthropometric studies, instrumented release testing, HATS/coupler acoustic measurement, cell qualification, RF/EMC testing, materials review, ingress testing and applicable conformity assessment.

See `docs/ENGINEERING_BASIS.md`, `docs/DRAWING_REGISTER.md` and `QA_REPORT.md` for the technical baseline and release evidence.
