import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRouter      from './routes/auth.js';
import portfolioRouter from './routes/portfolio.js';
import contactRouter   from './routes/contact.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// ── Security & parsing ───────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin:      process.env.CLIENT_URL || 'http://localhost:5173',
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
