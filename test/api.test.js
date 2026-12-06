const request = require('supertest');
const YAML = require('yaml');
const fs = require('node:fs');
const path = require('node:path');
const createApp = require('../api/src/app');
test('API liveness endpoint responds without database access', async () => {
  const app = createApp({ query: jest.fn() });
  expect((await request(app).get('/health')).body).toEqual({ status: 'ok' });
});
test('database status returns the selected database', async () => {
  const app = createApp({ query: jest.fn().mockResolvedValue({ rows: [{ database: 'ten_demo' }] }) });
  expect((await request(app).get('/api/status')).body).toEqual({ status: 'ok', database: 'ten_demo' });
});
test('database outage is reported as unavailable', async () => {
  const app = createApp({ query: jest.fn().mockRejectedValue(new Error('offline')) });
  expect((await request(app).get('/api/status')).status).toBe(503);
});
test('Compose YAML parses and defines all expected services and persistent storage', () => {
  const config = YAML.parse(fs.readFileSync(path.join(__dirname, '..', 'docker-compose.yml'), 'utf8'));
  expect(Object.keys(config.services).sort()).toEqual(['api', 'db', 'frontend']);
  expect(config.volumes.postgres_data).toBeDefined();
  expect(config.services.api.healthcheck).toBeDefined();
  expect(config.services.db.healthcheck).toBeDefined();
});
