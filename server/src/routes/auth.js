import { Router } from 'express';
import { login, getMe, seedAdmin } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/login', login);
router.get('/me',     protect, getMe);
router.post('/seed',  seedAdmin);

export default router;
