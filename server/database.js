import { attachDatabasePool } from '@vercel/functions';
import pg from 'pg';

let pool;

/** Shared connection pool, opened on first use. */
export function database() {
  if (!pool) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
    const url = new URL(process.env.DATABASE_URL);
    // pg already verifies certificates for "require"; naming it avoids its deprecation warning.
    if (url.searchParams.get('sslmode') === 'require') url.searchParams.set('sslmode', 'verify-full');
    pool = new pg.Pool({ connectionString: url.href, max: 5, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 });
    pool.on('error', error => console.error('Idle database connection failed:', error.message));
    attachDatabasePool(pool); // Closes idle connections before Vercel suspends the function.
  }
  return pool;
}

export async function transaction(work) {
  const client = await database().connect();
  let broken;
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(rollbackError => { broken = rollbackError; });
    throw error;
  } finally {
    client.release(broken);
  }
}
