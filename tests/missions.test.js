const request = require('supertest');
const { spawn } = require('child_process');

let serverProc;
const base = 'http://localhost:3000';

beforeAll((done) => {
  serverProc = spawn('node', ['server.js'], {
    env: { ...process.env, PORT: '3000', NODE_ENV: 'development' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  // Poll until server responds
  const start = Date.now();
  const check = async () => {
    try {
      const res = await request(base).get('/missions');
      if (res.status === 200) return done();
    } catch (e) {
      // ignore
    }
    if (Date.now() - start > 5000) return done(new Error('Server did not start in time'));
    setTimeout(check, 200);
  };
  check();
});

afterAll(() => {
  if (serverProc) serverProc.kill();
});

describe('GET /missions', () => {
  it('returns 200 and an array', async () => {
    const res = await request(base).get('/missions');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });
});
