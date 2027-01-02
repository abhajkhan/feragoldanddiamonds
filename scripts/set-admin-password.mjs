#!/usr/bin/env node
// Usage: node scripts/set-admin-password.mjs [--vercel]
// Saves the password hash for local development, or prints the values to paste into Vercel.
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { parseArgs, parseEnv } from 'node:util';
import { MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, hashPassword } from '../server/admin/password.js';

const file = fileURLToPath(new URL('../.env.development.local', import.meta.url));

/** Reads lines without showing what is typed. */
async function ask(...prompts) {
  const silent = new Writable({ write: (chunk, encoding, done) => done() });
  const input = createInterface({ input: process.stdin, output: silent, terminal: process.stdin.isTTY });
  input.on('SIGINT', () => { process.stderr.write('\n'); process.exit(130); });
  const lines = input[Symbol.asyncIterator]();
  const answers = [];
  for (const prompt of prompts) {
    process.stderr.write(prompt);
    answers.push((await lines.next()).value ?? '');
    process.stderr.write('\n');
  }
  input.close();
  return answers;
}

function save(values) {
  let text = readFileSync(file, 'utf8');
  for (const [name, value] of Object.entries(values)) {
    const line = new RegExp(`^${name}=.*$`, 'm');
    text = line.test(text) ? text.replace(line, () => `${name}=${value}`) : text.replace(/\n*$/, () => `\n${name}=${value}\n`);
  }
  writeFileSync(file, text);
}

try {
  const { values: { vercel } } = parseArgs({ options: { vercel: { type: 'boolean' } } });
  if (!vercel && !existsSync(file)) throw new Error('.env.development.local is missing. See .env.example.');
  const [password, repeated] = await ask(`New admin password (at least ${MIN_PASSWORD_LENGTH} characters): `, 'Type it again: ');
  if (password.length < MIN_PASSWORD_LENGTH) throw new Error(`Use at least ${MIN_PASSWORD_LENGTH} characters.`);
  if (password.length > MAX_PASSWORD_LENGTH) throw new Error(`Use at most ${MAX_PASSWORD_LENGTH} characters.`);
  if (password !== repeated) throw new Error('The two passwords do not match.');

  const ADMIN_PASSWORD_HASH = await hashPassword(password);
  const newSecret = () => randomBytes(32).toString('base64url');
  if (vercel) {
    console.log(`Add these to the Vercel project as sensitive environment variables, then redeploy:\n
ADMIN_PASSWORD_HASH=${ADMIN_PASSWORD_HASH}
SESSION_SECRET=${newSecret()}`);
  } else {
    save({ ADMIN_PASSWORD_HASH, SESSION_SECRET: parseEnv(readFileSync(file, 'utf8')).SESSION_SECRET || newSecret() });
    console.log('Saved the password hash to .env.development.local.');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
