import { Router } from 'express';
import Section from '../models/Section.js';

const router = Router();

// GET /api/content -> { sections: { mission: {...}, greaterBlessing: {...}, ... } }
router.get('/', async (_req, res, next) => {
  try {
    const docs = await Section.find().sort({ order: 1 }).lean();
    const sections = Object.fromEntries(
      docs.map(({ _id, __v, createdAt, updatedAt, ...rest }) => [rest.key, rest])
    );
    res.set('Cache-Control', 'public, max-age=60');
    res.json({ sections });
  } catch (err) {
    next(err);
  }
});

router.get('/:key', async (req, res, next) => {
  try {
    const doc = await Section.findOne({ key: req.params.key }, { __v: 0 }).lean();
    if (!doc) return res.status(404).json({ error: 'Section not found' });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

export default router;
