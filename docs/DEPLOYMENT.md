# Deployment & Build

ARCO is a pure static web application deployed to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`).

## Repository layout

- `index.html`: Static entry point and metadata.
- `arco-styles-r4.css`: Application stylesheet.
- `arco-runtime-r4.js`: Core client runtime (`ArcoLoader`, `ArcoAudio`, `ArcoIcons`, `ArcoVisual`, `ArcoNotation`, `ArcoDialogs`, app router, `ArcoPractice`, `ArcoPlacement`, `ArcoDuelEngine`, `ArcoDuel`, `ArcoI18n`, `ArcoMusic`, `ArcoEngagement`, `ArcoInstall`).
- `data/`: Split data bundles (`curriculum.js` loaded upfront; `duel-bank.js`, `legacy-questions.js`, `locale-en.js`, and `locale-de.js` loaded on demand).
- `assets/art/`: Extracted WebP scene illustrations (`piano.webp`, `score.webp`, `city.webp`, `duel.webp`).
- `icons/`, `favicon.ico`, `apple-touch-icon.png`: App icons and crawler fallbacks.
- `site.webmanifest`, `sw.js`: PWA manifest (`id: "./"`, `start_url: "./"`, `scope: "./"`) and Service Worker.

## Local commands

```sh
# Sync sw.js cache key with current asset hashes after editing static files
python build.py --sync-sw

# Validate HTML, manifest, assets, SRI, data bundles, and SW cache version
python build.py --check

# Run dependency-free Python data & release integrity tests
python tests/smoke_test.py

# Assemble clean publishable files into dist/
python build.py --dist dist
```

## GitHub Pages setup

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. Pushing to `main` automatically runs validation/tests and deploys only the clean `dist/` artifact without exposing `tests/`, `docs/`, or build scripts.
