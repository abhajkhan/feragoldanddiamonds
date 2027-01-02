import { createHmac, timingSafeEqual } from 'node:crypto';
import { HttpError } from '../http.js';

const COOKIE = '__Host-fera_admin'; // The prefix makes browsers require Secure, Path=/ and no Domain.
const attributes = 'Path=/; HttpOnly; Secure; SameSite=Strict';
export const SESSION_SECONDS = 12 * 60 * 60;

export function adminConfig() {
  const { ADMIN_PASSWORD_HASH: passwordHash, SESSION_SECRET: secret } = process.env;
  if (!passwordHash || !secret || secret.length < 32) {
    console.error('ADMIN_PASSWORD_HASH or SESSION_SECRET is missing or too short. Run "npm run admin:password".');
    throw new HttpError(503, 'login_not_set_up', 'Admin login has not been set up yet.');
  }
  return { passwordHash, secret };
}

/** Keyed hash; the purpose keeps values made for one use from working for another. */
export const keyedHash = (purpose, value) =>
  createHmac('sha256', adminConfig().secret).update(purpose + '\n' + value).digest('base64url');

// Includes the password hash, so changing the password ends every session.
const sign = expires => keyedHash('session', expires + '\n' + adminConfig().passwordHash);

export function sessionCookie(now = Date.now()) {
  const expires = Math.floor(now / 1000) + SESSION_SECONDS;
  return `${COOKIE}=${expires}.${sign(expires)}; Max-Age=${SESSION_SECONDS}; ${attributes}`;
}

export const clearedCookie = () => `${COOKIE}=; Max-Age=0; ${attributes}`;

/** Returns { expiresAt } for a valid session, otherwise null. */
export function readSession(request, now = Date.now()) {
  const cookie = (request.headers.get('cookie') ?? '').split(';').map(part => part.trim())
    .find(part => part.startsWith(COOKIE + '='));
  const match = cookie?.slice(COOKIE.length + 1).match(/^(\d{1,12})\.([\w-]{43})$/);
  if (!match) return null;
  const [, expires, signature] = match;
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(sign(expires)))) return null;
  return Number(expires) * 1000 > now ? { expiresAt: new Date(expires * 1000).toISOString() } : null;
}
