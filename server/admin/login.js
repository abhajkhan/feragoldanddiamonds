import { HttpError, json, readJson } from '../http.js';
import { MAX_PASSWORD_LENGTH, verifyPassword } from './password.js';
import { markSucceeded, startAttempt } from './rate-limit.js';
import { adminConfig, clearedCookie, readSession, sessionCookie } from './session.js';

export async function login(request) {
  const { passwordHash } = adminConfig();
  const { password } = await readJson(request);
  if (typeof password !== 'string' || !password || password.length > MAX_PASSWORD_LENGTH) {
    throw new HttpError(400, 'password_required', 'Enter the password.');
  }
  const attempt = await startAttempt(request);
  if (!await verifyPassword(password, passwordHash)) {
    throw new HttpError(401, 'wrong_password', 'That password is not correct.');
  }
  await markSucceeded(attempt);
  return json({ authenticated: true }, { headers: { 'set-cookie': sessionCookie() } });
}

export const logout = () => json({ authenticated: false }, { headers: { 'set-cookie': clearedCookie() } });

/** Lets the admin page decide whether to show the login form. */
export function sessionStatus(request) {
  const session = readSession(request);
  return json({ authenticated: Boolean(session), expiresAt: session?.expiresAt ?? null });
}
