import express from 'express';
import { read, write } from '../lib/datastore.js';

// Character management: list and create (max 3 slots)
const router = express.Router();
const COLLECTION = 'characters';

router.get('/', async (req, res, next) => {
  try {
    const chars = (await read(COLLECTION)) || [];
    res.json(chars.slice(0, 3));
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, region } = req.body || {};
    if (!name || typeof name !== 'string') {
      return res.status(400).json({ error: 'Invalid name' });
    }
    const all = (await read(COLLECTION)) || [];
    if (all.length >= 3) {
      return res.status(400).json({ error: 'Character slots full (max 3)' });
    }
    const id = (all.length ? Math.max(...all.map((c) => c.id)) : 0) + 1;
    const character = {
      id,
      name,
      region: region || 'Unknown',
      cash: 500,
      xp: 0,
      level: 1,
      stats: { offense: 5, defense: 5 }
    };
    all.push(character);
    await write(COLLECTION, all);
    res.status(201).json(character);
  } catch (err) {
    next(err);
  }
});

export default router;
