# Architecture

A static, single-page personal website. No build step, no framework, no
backend, no dependencies.

## Structure

| File | Purpose |
|---|---|
| `index.html` | All page content and markup — one page, three sections (`#about`, `#skills`, `#contact`) inside a `header` / `main` / `footer` layout |
| `style.css` | All styling, linked from `index.html` via a single `<link>` tag |
| `README.md` | Usage instructions for whoever forks/clones the template |

There is no JavaScript, no templating, and no asset pipeline — `index.html`
and `style.css` are served as-is.

## Data flow

None. The page is static markup; there is no client-side state, no API calls,
and no server. Content is edited directly in `index.html`.

## Deployment

Designed to be served as static files from any host. The README documents
GitHub Pages (repo **Settings → Pages → Deploy from branch → main**) as the
zero-config option — Pages serves `index.html` from the repo root with no
build step.

## Extending this site

Because there's no build tooling, adding anything beyond a second static page
(more sections, a script, a bundler, a framework) is a structural change, not
a config change — decide that up front rather than growing it incrementally.
