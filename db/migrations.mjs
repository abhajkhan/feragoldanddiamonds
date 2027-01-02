import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const LOCK_ID = 70337201; // Arbitrary; stops two migration runs overlapping.
const defaultDirectory = fileURLToPath(new URL('./migrations/', import.meta.url));

function readMigrations(directory) {
  return readdirSync(directory).filter(name => name.endsWith('.sql')).sort().map(name => {
    const sql = readFileSync(path.join(directory, name), 'utf8');
    return { name, sql, checksum: createHash('sha256').update(sql).digest('hex') };
  });
}

/** Returns the migrations still to run. Throws if applied history no longer matches the files. */
export async function pendingMigrations(client, directory = defaultDirectory) {
  const files = readMigrations(directory);
  const { rows: [{ found }] } = await client.query("SELECT to_regclass('schema_migrations') IS NOT NULL AS found");
  const applied = found ? (await client.query('SELECT name, checksum FROM schema_migrations ORDER BY name')).rows : [];
  for (const row of applied) {
    const file = files.find(f => f.name === row.name);
    if (!file) throw new Error(`Applied migration ${row.name} is missing from ${directory}`);
    if (file.checksum !== row.checksum) throw new Error(`${row.name} was edited after it was applied. Add a new migration instead.`);
  }
  const pending = files.filter(f => !applied.some(row => row.name === f.name));
  const last = applied.at(-1)?.name;
  const late = pending.find(f => last && f.name < last);
  if (late) throw new Error(`${late.name} sorts before the applied ${last}. Give it a later number.`);
  return pending;
}

/** Runs pending migrations in order, each in its own transaction. Returns the names applied. */
export async function migrate(client, directory = defaultDirectory) {
  await client.query('SELECT pg_advisory_lock($1)', [LOCK_ID]);
  try {
    const pending = await pendingMigrations(client, directory);
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY, checksum text NOT NULL, applied_at timestamptz NOT NULL DEFAULT now())`);
    for (const { name, sql, checksum } of pending) {
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)', [name, checksum]);
        await client.query('COMMIT');
      } catch (error) {
        await client.query('ROLLBACK');
        throw new Error(`${name} failed and was rolled back: ${error.message}`, { cause: error });
      }
    }
    return pending.map(m => m.name);
  } finally {
    await client.query('SELECT pg_advisory_unlock($1)', [LOCK_ID]);
  }
}
