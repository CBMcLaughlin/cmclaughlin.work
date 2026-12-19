# cmclaughlin.work

Source code for **[cmclaughlin.work](https://cmclaughlin.work)** — the personal resume and technical dossier website of Connor McLaughlin.

## Overview

A lightweight, zero-build static site presenting my background across **Focal Plane Array (FPA) semiconductor cleanroom processing**, **optical metrology**, and **enterprise IT systems & network administration**, along with homelab architecture, licensing, and OpenPGP identity verification.

## Features & Architecture

- **Zero-Build Static Stack:** Semantic HTML5, custom CSS3 (`normalize.css` + custom design tokens), and vanilla ES6 JavaScript (`Typed.js` for the terminal specialization prompt).
- **Dual Theme System (`Cleanroom` / `Darkroom`):** Warm calibration-sheet light mode and optical-bench dark mode with `prefers-color-scheme` detection and `localStorage` persistence.
- **Interactive FPA Wafer & Reticle Diagram:** Inline SVG optical reticle and `<100>` wafer map with live pointer stage coordinates and per-die substrate/metrology inspection readouts.
- **Filterable Experience & Capabilities Dossier:** Onsite/remote career timeline filter, active-section scroll tracking, and `prefers-reduced-motion` accessibility support.
- **Cryptographic Identity & Security Endpoints:**
  - [`/pgp/`](pgp/index.html) — OpenPGP public key (`F617EDB8774099AB`), fingerprint copy helpers, and `gpg` import/verification commands.
  - [`.well-known/openpgpkey/`](.well-known/openpgpkey/) — OpenPGP Web Key Directory (WKD) for automatic key discovery.
  - [`.well-known/security.txt`](.well-known/security.txt) — RFC 9116 security contact metadata.

## Repository Structure

```text
.
├── .well-known/
│   ├── openpgpkey/       # OpenPGP Web Key Directory (WKD)
│   └── security.txt      # RFC 9116 security contact & encryption metadata
├── images/
│   └── favicon.png
├── pgp/
│   ├── index.html        # PGP key details, fingerprint, and CLI import guide
│   └── public-key.asc    # ASCII-armored OpenPGP public key
├── scripts/
│   └── main.js           # Theme toggle, reticle telemetry, filters, clipboard helpers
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
