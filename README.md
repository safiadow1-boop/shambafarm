# ShambaFarm – Farming Assistant for Kenyan Smallholders

A plain full-stack app (no AI services): **React + Tailwind** frontend, **Node/Express** backend, **MongoDB** database.

Features: landing page, **farmer accounts (register / login)**, dashboard with saved check history and weekly chart, **Symptom Checker**, **Farm Q&A**, **Crop Guides** (maize, tomatoes, potatoes, beans, kale), About, and Contact (messages saved in MongoDB). Guests can use every tool; logged-in farmers get their history saved to their account.

## 1. Get a MongoDB database
Pick one:
- **MongoDB Atlas (free, hosted):** https://www.mongodb.com/atlas -> create a free cluster -> Database Access: add a user -> Network Access: allow your IP (or 0.0.0.0/0 for a host with changing IPs) -> Connect -> Drivers -> copy the connection string and put your password in it.
- **Local MongoDB:** install MongoDB Community and use `mongodb://127.0.0.1:27017/shambafarm`.

## 2. Run locally (VS Code)
Requires Node.js 18+.

```bash
cd shambafarm
npm run install:all
cp backend/.env.example backend/.env     # set MONGODB_URI and JWT_SECRET
npm run dev:backend                      # terminal 1 -> http://localhost:5000
npm run dev:frontend                     # terminal 2 -> http://localhost:5173
```
On first start the server fills the database with the crop guides, disease/pest list and Q&A from `backend/data/`. After that the database is the source of truth: edit it in Atlas/Compass, or clear a collection and restart to re-seed.

Generate a JWT secret: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## API
| Endpoint | Purpose |
|---|---|
| GET /api/health | Status and database connection |
| POST /api/auth/register, /api/auth/login | `{name?, email, password}` -> `{token, user}` |
| GET /api/auth/me | Current user (needs token) |
| GET /api/crops | Crop guides |
| GET /api/diseases?crop=maize | Problems for a crop |
| POST /api/diagnose | `{crop, symptoms[]}` -> top 3 matches (saved to history if logged in) |
| GET /api/checks, DELETE /api/checks | Your saved checks (needs token) |
| GET /api/faq?q=water | Search Q&A |
| POST /api/contact | Saves a message to MongoDB |

## Deploy (single server; Express serves the built frontend)
Works on any Node host (PrimeCloud, a VPS, Render, Railway, etc.).
1. Push to GitHub (`.env` is git-ignored).
2. Create a Node.js app from the repo (Node 18+).
3. Build command: `npm run install:all && npm run build`
4. Start command: `npm start`
5. Set environment variables in the host dashboard: `MONGODB_URI`, `JWT_SECRET`, and `NODE_ENV=production`.
6. If using Atlas, allow your host's IP in Network Access.
7. Open the live URL; `/api/health` should show `"database":"connected"`.

## Notes
- Passwords are hashed with bcrypt; login tokens last 7 days and are stored in the browser.
- Login/register is limited to 20 attempts per 15 minutes per IP. For heavier use, add a proper rate limiter and email verification / password reset.
- Contact messages are stored in the `messages` collection; there is no admin screen yet, so read them in Atlas or Compass.
