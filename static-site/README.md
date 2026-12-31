# Infernal Compendium — Static Site Export

This folder is a self-contained static website with zero backend and zero sign-up required.

## Structure
- `index.html` — Landing page
- `quiz.html` — Interactive quiz with all demon scoring vectors encoded directly on the page (`<script type="application/json" id="infernal-quiz-data">`). Submitting the quiz calls `fetch('./rewards/<demon-id>.json')` and opens `rewards/<demon-id>.html` with personalized scores.
- `compendium.html` — Filterable gallery linking to all 16 separate reward pages
- `rewards/<demon-id>.html` — 16 separate static HTML reward pages
- `rewards/<demon-id>.json` — 16 separate JSON reward payloads fetched by JavaScript
- `assets/images/<demon-id>.jpg` — Full-color demon illustrations

## Adding More Illustrations
To replace any of the 10 illuminated medallion plates (e.g., `buer`, `stolas`, `paimon`) with a custom painting:
1. Place the image at `assets/images/<demon-id>.jpg` (matching the demon ID, e.g., `assets/images/buer.jpg`).
2. Re-run `npm run build:static` from the project root (or update `rewards/<demon-id>.json` and `rewards/<demon-id>.html`).

## Automated GitHub Pages Pipeline
Every push to `main` triggers `.github/workflows/deploy-pages.yml`, which rebuilds `static-site/` and publishes it automatically to GitHub Pages.
