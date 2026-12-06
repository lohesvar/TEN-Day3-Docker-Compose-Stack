const fs = require('node:fs');
const YAML = require('yaml');
const compose = YAML.parse(fs.readFileSync('docker-compose.yml', 'utf8'));
for (const name of ['frontend', 'api', 'db']) {
  if (!compose.services || !compose.services[name]) throw new Error(`Missing Compose service: ${name}`);
}
if (!compose.volumes || !Object.prototype.hasOwnProperty.call(compose.volumes, 'postgres_data')) {
  throw new Error('Persistent postgres_data volume is required');
}
console.log('Compose YAML parsed; frontend, api, db, and postgres_data are present. Docker runtime validation was not performed.');
