import express from 'express';
import { read, write } from '../lib/datastore.js';

// Streets: market and NPC interactions
const router = express.Router();

// GET returns NPCs and items
router.get('/', async (req, res, next) => {
  try {
    const npcs = (await read('npcs')) || [];
    const items = (await read('items')) || [];
    res.json({ npcs, items });
  } catch (err) {
    next(err);
  }
});

// Simulate buying from an NPC
router.post('/buy', async (req, res, next) => {
  try {
    const { npcId, itemId, qty = 1, characterId } = req.body || {};
    if (!npcId || !itemId || !characterId) {
      return res.status(400).json({ error: 'Missing npcId, itemId or characterId' });
    }

    const npcs = (await read('npcs')) || [];
    const items = (await read('items')) || [];
    const chars = (await read('characters')) || [];

    const npc = npcs.find((n) => n.id === Number(npcId));
    const item = items.find((i) => i.id === Number(itemId));
    const character = chars.find((c) => c.id === Number(characterId));

    if (!npc || !item || !character) return res.status(404).json({ error: 'npc, item or character not found' });

    const total = item.price * Number(qty);
    if (character.cash < total) return res.status(400).json({ error: 'Insufficient funds' });

    character.cash -= total;
    await write('characters', chars);

    res.json({ success: true, spent: total, character });
  } catch (err) {
    next(err);
  }
});

export default router;
