import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Admin } from '../models/index.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const signToken = (admin) =>
  jwt.sign(
    { id: admin._id, username: admin.username },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'username and password required' });
  }

  // password is select:false in schema — must explicitly include it
  const admin = await Admin.findOne({ username }).select('+password');
  if (!admin || !(await bcrypt.compare(password, admin.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  res.json({ token: signToken(admin), username: admin.username });
});

// GET /api/auth/me
export const getMe = asyncHandler(async (req, res) => {
  res.json({ username: req.user.username });
});

// POST /api/auth/seed  — idempotent, only creates if no admin exists
export const seedAdmin = asyncHandler(async (req, res) => {
  const exists = await Admin.findOne({});
  if (exists) return res.status(400).json({ message: 'Admin already exists' });

  const { username = 'nour', password } = req.body;
  if (!password) return res.status(400).json({ message: 'password is required' });
  if (password.length < 8) return res.status(400).json({ message: 'password must be at least 8 characters' });

  const hash  = await bcrypt.hash(password, 12);
  const admin = await Admin.create({ username, password: hash });
  res.status(201).json({ message: 'Admin created', username: admin.username });
});
