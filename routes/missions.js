import express from 'express';
import { read } from '../lib/datastore.js';

// Missions listing and starting
const router = express.Router();
const COLLECTION = 'missions';

// Return all missions
router.get('/', async (req, res, next) => {
  try {
    const missions = (await read(COLLECTION)) || [];
    res.json(missions);
  } catch (err) {
    next(err);
  }
});

// Start a mission by id. Deterministic pseudo logic.
router.post('/:id/start', async (req, res, next) => {
  try {
    const missionId = Number(req.params.id);
    const missions = (await read(COLLECTION)) || [];
    const mission = missions.find((m) => m.id === missionId);
    if (!mission) return res.status(404).json({ error: 'Mission not found' });

    // Optional characterId to influence success
    const { characterId } = req.body || {};
    let successChance = 0.6;
    if (mission.risk === 'low') successChance = 0.9;
    if (mission.risk === 'medium') successChance = 0.7;
    if (mission.risk === 'high') successChance = 0.4;

    // Slight deterministic modifier if character provided
    if (characterId) {
      const chars = (await read('characters')) || [];
      const character = chars.find((c) => c.id === Number(characterId));
      if (character) {
        const offense = (character.stats && character.stats.offense) || 5;
        successChance += (offense - 5) * 0.02; // each offense point +2%
      }
    }

    // Deterministic pseudo-random based on mission id to keep reproducible
    const seed = (mission.id * 9301 + 49297) % 233280;
    const rnd = (seed % 100) / 100;
    const success = rnd < successChance;

    const reward = success ? mission.reward : Math.floor(mission.reward * 0.1);
    const xp = success ? mission.xp : Math.floor(mission.xp * 0.1);
    const msg = success ? 'Mission completed' : 'Mission failed (partial salvage)';

    res.json({ success, reward, xp, msg });
  } catch (err) {
    next(err);
  }
});

export default router;
