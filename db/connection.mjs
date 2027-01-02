import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
import pg from 'pg';

const DEV_DATABASE = 'fera_dev';
const root = new URL('../', import.meta.url);

/**
 * Direct (unpooled) database URL for command-line work. The files are read explicitly, ignoring
 * the shell's environment, so a stray DATABASE_URL cannot point a command at the wrong database.
 */
export function databaseUrl({ production = false } = {}) {
  const name = production ? '.env.local' : '.env.development.local';
  const file = fileURLToPath(new URL(name, root));
  const value = existsSync(file) && parseEnv(readFileSync(file, 'utf8')).DATABASE_URL_UNPOOLED;
  if (!value) throw new Error(`DATABASE_URL_UNPOOLED is missing from ${name}. See .env.example.`);

  const url = new URL(value);
  const database = url.pathname.slice(1);
  if (production === (database === DEV_DATABASE)) {
    throw new Error(`${name} points at "${database}", which is not the ${production ? 'production' : 'development'} database.`);
  }
  // pg already verifies certificates for "require"; naming it avoids its deprecation warning.
  if (url.searchParams.get('sslmode') === 'require') url.searchParams.set('sslmode', 'verify-full');
  return url.href;
}

export async function connect(options) {
  const client = new pg.Client({ connectionString: databaseUrl(options), connectionTimeoutMillis: 15000 });
  await client.connect();
  return client;
}
