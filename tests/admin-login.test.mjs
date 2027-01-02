// Runs the real API against fera_dev inside a temporary schema, which is dropped afterwards.
import test, { after, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { connect, databaseUrl } from '../db/connection.mjs';
import { migrate } from '../db/migrations.mjs';
import { handleRequest } from '../server/app.js';
import { hashPassword, verifyPassword } from '../server/admin/password.js';
import { MAX_FAILURES_OVERALL, MAX_FAILURES_PER_VISITOR, visitorNetwork } from '../server/admin/rate-limit.js';
import { SESSION_SECONDS, readSession, sessionCookie } from '../server/admin/session.js';
import { database } from '../server/database.js';

const site = 'https://fera.test';
const password = 'correct horse battery';
const schema = 'test_' + randomBytes(6).toString('hex');
let db, config;

before(async () => {
  db = await connect();
  await db.query(`CREATE SCHEMA ${schema}`);
  await db.query(`SET search_path TO ${schema}`);
  await migrate(db);
  const url = new URL(databaseUrl());
  url.searchParams.set('options', `-c search_path=${schema}`);
  config = {
    DATABASE_URL: url.href,
    ADMIN_PASSWORD_HASH: await hashPassword(password),
    SESSION_SECRET: randomBytes(32).toString('base64url'),
  };
  Object.assign(process.env, config);
  // Stop here rather than write test attempts to the shared tables.
  const { rows: [row] } = await database().query('SELECT current_schema() AS name');
  assert.equal(row.name, schema);
});
after(async () => {
  if (config) await database().end();
  if (!db) return;
  await db.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
  await db.end();
});
beforeEach(async () => {
  Object.assign(process.env, config);
  await db.query('TRUNCATE login_attempts');
});

function send(method, path, { body, ip = '203.0.113.1', ...headers } = {}) {
  const defaults = { host: 'fera.test', 'x-forwarded-for': ip };
  if (method !== 'GET') defaults.origin = site;
  if (body !== undefined) defaults['content-type'] = 'application/json';
  const merged = Object.entries({ ...defaults, ...headers }).filter(([, value]) => value !== null);
  return handleRequest(new Request(site + path, { method, headers: merged, body: body === undefined ? undefined : JSON.stringify(body) }));
}
const logIn = (value = password, options = {}) => send('POST', '/api/admin/login', { body: { password: value }, ...options });
const code = async response => (await response.json()).error.code;
const cookieFrom = response => response.headers.get('set-cookie').split(';')[0];
const addFailures = (count, age = '1 minute') => db.query(
  `INSERT INTO login_attempts (ip_hash, succeeded, attempted_at)
   SELECT 'other-' || n, false, now() - $2::interval FROM generate_series(1, $1::int) n`, [count, age]);

test('the right password starts a session', async () => {
  const response = await logIn();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const cookie = response.headers.get('set-cookie');
  assert.match(cookie, /^__Host-fera_admin=/);
  for (const attribute of ['HttpOnly', 'Secure', 'SameSite=Strict', 'Path=/']) assert.ok(cookie.includes('; ' + attribute));
  const status = await (await send('GET', '/api/admin/session', { cookie: cookieFrom(response) })).json();
  assert.equal(status.authenticated, true);
  assert.ok(Date.parse(status.expiresAt) > Date.now());
});

test('a wrong password is refused without a cookie', async () => {
  const response = await logIn('wrong password here');
  assert.equal(response.status, 401);
  assert.equal(response.headers.get('set-cookie'), null);
  assert.equal(await code(response), 'wrong_password');
});

test('bad login input is refused and not counted', async () => {
  for (const body of [{}, { password: '' }, { password: 5 }, { password: 'x'.repeat(201) }, [], null]) {
    assert.equal((await send('POST', '/api/admin/login', { body })).status, 400);
  }
  assert.equal((await logIn(password, { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await db.query('SELECT 1 FROM login_attempts')).rowCount, 0);
});

test('admin paths need a session by default', async () => {
  for (const method of ['GET', 'POST', 'PUT', 'DELETE']) {
    for (const path of ['/api/admin', '/api/admin/products', '/api/ADMIN/products', '/api/admin/login/extra']) {
      assert.equal((await send(method, path)).status, 401, method + ' ' + path);
    }
  }
  const cookie = cookieFrom(await logIn());
  assert.equal((await send('GET', '/api/admin/products', { cookie })).status, 404);
});

test('changed, expired and malformed cookies are refused', async () => {
  const cookie = sessionCookie().split(';')[0];
  const read = (value, now) => readSession(new Request(site, { headers: { cookie: value } }), now);
  assert.ok(read('other=1; ' + cookie));
  const [name, value] = cookie.split('=');
  const [expires, signature] = value.split('.');
  assert.equal(read(`${name}=${Number(expires) + 1}.${signature}`), null);
  assert.equal(read(cookie, Date.now() + SESSION_SECONDS * 1000 + 1000), null);
  for (const bad of ['', '.', 'abc', expires + '.', `${expires}.${'é'.repeat(43)}`]) assert.equal(read(`${name}=${encodeURI(bad)}`), null);
});

test('changing the password or the secret ends existing sessions', async () => {
  const cookie = sessionCookie().split(';')[0];
  const authenticated = async () => (await (await send('GET', '/api/admin/session', { cookie })).json()).authenticated;
  assert.equal(await authenticated(), true);
  process.env.ADMIN_PASSWORD_HASH = await hashPassword('another password');
  assert.equal(await authenticated(), false);
  Object.assign(process.env, config, { SESSION_SECRET: 'x'.repeat(43) });
  assert.equal(await authenticated(), false);
});

test('logging out clears the cookie', async () => {
  const response = await send('POST', '/api/admin/logout');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('set-cookie'), /^__Host-fera_admin=; Max-Age=0;/);
});

test('writes from another site are refused', async () => {
  for (const origin of ['https://evil.test', 'null', null, 'https://fera.test.evil.test', 'https://fera.test:8443']) {
    for (const path of ['/api/admin/login', '/api/admin/logout', '/api/admin/products']) {
      assert.equal((await send('POST', path, { body: { password }, origin })).status, 403, origin + ' ' + path);
    }
  }
});

test('a visitor is blocked after repeated failures, even with the right password', async () => {
  for (let i = 0; i < MAX_FAILURES_PER_VISITOR; i++) assert.equal((await logIn('wrong password here')).status, 401);
  const blocked = await logIn();
  assert.equal(blocked.status, 429);
  const wait = Number(blocked.headers.get('retry-after'));
  assert.ok(wait > 800 && wait <= 900, 'wait was ' + wait);
  assert.equal((await logIn(password, { ip: '203.0.113.2' })).status, 200);
  // Refused attempts are not stored, so they do not extend the wait.
  assert.equal((await db.query('SELECT 1 FROM login_attempts WHERE NOT succeeded')).rowCount, MAX_FAILURES_PER_VISITOR);
  await db.query("UPDATE login_attempts SET attempted_at = attempted_at - interval '16 minutes'");
  assert.equal((await logIn()).status, 200);
});

test('parallel guesses cannot pass the limit', async () => {
  const statuses = await Promise.all(Array.from({ length: 12 }, () => logIn('wrong password here').then(r => r.status)));
  assert.equal(statuses.filter(status => status === 401).length, MAX_FAILURES_PER_VISITOR);
  assert.equal(statuses.filter(status => status === 429).length, 12 - MAX_FAILURES_PER_VISITOR);
});

test('a successful login resets the visitor\'s failures', async () => {
  for (let i = 1; i < MAX_FAILURES_PER_VISITOR; i++) await logIn('wrong password here');
  assert.equal((await logIn()).status, 200);
  assert.equal((await logIn('wrong password here')).status, 401);
  assert.equal((await logIn()).status, 200);
});

test('failures from many addresses reach the overall limit', async () => {
  await addFailures(MAX_FAILURES_OVERALL - 1);
  assert.equal((await logIn()).status, 200);
  await addFailures(1);
  assert.equal(await code(await logIn()), 'too_many_attempts');
});

test('attempts store no address and are removed after 30 days', async () => {
  await addFailures(3, '31 days');
  await logIn(password, { ip: '198.51.100.7' });
  const { rows } = await db.query('SELECT ip_hash, succeeded FROM login_attempts');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].succeeded, true);
  assert.ok(!rows[0].ip_hash.includes('198.51'));
});

test('IPv6 addresses are grouped by network', () => {
  assert.equal(visitorNetwork('2001:db8:1:2:aaaa::1'), visitorNetwork('2001:0DB8:1:2::ffff'));
  assert.notEqual(visitorNetwork('2001:db8:1:2::1'), visitorNetwork('2001:db8:1:3::1'));
  assert.equal(visitorNetwork('2001:db8::1'), '2001:db8:0:0::/64');
  assert.equal(visitorNetwork('::1'), '0:0:0:0::/64');
  assert.equal(visitorNetwork('::ffff:192.0.2.1'), '192.0.2.1');
  assert.equal(visitorNetwork('192.0.2.1'), '192.0.2.1');
});

test('login stays closed when it is not set up', async () => {
  const cookie = sessionCookie().split(';')[0];
  for (const change of [{ ADMIN_PASSWORD_HASH: '' }, { SESSION_SECRET: '' }, { SESSION_SECRET: 'short' }]) {
    Object.assign(process.env, config, change);
    assert.equal((await logIn()).status, 503);
    assert.equal((await send('GET', '/api/admin/products', { cookie })).status, 503);
  }
});

test('unexpected errors reveal nothing', async () => {
  process.env.ADMIN_PASSWORD_HASH = 'damaged';
  const response = await logIn();
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), { error: { code: 'server_error', message: 'Something went wrong. Please try again.' } });
});

test('unknown paths and methods are refused', async () => {
  assert.equal((await send('GET', '/api/nothing')).status, 404);
  assert.equal((await send('GET', '/api/constructor')).status, 404);
  const response = await send('GET', '/api/admin/login');
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'POST');
});

test('password hashes are salted and contain no "$"', async () => {
  const [first, second] = await Promise.all([hashPassword(password), hashPassword(password)]);
  assert.notEqual(first, second);
  assert.ok(!first.includes('$'));
  assert.equal(await verifyPassword(password, first), true);
  assert.equal(await verifyPassword(password + ' ', first), false);
});
