import { isIPv6 } from 'node:net';
import { database, transaction } from '../database.js';
import { HttpError } from '../http.js';
import { keyedHash } from './session.js';

export const WINDOW_MINUTES = 15;
export const MAX_FAILURES_PER_VISITOR = 5;
// Guards against guessing from many addresses. High enough that ordinary mistakes never reach it.
export const MAX_FAILURES_OVERALL = 100;
const LOCK_ID = 70337202; // Arbitrary; makes simultaneous attempts count one at a time.

/** One IPv6 customer usually controls a whole /64, so those addresses count as one visitor. */
export function visitorNetwork(ip) {
  const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (mapped) return mapped[1];
  if (!isIPv6(ip)) return ip;
  const [head, tail] = ip.split('%')[0].toLowerCase().split('::');
  const start = head ? head.split(':') : [];
  const end = tail ? tail.split(':') : [];
  const groups = tail === undefined ? start : [...start, ...Array(Math.max(0, 8 - start.length - end.length)).fill('0'), ...end];
  return groups.slice(0, 4).map(group => parseInt(group, 16).toString(16)).join(':') + '::/64';
}

/**
 * Records an attempt as failed before the password is checked, so parallel guesses cannot slip past
 * the limit. Refused attempts are not recorded, so retrying does not extend the wait.
 */
export async function startAttempt(request) {
  // Vercel overwrites this header, so visitors cannot fake it.
  const ip = (request.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim();
  const ipHash = keyedHash('login-ip', visitorNetwork(ip));
  const result = await transaction(async client => {
    await client.query('SELECT pg_advisory_xact_lock($1)', [LOCK_ID]);
    const { rows: [counts] } = await client.query(
      `WITH failures AS (
         SELECT ip_hash, attempted_at,
           ip_hash = $1 AND id > coalesce(
             (SELECT max(id) FROM login_attempts WHERE ip_hash = $1 AND succeeded), 0) AS own
         FROM login_attempts
         WHERE NOT succeeded AND attempted_at > now() - make_interval(mins => $2)
       )
       SELECT count(*) FILTER (WHERE own)::int AS own, count(*)::int AS overall,
         ceil(extract(epoch FROM min(attempted_at) FILTER (WHERE own) - now()))::int + $2 * 60 AS own_wait,
         ceil(extract(epoch FROM min(attempted_at) - now()))::int + $2 * 60 AS overall_wait
       FROM failures`, [ipHash, WINDOW_MINUTES]);
    if (counts.own >= MAX_FAILURES_PER_VISITOR) return { wait: counts.own_wait };
    if (counts.overall >= MAX_FAILURES_OVERALL) return { wait: counts.overall_wait };
    await client.query("DELETE FROM login_attempts WHERE attempted_at < now() - interval '30 days'");
    const { rows: [attempt] } = await client.query(
      'INSERT INTO login_attempts (ip_hash, succeeded) VALUES ($1, false) RETURNING id', [ipHash]);
    return attempt;
  });
  if (result.wait !== undefined) {
    const wait = Math.max(1, result.wait);
    const minutes = Math.ceil(wait / 60);
    throw new HttpError(429, 'too_many_attempts',
      `Too many attempts. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`, { 'retry-after': String(wait) });
  }
  return result.id;
}

export const markSucceeded = id => database().query('UPDATE login_attempts SET succeeded = true WHERE id = $1', [id]);
