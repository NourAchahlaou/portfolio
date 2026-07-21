import { Message } from '../models/index.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { sendContactEmail } from '../lib/mailer.js';

// POST /api/contact  (public)
export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, subject, body } = req.body;

  const msg = await Message.create({ name, email, subject, body });

  // Fire-and-forget email — don't let SMTP failure block the response
  sendContactEmail({ name, email, subject, body }).catch(err =>
    console.error('Mail send failed:', err.message)
  );

  res.status(201).json({ message: 'Message received', id: msg._id });
});

// GET /api/contact  (admin)
export const getMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 }).lean();
  res.json(messages);
});

// PATCH /api/contact/:id/read  (admin)
export const markRead = asyncHandler(async (req, res) => {
  const msg = await Message.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true }
  );
  if (!msg) return res.status(404).json({ message: 'Not found' });
  res.json(msg);
});
