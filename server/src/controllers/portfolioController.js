import { Project, Experience, Skill } from '../models/index.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { SEED_EXPERIENCE, SEED_PROJECTS, SEED_SKILLS } from '../constants/seedData.js';

// ── Generic CRUD factory ─────────────────────────────────────────────────────
export const makeCrud = (Model) => ({

  getAll: asyncHandler(async (req, res) => {
    const docs = await Model.find().sort({ order: 1, createdAt: -1 }).lean();
    res.json(docs);
  }),

  create: asyncHandler(async (req, res) => {
    const doc = await Model.create(req.body);
    res.status(201).json(doc);
  }),

  update: asyncHandler(async (req, res) => {
    const doc = await Model.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  }),

  remove: asyncHandler(async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  }),
});

// ── Seed from CV data ────────────────────────────────────────────────────────
export const seedPortfolio = asyncHandler(async (req, res) => {
  await Promise.all([
    Project.deleteMany(),
    Experience.deleteMany(),
    Skill.deleteMany(),
  ]);

  await Promise.all([
    Experience.insertMany(SEED_EXPERIENCE),
    Project.insertMany(SEED_PROJECTS),
    Skill.insertMany(SEED_SKILLS),
  ]);

  res.json({ message: 'Portfolio seeded from CV data' });
});
