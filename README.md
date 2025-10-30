# Narco Life RPG — Minimal Foundation

This repository contains a small, extendable scaffold for Narco Life RPG: a text-based online crime RPG.

Features included
- Node.js + Express API (ES modules)
- File-based datastore (lib/datastore.js) with atomic writes
- Routes: characters, missions, streets, travel, combat (skeleton)
- Minimal browser frontend (public/index.html + app.js)
- Sample data in `data/` (missions, npcs, items, characters)
- ESLint and Prettier configs
- Jest test for `/missions` + GitHub Actions workflow

Getting started

1. Install dependencies

```bash
npm install
```

2. Run the server

```bash
npm start
```

App will be available at http://localhost:3000

Environment
- The app reads `PORT` and `NODE_ENV` from environment. See `.env.example`.

API Endpoints (minimal)

- GET /characters — list characters (max 3 slots)
- POST /characters — create character: { name, region }
- GET /missions — returns data/missions.json
- POST /missions/:id/start — start mission; body may include { characterId }
- GET /streets — returns NPCs and items
- POST /streets/buy — buy item: { npcId, itemId, qty, characterId }
- POST /travel — travel: { toCity, characterId }
- POST /combat/simulate — simulate combat: { characterId, npcId }

Data
- `data/` contains JSON files used by `lib/datastore.js`.

Notes and assumptions
- I added `data/characters.json` to persist characters via the datastore. This wasn't listed in the original file list but is required for the characters API to persist data. You can remove it and switch to a DB later.
- The datastore maps logical collection names to `data/<collection>.json`. To swap to Mongo, replace the `lib/datastore.js` exports with functions that call the DB.

Extending to MongoDB
- Implement `read(collection)` and `write(collection, data)` in `lib/datastore.js` to query a Mongo collection instead of file IO, or create a new adapter and switch route imports.

Testing & linting

```bash
npm test
npm run lint
npm run format
```

Next steps (TODO)
- Persist mission cooldowns, save XP/level progression
- Add authentication and per-user data
- Add more robust combat system and loot tables
- Real-time features (WebSockets) for multiplayer

Deployment notes
- API + frontend can be served from Render or Heroku-like services. For static-only frontend, use GitHub Pages or Vercel and point API to a separate server.

License: MIT
# MVP
I’m noob.
