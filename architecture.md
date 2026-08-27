# Architecture

## Overview

WEBSITE_demo is a static, single-page personal website. There is no build
step, no bundler, no backend, and no runtime dependencies — the browser
renders `index.html` and `style.css` directly.

## Files

- `index.html` — the entire page. One `<header>` (photo, name, tagline)
  followed by a `<main>` containing three `<section>` elements (`#about`,
  `#skills`, `#contact`), and a `<footer>`.
- `style.css` — all styling for the page above. Selectors are scoped to the
  element/class names used in `index.html` (`.avatar`, `.tagline`, `.links`,
  section/header/footer tags); there is no CSS framework or preprocessor.
- `README.md` — usage instructions for editing and publishing the site.

## Data flow

None. Content (name, bio, skills, links) is hardcoded directly in
`index.html`; there is no templating, API, or database.

## Deployment

The site is deployed as-is via GitHub Pages (`Settings → Pages → Deploy from
branch → main`), which serves `index.html` at the repo root. No CI/build
pipeline is involved.

## Extending

Because everything lives in two files, most changes are direct edits:

- New content/sections → add a `<section>` in `index.html` and matching
  rules in `style.css`.
- Interactivity (forms, animations, etc.) would require introducing a
  `script.js` and linking it from `index.html` — none exists today.
