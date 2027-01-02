// Serves /api during `npm run dev`, using the same code as the Vercel Function and the fera_dev database.
import { readFileSync } from 'node:fs';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
import { databaseUrl } from '../db/connection.mjs';

const names = ['DATABASE_URL', 'BLOB_STORE_ID', 'BLOB_READ_WRITE_TOKEN', 'ADMIN_PASSWORD_HASH', 'SESSION_SECRET'];

function loadEnvironment() {
  const direct = new URL(databaseUrl()); // Throws unless the development file points at fera_dev.
  const read = file => parseEnv(readFileSync(fileURLToPath(new URL('../' + file, import.meta.url)), 'utf8'));
  const values = { ...read('.env.local'), ...read('.env.development.local') };
  if (!values.DATABASE_URL || new URL(values.DATABASE_URL).pathname !== direct.pathname) {
    throw new Error('DATABASE_URL in .env.development.local must point at fera_dev. See .env.example.');
  }
  for (const name of names) {
    if (values[name]) process.env[name] = values[name];
    else delete process.env[name];
  }
}

function toRequest(req) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers)) {
    for (const item of [value].flat()) headers.append(name, item);
  }
  headers.set('x-forwarded-for', req.socket.remoteAddress ?? 'unknown');
  const hasBody = !['GET', 'HEAD'].includes(req.method);
  return new Request(new URL(req.originalUrl, 'http://' + (req.headers.host ?? 'localhost')), {
    method: req.method, headers, ...(hasBody && { body: Readable.toWeb(req), duplex: 'half' }),
  });
}

export function localApi() {
  return {
    name: 'fera-local-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!/^\/api(\/|\?|$)/.test(req.originalUrl)) return next();
        try {
          loadEnvironment();
          const { default: api } = await server.ssrLoadModule('/api/index.js');
          const response = await api.fetch(toRequest(req));
          res.statusCode = response.status;
          for (const [name, value] of response.headers) {
            if (name !== 'set-cookie') res.setHeader(name, value);
          }
          const cookies = response.headers.getSetCookie();
          if (cookies.length) res.setHeader('set-cookie', cookies);
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}
