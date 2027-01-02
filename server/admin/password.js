import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const cost = { N: 2 ** 15, r: 8, p: 3 }; // About 32 MB per check.
const keyLength = 32;

export const MIN_PASSWORD_LENGTH = 12;
export const MAX_PASSWORD_LENGTH = 200;

// Phones and computers can encode the same accented letter differently.
const key = (password, salt, { N, r, p }) =>
  derive(password.normalize('NFKC'), salt, keyLength, { N, r, p, maxmem: 256 * N * r });

/** Uses ":" separators because "$" is expanded by some .env readers. */
export async function hashPassword(password) {
  const salt = randomBytes(16);
  const hash = await key(password, salt, cost);
  return ['scrypt', cost.N, cost.r, cost.p, salt.toString('base64url'), hash.toString('base64url')].join(':');
}

export async function verifyPassword(password, stored) {
  const [scheme, N, r, p, salt, hash] = stored.split(':');
  const expected = Buffer.from(hash ?? '', 'base64url');
  if (scheme !== 'scrypt' || expected.length !== keyLength) throw new Error('ADMIN_PASSWORD_HASH is not valid');
  const actual = await key(password, Buffer.from(salt, 'base64url'), { N: Number(N), r: Number(r), p: Number(p) });
  return timingSafeEqual(actual, expected);
}
