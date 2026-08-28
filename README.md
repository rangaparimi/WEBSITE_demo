# WEBSITE_demo

A minimal, zero-dependency personal website template. One HTML file, one CSS
file — open in a browser and it works. Replace the placeholder content with
your own name, bio, and links.

## Features

- Responsive single-page layout
- Avatar, about, skills, and contact sections
- Pure HTML + CSS — no build step, no JavaScript, no npm
- Deploys to GitHub Pages in seconds

## File structure

```
WEBSITE_demo/
├── index.html   # page content and markup
└── style.css    # all styling
```

## Quick start

```bash
git clone https://github.com/<your-username>/WEBSITE_demo.git
cd WEBSITE_demo
open index.html        # macOS
# or: xdg-open index.html  (Linux)
# or double-click index.html in Explorer (Windows)
```

## Customising

All editable content lives in `index.html`. Find and replace each placeholder:

| Placeholder | Replace with |
|---|---|
| `Your Name` | Your full name |
| `Software Developer · Based Somewhere` | Your title and location |
| `you@example.com` | Your email address |
| `https://github.com/` | Your GitHub profile URL |
| `https://linkedin.com/` | Your LinkedIn profile URL |
| The `<ul>` inside `#skills` | Your own skill list items |
| `https://via.placeholder.com/140` | A real photo URL or local path |

To change colours, open `style.css` and update the `#2c3e50` values to any hex
colour you like. All headings, the header background, and link colours share
that single value.

## Deployment

### GitHub Pages (free, recommended)

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch → main → / (root)**.
4. Your site is live at `https://<your-username>.github.io/WEBSITE_demo/`.

### Any static host

Upload the two files (`index.html` and `style.css`) to any static hosting
service — Netlify Drop, Vercel, Cloudflare Pages, or a plain web server. No
build step required.

### Local dev server (optional)

If you prefer a live-reload workflow:

```bash
# Python 3
python -m http.server 8080
# then open http://localhost:8080
```

## Contributing

Bug reports and small improvements are welcome. Open an issue or a pull request.
Keep changes focused — this template is intentionally minimal.

## License

[MIT](LICENSE)
