const express = require('express');
function createApp(pool) {
  const app = express();
  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.get('/api/status', async (req, res) => {
    try {
      const result = await pool.query('SELECT current_database() AS database');
      res.json({ status: 'ok', database: result.rows[0].database });
    } catch (error) {
      res.status(503).json({ error: 'Database unavailable' });
    }
  });
  return app;
}
module.exports = createApp;
