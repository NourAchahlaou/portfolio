import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRouter      from './routes/auth.js';
import portfolioRouter from './routes/portfolio.js';
import contactRouter   from './routes/contact.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Render (and most PaaS) sit behind a reverse proxy that sets X-Forwarded-For.
// Without this, express-rate-limit can't trust that header and either throws
// a validation error or ends up rate-limiting all visitors as one IP.
app.set('trust proxy', 1);

// ── Security & parsing ───────────────────────────────────────────────────────
app.use(helmet());
// CLIENT_URL can be a single origin or a comma-separated list
// (e.g. your Vercel prod domain + Vercel preview domain).
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(o => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json({ limit: '10kb' })); // guard against large payloads

// ── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth',      authRouter);
app.use('/api/portfolio', portfolioRouter);
app.use('/api/contact',   contactRouter);
app.get('/api/health',    (_, res) => res.json({ status: 'ok', ts: Date.now() }));

// ── Error handling (must be last) ────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

export default app;
