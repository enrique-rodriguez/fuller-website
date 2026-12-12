import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Message, { TOPICS } from '../models/Message.js';

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many messages sent. Please try again later.' },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body) {
  const errors = {};
  const str = (v) => (typeof v === 'string' ? v.trim() : '');
  const data = {
    name: str(body.name),
    email: str(body.email),
    phone: str(body.phone),
    address: str(body.address).slice(0, 300),
    topic: TOPICS.includes(body.topic) ? body.topic : 'general',
    message: str(body.message),
  };
  if (!data.name) errors.name = 'Please tell us your name.';
  else if (data.name.length > 100) errors.name = 'Name is too long.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.phone.length > 40) errors.phone = 'Phone number is too long.';
  if (data.message.length < 10) errors.message = 'Please write a little more (at least 10 characters).';
  else if (data.message.length > 4000) errors.message = 'Message is too long.';
  return { data, errors };
}

// POST /api/contact
router.post('/', limiter, async (req, res, next) => {
  try {
    // Honeypot field: real visitors never fill it in.
    if (req.body?.website) return res.status(201).json({ ok: true });

    const { data, errors } = validate(req.body || {});
    if (Object.keys(errors).length) return res.status(400).json({ error: 'Validation failed', errors });

    await Message.create(data);
    res.status(201).json({ ok: true });
  } catch (err) {
    next(err);
  }
});

export default router;
