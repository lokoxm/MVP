import express from 'express';
import { read } from '../lib/datastore.js';

// Combat simulation skeleton
const router = express.Router();

router.post('/simulate', async (req, res, next) => {
  try {
    const { characterId, npcId } = req.body || {};
    if (!characterId || !npcId) return res.status(400).json({ error: 'Missing characterId or npcId' });

    const chars = (await read('characters')) || [];
    const npcs = (await read('npcs')) || [];

    const character = chars.find((c) => c.id === Number(characterId));
    const npc = npcs.find((n) => n.id === Number(npcId));
    if (!character || !npc) return res.status(404).json({ error: 'Character or NPC not found' });

    // Simple turn-based skeleton: compare offense vs strength
    const charPower = (character.stats && character.stats.offense) || 5;
    const npcPower = npc.strength || 5;

    let outcome = 'draw';
    if (charPower > npcPower) outcome = 'win';
    if (charPower < npcPower) outcome = 'lose';

    const loot = outcome === 'win' ? { cash: Math.floor(npc.reward || 50) } : { cash: 0 };
    const damage = Math.abs(charPower - npcPower);

    res.json({ outcome, loot, damage });
  } catch (err) {
    next(err);
  }
});

export default router;
