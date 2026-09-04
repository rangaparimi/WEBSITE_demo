# Architecture

A single-page static personal website. No build step, no framework, no runtime dependencies — open `index.html` in a browser and it works.

## File layout

```
index.html   — page markup (header, about, skills, contact, footer)
style.css    — all styles (loaded via <link> from index.html)
```

## Page structure

`index.html` is divided into three top-level elements:

| Element    | Contents |
|------------|----------|
| `<header>` | Avatar image, name (`<h1>`), tagline |
| `<main>`   | Three `<section>` cards: About, Skills, Contact |
| `<footer>` | Copyright line |

## Design decisions

**No JavaScript.** The page is purely HTML + CSS. Interactivity is not needed; removing JS eliminates a whole class of load, parsing, and security concerns.

**No build tooling.** There is nothing to install, compile, or bundle. A fresh clone is immediately deployable.

**Single CSS file.** The site is small enough that splitting styles would add indirection with no benefit. All rules live in `style.css`, ordered top-to-bottom matching the DOM structure (reset → body → header → main → sections → footer).

**System font stack.** `system-ui, -apple-system, Segoe UI, Roboto, sans-serif` renders native to the OS — no font download, no flash of unstyled text, no external dependency.

**Max-width constraint on `main`.** `max-width: 700px` keeps line lengths readable on wide screens without media queries.

## Deployment

Any static host works. GitHub Pages is the zero-config option: repo **Settings → Pages → Deploy from branch → main**.

## Customisation points

All user-specific content lives in `index.html`:

- Profile photo URL (`.avatar` `src`)
- Name and tagline in `<header>`
- Bio paragraph in `#about`
- Skills list items in `#skills`
- Email, GitHub, and LinkedIn href values in `#contact`
