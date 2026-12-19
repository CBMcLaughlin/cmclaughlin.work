# cmclaughlin.work

Source code for **[cmclaughlin.work](https://cmclaughlin.work)** — the personal resume and technical dossier website of Connor McLaughlin.

## Overview

A lightweight, zero-build static site presenting my background across **Focal Plane Array (FPA) semiconductor cleanroom processing**, **optical metrology**, and **enterprise IT systems & network administration**, along with homelab architecture and licensing.

## Features & Architecture

- **Zero-Build Static Stack:** Semantic HTML5, custom CSS3 (`normalize.css` + custom design tokens), and vanilla ES6 JavaScript (`Typed.js` for the terminal specialization prompt).
- **Dual Theme System (`Cleanroom` / `Darkroom`):** Warm calibration-sheet light mode and optical-bench dark mode with `prefers-color-scheme` detection and `localStorage` persistence.
- **Interactive FPA Wafer & Reticle Diagram:** Annotated inline SVG optical reticle and `<100>` wafer blueprint with interactive layer isolation, plain-English component explainers, and live pointer stage coordinates.
- **Filterable Experience & Capabilities Dossier:** Onsite/remote career timeline filter, active-section scroll tracking, and `prefers-reduced-motion` accessibility support.

## Repository Structure

```text
.
├── images/
│   └── favicon.png
├── scripts/
│   └── main.js           # Theme toggle, annotated wafer telemetry, filters, scroll-spy
├── styles/
│   ├── normalize.css     # Base CSS reset
│   └── style.css         # Custom properties, layout grid, and component styling
├── index.html            # Main resume & technical dossier page
└── README.md
```

## Local Preview

No build step or package manager is required. Open `index.html` directly in a browser, or run any static file server from the repository root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
