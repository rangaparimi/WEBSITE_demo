# RANGAA DIGITALS — Sign Factory Website

A premium, interactive single-page website for RANGAA DIGITALS, a sign boards and printing agency based in Kakinada, Andhra Pradesh.

## Features

- **3D animated hero** — Three.js wireframe geometries with mouse-parallax
- **Rotating CSS 3D cube** — in the About section
- **3D flip cards** — for the six service offerings
- **Scroll reveal animations** and counter stats
- **Contact form** with graceful local fallback when the backend is offline
- **Google Maps embed** for the Kakinada factory address
- **WhatsApp float button** for instant customer enquiries
- **Fully responsive** — mobile menu, stacked layouts on small screens

## Structure

```
index.html        — single-page frontend
style.css         — all styles (dark/gold business theme)
main.js           — Three.js, typed text, reveal, counter, form
backend/
  server.js       — Express contact form API (Node ≥ 18)
  package.json
.gitignore
```

## Running the frontend

Open `index.html` in any browser — no build step required. Or serve locally:

```sh
npx serve .
```

## Running the backend

```sh
cd backend
npm install
npm start          # production
npm run dev        # with auto-reload (nodemon)
```

The backend listens on `http://localhost:3000` and accepts `POST /api/contact` with JSON body `{ name, phone, email, service, message }`. Enquiries are saved to `backend/enquiries.json` (git-ignored).

To enable email notifications, add nodemailer to `package.json` and uncomment the `transporter` block in `server.js`, then set environment variables:

```
SMTP_HOST=smtp.gmail.com
SMTP_USER=you@gmail.com
SMTP_PASS=your-app-password
NOTIFY_EMAIL=info@rangaadigitals.com
```

## Deploying

- **Frontend** — GitHub Pages, Netlify, or any static host.
- **Backend** — Render, Railway, or any Node.js host. Set `PORT` env var if needed; update the `fetch` URL in `main.js` to point to the deployed backend URL.
