# Architecture

## Overview

This is a static, multi-page HTML site — no framework, no build tool, no
server-side code. Every page is a self-contained `.html` file that shares one
stylesheet (`style.css`) and one script (`script.js`). This is deliberate: a
demo/marketing site for a small manufacturer doesn't need a bundler, a
component framework, or a backend, and keeping it to plain files means anyone
can open `index.html` and understand the whole site immediately.

## Structure

```
index.html      Home page — hero, product-line summary, B2B/B2C summary, CTA
about.html      Company story, timeline, factory capabilities
services.html   Detailed breakdown of the three product lines + order process
clients.html    Dedicated B2B vs. B2C page with a comparison table
contact.html    Contact info + client-side-only quote request form
style.css       Single shared stylesheet for all pages
script.js       Mobile nav toggle + demo contact-form submit handler
```

There is no shared header/footer partial system (no includes, no templating)
because plain HTML has no native way to do that without a build step or
server-side include. Each page repeats the same header/nav/footer markup.
This is the one deliberate trade-off in the project:

- **Pro:** zero build tooling, works by opening the file directly, trivial to
  deploy anywhere that serves static files.
- **Con:** the header/nav/footer block must be edited in five places if it
  changes. For a site this size that's an acceptable cost; if the page count
  grows past ~8–10 pages, migrating to a static-site generator (e.g. Eleventy,
  Astro) or a templating build step would be the natural next step, purely to
  de-duplicate that shared markup — not because plain HTML stops working.

## Design decisions

- **One CSS file, custom-property driven.** Colors, spacing radius, and
  shadows are defined once as CSS custom properties at the top of
  `style.css` (`--navy`, `--orange`, `--radius`, etc.) so the whole site's
  look can be re-themed by changing a handful of values.
- **Content is organized around the two questions a manufacturing site needs
  to answer fast:** *what do you make* (`services.html`) and *who do you sell
  to* (`clients.html`). The B2B/B2C distinction gets its own page with a
  comparison table instead of being folded into "About," since it's a
  primary navigation decision for a visitor (am I a wholesale buyer or a
  walk-in customer?).
- **The contact form is intentionally not wired to a backend.** `script.js`
  intercepts the submit event and shows a static confirmation message. This
  keeps the site fully static (no server, no API keys, nothing to deploy
  besides files) while still demonstrating the intended UX. Connecting it to
  a real form endpoint (e.g. Formspree, a serverless function, or a mail
  API) is a drop-in change to that one handler.
- **No JavaScript framework or dependency manager.** `script.js` is ~20 lines
  of vanilla JS for the mobile nav toggle and the form handler — there's
  nothing here that justifies the overhead of `npm install`.

## Extending this site

- **New page:** copy any existing page, keep the header/nav/footer block
  identical, update the `<title>`/`<meta description>`, set the matching nav
  link's `class="active"`, and add the link to the footer's "Site" column and
  the four other pages' nav.
- **New product line / service:** add a `.card` inside the relevant
  `grid-3`/`grid-2` block in `services.html` or `index.html`.
- **Real contact form:** replace the `preventDefault` handler in
  `script.js` with a `fetch()` call to a form-handling endpoint, or remove
  the handler entirely and point the `<form>`'s `action` at that endpoint
  directly (simplest option if a backend already exists).
