import { Router } from 'express';
import { Project, Experience, Skill } from '../models/index.js';
import { makeCrud, seedPortfolio } from '../controllers/portfolioController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

// ── Factory: generates GET/POST/PUT/DELETE for each model ────────────────────
const mount = (path, Model) => {
  const { getAll, create, update, remove } = makeCrud(Model);
  router.get(   `/${path}`,      getAll);
  router.post(  `/${path}`,      protect, create);
  router.put(   `/${path}/:id`,  protect, update);
  router.delete(`/${path}/:id`,  protect, remove);
};

mount('projects',   Project);
mount('experience', Experience);
mount('skills',     Skill);

router.post('/seed', protect, seedPortfolio);

export default router;
