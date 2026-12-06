const { Pool } = require('pg');
const createApp = require('./app');
const pool = new Pool({ host: process.env.DB_HOST || 'localhost', port: Number(process.env.DB_PORT || 5432), database: process.env.DB_NAME || 'ten_demo', user: process.env.DB_USER || 'ten_demo' });
const app = createApp(pool);
const server = app.listen(Number(process.env.PORT || 3000), () => console.log('Compose API ready'));
function shutdown() { server.close(() => pool.end().finally(() => process.exit(0))); }
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
