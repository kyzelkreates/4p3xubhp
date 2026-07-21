# Release QA report — R1

Release date: 19 July 2026  
Artifact: 4P3X AI™ Unbreakable Audio System Twin  
Deployment target: static hosting / Netlify

## Passed checks

| Check | Result | Evidence |
| --- | --- | --- |
| HTML structure and integrity wording | Pass | 108 unique IDs; control targets, local links, render assets and non-certification wording validated |
| Accessibility basics | Pass | 47 buttons with explicit types; seven images with alt attributes and intrinsic dimensions |
| JavaScript syntax | Pass | `app.js`, `sw.js` and browser interaction suite parsed by Node |
| CSS parse | Pass | 420 top-level rules parsed by a browser-oriented CSSOM implementation |
| Manifest and hosting configuration | Pass | JSON manifest and Netlify TOML parsed successfully |
| Offline asset register | Pass | Service-worker cache paths resolved against the release |
| Served routes | Pass | Ten core routes and image assets returned HTTP 200 from a clean local server |
| Interaction runtime | Pass | Hardware products/views/components, calculators, software events, reconnection, blueprints, gallery, tour, navigation and contrast mode exercised in an instrumented DOM |
| Render asset integrity | Pass | Three sRGB PNGs inspected: 1672×941 family hero; two 1448×1086 product renders |

## Browser automation status

`tests/qa.cjs` is a full Playwright interaction suite. It was prepared and syntax-checked, but Chromium was not available in the release environment and its binary download endpoint returned an empty archive. Therefore this report does **not** claim that Playwright or pixel/layout automation ran here. Run it in CI or on the deployment preview before public launch.

## Product evidence boundary

This QA report covers the digital showcase, not physical product qualification. The hardware dimensions, material candidates, release window, acoustic output, battery runtime, ingress, radio performance and age fit remain engineering targets. Do not manufacture, market as certified, or rely on the “Unbreakable” name as a safety claim until the required CAD, prototype, child-use, acoustic, battery, transport, radio/EMC, chemical, ingress and conformity evidence is complete.
