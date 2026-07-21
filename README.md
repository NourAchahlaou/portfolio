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
