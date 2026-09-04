# Architecture

A single-page static website. No framework, no build step, no dependencies.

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

## Styling

`style.css` uses vanilla CSS with no preprocessor.

- Layout: `max-width: 700px` centered column for `<main>`; header and footer span full width.
- Color: `#2c3e50` (dark blue) for header background and headings; `#f7f7f9` page background; white section cards with a subtle box-shadow.
- Typography: system font stack (`system-ui`, `-apple-system`, `Segoe UI`, `Roboto`).
- Responsive: single-column by default; no breakpoints needed at this width.

## Deployment

Drop the two files anywhere that serves static files — a browser opening `index.html` directly, GitHub Pages, Netlify, Vercel, or any plain HTTP server. No compilation or install step.

## Customisation points

All user-specific content lives in `index.html`:

- Profile photo URL (`.avatar` `src`)
- Name and tagline in `<header>`
- Bio paragraph in `#about`
- Skills list items in `#skills`
- Email, GitHub, and LinkedIn href values in `#contact`
