import express from 'express';
import { read, write } from '../lib/datastore.js';

// Travel simulation: pay cost and update region
const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { toCity, characterId } = req.body || {};
    if (!toCity || !characterId) return res.status(400).json({ error: 'Missing toCity or characterId' });

    const chars = (await read('characters')) || [];
    const character = chars.find((c) => c.id === Number(characterId));
    if (!character) return res.status(404).json({ error: 'Character not found' });

    const cost = 100; // flat rate for demo
    if (character.cash < cost) return res.status(400).json({ error: 'Not enough cash to travel' });

    character.cash -= cost;
    character.region = toCity;
    await write('characters', chars);

    res.json({ success: true, to: toCity, cost, character });
  } catch (err) {
    next(err);
  }
});

export default router;
