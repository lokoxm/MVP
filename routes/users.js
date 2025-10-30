import express from 'express';

// Placeholder users route (for future auth)
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ msg: 'Users endpoint (not implemented)' });
});

export default router;
