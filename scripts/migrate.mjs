#!/usr/bin/env node
// Usage: node scripts/migrate.mjs [--status] [--production]. Uses fera_dev unless --production is given.
import { parseArgs } from 'node:util';
import { connect } from '../db/connection.mjs';
import { migrate, pendingMigrations } from '../db/migrations.mjs';

let client;
try {
  const { values } = parseArgs({ options: { status: { type: 'boolean' }, production: { type: 'boolean' } } });
  client = await connect({ production: values.production });
  console.log('Database: ' + client.database + (values.production ? ' (production)' : ' (development)'));
  const names = values.status ? (await pendingMigrations(client)).map(m => m.name) : await migrate(client);
  for (const name of names) console.log((values.status ? 'Pending: ' : 'Applied: ') + name);
  if (!names.length) console.log('Up to date.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await client?.end();
}
