import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import { submitContact, getMessages, markRead } from '../controllers/contactController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages sent. Please wait 15 minutes.' },
});

const validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('body').trim().notEmpty().withMessage('Message body is required').isLength({ max: 5000 }),
  body('subject').optional().trim().isLength({ max: 200 }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }
    next();
  },
];

router.post('/',         contactLimiter, validateContact, submitContact);
router.get('/',          protect, getMessages);
router.patch('/:id/read', protect, markRead);

export default router;
