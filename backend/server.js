require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Crop, Disease, Faq, Message, User, Check } = require('./models');
const seedCrops = require('./data/crops');
const seedDiseases = require('./data/diseases');
const seedFaq = require('./data/faq');

const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI;
let JWT_SECRET = process.env.JWT_SECRET;
if (!MONGODB_URI) {
  console.error('\nMONGODB_URI is not set. Copy backend/.env.example to backend/.env and add your MongoDB connection string.\n');
  process.exit(1);
}
if (!JWT_SECRET) {
  if (process.env.NODE_ENV === 'production') { console.error('JWT_SECRET must be set in production.'); process.exit(1); }
  JWT_SECRET = 'dev-only-secret-change-me';
  console.warn('Warning: JWT_SECRET not set. Using an insecure development secret.');
}

const app = express();
app.set('trust proxy', 1);
app.use(cors(process.env.CORS_ORIGIN ? { origin: process.env.CORS_ORIGIN.split(',') } : {}));
app.use(express.json({ limit: '100kb' }));

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
const pub = (d) => { const { _id, __v, slug, createdAt, updatedAt, ...rest } = d; return { id: slug, ...rest }; };
const EMAIL = /^\S+@\S+\.\S+$/;

// Very small in-memory limiter for login/register (per IP, 20 tries per 15 min).
const tries = new Map();
function limitAuth(req, res, next) {
  const now = Date.now(), rec = tries.get(req.ip) || { n: 0, t: now };
  if (now - rec.t > 15 * 60 * 1000) { rec.n = 0; rec.t = now; }
  rec.n += 1; tries.set(req.ip, rec);
  if (rec.n > 20) return res.status(429).json({ error: 'Too many attempts. Please wait a few minutes and try again.' });
  next();
}

function auth(required) {
  return (req, res, next) => {
    const h = req.headers.authorization || '';
    if (h.startsWith('Bearer ')) {
      try { req.userId = jwt.verify(h.slice(7), JWT_SECRET).sub; } catch { /* ignore bad token */ }
    }
    if (required && !req.userId) return res.status(401).json({ error: 'Please log in to continue.' });
    next();
  };
}
const sign = (u) => jwt.sign({ sub: String(u._id) }, JWT_SECRET, { expiresIn: '7d' });
const userOut = (u) => ({ id: String(u._id), name: u.name, email: u.email });

app.get('/api/health', (req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

// ----- Accounts -----
app.post('/api/auth/register', limitAuth, wrap(async (req, res) => {
  const name = String(req.body?.name || '').trim().slice(0, 80);
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  if (!name) return res.status(400).json({ error: 'Please enter your name.' });
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' });  if (await User.findOne({ email })) return res.status(409).json({ error: 'An account with this email already exists. Try logging in.' });
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
  res.status(201).json({ token: sign(user), user: userOut(user) });
}));

app.post('/api/auth/login', limitAuth, wrap(async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(String(req.body?.password || ''), user.passwordHash))) {
    return res.status(401).json({ error: 'Incorrect email or password.' });
  }
  res.json({ token: sign(user), user: userOut(user) });
}));

app.get('/api/auth/me', auth(true), wrap(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ error: 'Please log in to continue.' });
  res.json({ user: userOut(user) });
}));

// ----- Content -----
app.get('/api/crops', wrap(async (req, res) => {
  res.json({ crops: (await Crop.find().lean()).map(pub) });
}));

app.get('/api/diseases', wrap(async (req, res) => {
  const crop = String(req.query.crop || '');
  if (!(await Crop.exists({ slug: crop }))) return res.status(400).json({ error: 'Unknown crop.' });
  res.json({ diseases: (await Disease.find({ crops: crop }).lean()).map(pub) });
}));

app.post('/api/diagnose', auth(false), wrap(async (req, res) => {
  const { crop, symptoms } = req.body || {};
  const cropDoc = await Crop.findOne({ slug: String(crop || '') }).lean();
  if (!cropDoc) return res.status(400).json({ error: 'Please choose a crop.' });
  if (!Array.isArray(symptoms) || symptoms.length === 0 || symptoms.length > 30) {
    return res.status(400).json({ error: 'Please select at least one symptom you can see.' });
  }
  const chosen = symptoms.map(String);
  const matches = (await Disease.find({ crops: cropDoc.slug }).lean())
    .map((d) => ({ ...d, matched: d.symptoms.filter((s) => chosen.includes(s)).length, total: d.symptoms.length }))
    .filter((d) => d.matched > 0)
    .sort((a, b) => b.matched - a.matched || b.matched / b.total - a.matched / a.total)
    .slice(0, 3);
  if (req.userId) {
    await Check.create({ user: req.userId, crop: cropDoc.name, problem: matches[0]?.name || 'No match found', matched: matches[0]?.matched || 0 });
  }
  res.json({ matches: matches.map((m) => ({ ...pub(m), matched: m.matched, total: m.total })) });
}));

app.get('/api/faq', wrap(async (req, res) => {
  const words = String(req.query.q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const all = await Faq.find().sort({ order: 1 }).lean();
  const items = all
    .filter((f) => words.every((w) => `${f.q} ${f.a} ${f.category}`.toLowerCase().includes(w)))
    .map((f) => ({ id: String(f._id), category: f.category, q: f.q, a: f.a }));
  res.json({ items });
}));

// ----- Check history (logged-in users) -----
app.get('/api/checks', auth(true), wrap(async (req, res) => {
  const rows = await Check.find({ user: req.userId }).sort({ createdAt: -1 }).limit(50).lean();
  res.json({ checks: rows.map((c) => ({ id: String(c._id), date: c.createdAt, crop: c.crop, problem: c.problem })) });
}));
app.delete('/api/checks', auth(true), wrap(async (req, res) => {
  await Check.deleteMany({ user: req.userId });
  res.json({ ok: true });
}));

// ----- Contact -----
app.post('/api/contact', wrap(async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!String(name || '').trim() || !String(message || '').trim() || !EMAIL.test(email || '')) {
    return res.status(400).json({ error: 'Please provide your name, a valid email and a message.' });
  }
  await Message.create({ name: String(name).slice(0, 100), email: String(email).slice(0, 100), message: String(message).slice(0, 2000) });
  res.json({ ok: true });
}));

const dist = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server. Please try again.' });
});

async function seed() {
  if (!(await Crop.countDocuments())) await Crop.insertMany(seedCrops.map(({ id, ...r }) => ({ slug: id, ...r })));
  if (!(await Disease.countDocuments())) await Disease.insertMany(seedDiseases.map(({ id, ...r }) => ({ slug: id, ...r })));
  if (!(await Faq.countDocuments())) await Faq.insertMany(seedFaq.map(({ id, ...r }, i) => ({ order: i, ...r })));
}

mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
  .then(seed)
  .then(() => app.listen(PORT, () => console.log(`ShambaFarm server on port ${PORT}, MongoDB connected`)))
  .catch((err) => { console.error('Could not start. MongoDB error:', err.message); process.exit(1); });
