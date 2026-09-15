# FlexCraft Sign Works — Demo Business Website

A static, no-build demo website for a fictional manufacturing company that
runs flex printing and a sign-making factory, selling both **wholesale to
businesses (B2B)** and **direct to individuals (B2C)**. Built as a reference
site for what this kind of manufacturer's web presence could look like —
FlexCraft Sign Works is not a real company.

## Pages

| File            | Purpose                                                              |
|------------------|-----------------------------------------------------------------------|
| `index.html`     | Home — overview of the three product lines and the B2B/B2C split     |
| `about.html`     | Company story, timeline, and factory capabilities                    |
| `services.html`  | Flex printing, sign making, and custom fabrication in detail          |
| `clients.html`   | Dedicated B2B vs. B2C breakdown, with a side-by-side comparison table |
| `contact.html`   | Contact info and a static quote-request form                         |
| `style.css`      | Shared stylesheet for all pages                                      |
| `script.js`      | Mobile nav toggle + demo contact-form handler                        |

## Running locally

No build step or dependencies. Either:

- Open `index.html` directly in a browser, or
- Serve the folder so relative links behave the same as they will when
  deployed, e.g. `python -m http.server 8000` and visit
  `http://localhost:8000`.

## Deploying

Static HTML/CSS/JS — deploy anywhere that serves files, e.g. GitHub Pages
(repo **Settings → Pages → Deploy from branch**), Netlify, or Vercel. No
environment variables or server-side code are required.

## Content notes

- All contact details (phone, email, address) are placeholders.
- The contact form has no backend — it only shows a confirmation message
  client-side (see `script.js`). Wiring it to an actual mail service or
  form-handling endpoint is the natural next step for a real deployment.

See [`ARCHITECTURE.md`](ARCHITECTURE.md) for how the site is structured and
the reasoning behind it.
