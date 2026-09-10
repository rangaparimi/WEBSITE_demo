'use strict';

const express    = require('express');
const cors       = require('cors');
const fs         = require('fs');
const path       = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '20kb' }));

const ENQUIRIES = path.join(__dirname, 'enquiries.json');

function loadAll() {
  try { return JSON.parse(fs.readFileSync(ENQUIRIES, 'utf8')); }
  catch { return []; }
}
function append(entry) {
  const all = loadAll();
  all.push(entry);
  fs.writeFileSync(ENQUIRIES, JSON.stringify(all, null, 2));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/contact', (req, res) => {
  const { name, phone, email, service, message } = req.body ?? {};

  if (!name?.trim() || !phone?.trim() || !email?.trim()) {
    return res.status(400).json({ error: 'name, phone, and email are required.' });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  const entry = {
    id:        Date.now().toString(36),
    name:      name.trim(),
    phone:     phone.trim(),
    email:     email.trim().toLowerCase(),
    service:   service?.trim() || '',
    message:   message?.trim() || '',
    createdAt: new Date().toISOString(),
  };

  try {
    append(entry);
    console.log('[enquiry]', entry.id, entry.name, entry.email);

    // To send email notifications, uncomment and configure:
    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST, port: 587,
    //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    // });
    // await transporter.sendMail({
    //   from: `"RANGAA DIGITALS Website" <${process.env.SMTP_USER}>`,
    //   to:   process.env.NOTIFY_EMAIL || 'info@rangaadigitals.com',
    //   subject: `New Enquiry — ${entry.name}`,
    //   text: JSON.stringify(entry, null, 2),
    // });

    return res.json({ ok: true, id: entry.id });
  } catch (err) {
    console.error('[contact error]', err.message);
    return res.status(500).json({ error: 'Failed to save enquiry.' });
  }
});

// List saved enquiries (basic admin endpoint; protect in production)
app.get('/api/enquiries', (_req, res) => {
  res.json(loadAll());
});

app.get('/health', (_req, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`RANGAA DIGITALS backend on http://localhost:${PORT}`);
});
