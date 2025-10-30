import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import charactersRouter from './routes/characters.js';
import missionsRouter from './routes/missions.js';
import streetsRouter from './routes/streets.js';
import travelRouter from './routes/travel.js';
import combatRouter from './routes/combat.js';
import usersRouter from './routes/users.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/characters', charactersRouter);
app.use('/missions', missionsRouter);
app.use('/streets', streetsRouter);
app.use('/travel', travelRouter);
app.use('/combat', combatRouter);
app.use('/users', usersRouter);

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error middleware
/* eslint-disable-next-line no-unused-vars */
app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
