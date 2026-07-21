# Nour Achahlaou — Portfolio v4

MERN stack portfolio with admin CMS. Built with pnpm workspaces.

## Stack

| Layer    | Tech                                           |
|----------|------------------------------------------------|
| Frontend | React 18, Vite 5, Tailwind CSS 3, Framer Motion |
| Backend  | Express 4, Mongoose 8, Nodemailer, Helmet      |
| Database | MongoDB                                        |
| Auth     | JWT + bcrypt                                   |
| Monorepo | pnpm workspaces                                |

## Architecture

```
v4/
├── client/src/
│   ├── api/          # axios instance + namespaced API objects
│   ├── components/   # Navbar, Hero, Experience, Projects, Skills, Contact, Footer, UI
│   ├── context/      # AuthContext (JWT rehydration)
│   ├── hooks/        # useAsync, useTypewriter
│   └── pages/
│       ├── Home.jsx
│       └── admin/    # Login, Dashboard, CrudTab, tabs per entity
│
└── server/src/
    ├── app.js              # Express app factory (testable, separate from boot)
    ├── index.js            # Boot: connect DB → listen
    ├── config/db.js
    ├── constants/seedData.js   # CV data — not embedded in routes
    ├── controllers/            # All business logic
    │   ├── authController.js
    │   ├── portfolioController.js
    │   └── contactController.js
    ├── lib/mailer.js           # Nodemailer singleton
    ├── middleware/
    │   ├── auth.js             # JWT protect
    │   └── errorHandler.js     # asyncHandler + global error handler
    ├── models/index.js
    └── routes/                 # Thin — only path + middleware wiring
        ├── auth.js
        ├── portfolio.js
        └── contact.js
```

## Setup

### 1. Requirements
- Node.js 20.12+ (or 22+)
- pnpm (`npm i -g pnpm`)
- MongoDB local or Atlas URI

### 2. Install
```bash
cd v4
pnpm install
```

### 3. Configure server
```bash
cp server/.env.example server/.env
# Edit server/.env — at minimum set MONGO_URI and JWT_SECRET
```

### 4. Run dev
```bash
pnpm dev
# client → http://localhost:5173
# server → http://localhost:5000
```

### 5. Create admin (first time only)
```bash
curl -X POST http://localhost:5000/api/auth/seed \
  -H "Content-Type: application/json" \
  -d '{"username":"nour","password":"yourpassword"}'
```
Password must be 8+ characters. Endpoint rejects if admin already exists.

### 6. Seed portfolio data
Log in at `/admin` → click **seed from cv** — populates MongoDB from your CV.

## API

| Method | Path                      | Auth     | Description              |
|--------|---------------------------|----------|--------------------------|
| POST   | /api/auth/seed            | public   | Create first admin       |
| POST   | /api/auth/login           | public   | Login → JWT              |
| GET    | /api/auth/me              | required | Verify token             |
| GET    | /api/portfolio/projects   | public   | List projects            |
| POST   | /api/portfolio/projects   | required | Create project           |
| PUT    | /api/portfolio/projects/:id | required | Update project          |
| DELETE | /api/portfolio/projects/:id | required | Delete project          |
| GET    | /api/portfolio/experience | public   | List experience          |
| GET    | /api/portfolio/skills     | public   | List skills              |
| POST   | /api/portfolio/seed       | required | Seed from CV constants   |
| POST   | /api/contact              | public   | Submit contact form      |
| GET    | /api/contact              | required | Admin: list messages     |
| PATCH  | /api/contact/:id/read     | required | Mark message read        |

## Deployment (free tier: Vercel + Render + Atlas)

**1. Database — MongoDB Atlas**
- Create a free M0 cluster at [mongodb.com/atlas](https://mongodb.com/atlas) (if you haven't already — you already have a cluster; just make sure the password was rotated, see security note below).
- Database Access → create/confirm a user scoped to this DB only.
- Network Access → add `0.0.0.0/0` (Render's IPs aren't static on the free tier — this is why a strong, non-guessable password matters).
- Copy the connection string (`mongodb+srv://...`).

**2. Server — Render**
- Push this repo to GitHub (with the fixed `.env.example`, and after rotating the exposed password).
- On [render.com](https://render.com), New → Blueprint → connect the repo. Render will read `render.yaml` at the repo root and configure the service.
- Fill in the `sync: false` env vars in the Render dashboard: `MONGO_URI` (from step 1), `CLIENT_URL` (your Vercel URL — add after step 3, then redeploy), `SMTP_*` and `CONTACT_TO` (for the contact form to email you).
- Deploy. Note the resulting URL, e.g. `https://portfolio-server-xxxx.onrender.com`.
- Free-tier caveat: Render spins the service down after 15 min idle, so the first request after a quiet period takes ~30–50s to wake up. Fine for a portfolio; worth knowing before a recruiter hits it cold.

**3. Client — Vercel**
- On [vercel.com](https://vercel.com), New Project → import the same repo → set **Root Directory** to `client`.
- Framework preset: Vite. Build command `pnpm build` (or `npm run build`), output `dist`.
- Add env var `VITE_API_URL` = `https://<your-render-url>/api`.
- Deploy. Note the resulting URL, e.g. `https://nour-portfolio.vercel.app`.
- Go back to Render → set `CLIENT_URL` to this Vercel URL → redeploy the server so CORS allows it.

**4. First-run admin seed**
- Once both are live, `curl -X POST https://<render-url>/api/auth/seed -H "Content-Type: application/json" -d '{"username":"nour","password":"..."}'`, then log in at `<vercel-url>/admin` and seed the portfolio data.

## Security note

`server/.env` is git-ignored and was never committed. However **`server/.env.example` previously had a real (commented-out) Atlas connection string** committed in the initial commit, and the repo is public — treat that password as compromised and rotate it in Atlas regardless of anything else in this list.

## What's improved over v3

- **Controllers separated from routes** — no business logic in route files
- **`asyncHandler` wrapper** — eliminates try/catch in every controller
- **Global error handler** — Mongoose, JWT, and generic errors all in one place
- **Input validation** — `express-validator` on contact route; model maxlengths
- **`helmet`** — security headers on every response
- **`password: select: false`** — password hash never returned in queries
- **Nodemailer singleton** — transporter created once, not per request
- **Seed data as constant** — `constants/seedData.js`, not embedded in route
- **`useAsync` hook** — replaces copy-pasted loading/error state in every component
- **`useTypewriter` fixed** — stale closure eliminated via ref
- **CrudTab component** — one generic CRUD UI, three tabs just configure it
- **Admin tabs split into files** — Dashboard.jsx is an orchestrator, not a monolith
- **401 interceptor** — expired tokens redirect to login globally
- **Skeleton loaders** — sections show shimmer while fetching, not blank
- **`app.js` separate from `index.js`** — app is importable for future tests
