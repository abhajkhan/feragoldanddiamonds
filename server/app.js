import { login, logout, sessionStatus } from './admin/login.js';
import { readSession } from './admin/session.js';
import { HttpError, checkOrigin, json } from './http.js';

const routes = {
  '/api/admin/login': { POST: login },
  '/api/admin/logout': { POST: logout },
  '/api/admin/session': { GET: sessionStatus },
};
// Every other /api/admin path needs a valid session, including paths added later.
const openAdminPaths = new Set(Object.keys(routes));

async function route(request) {
  const path = new URL(request.url).pathname.replace(/\/+$/, '');
  if (!['GET', 'HEAD'].includes(request.method)) checkOrigin(request);
  if (/^\/api\/admin(\/|$)/i.test(path) && !openAdminPaths.has(path) && !readSession(request)) {
    throw new HttpError(401, 'login_required', 'Please log in.');
  }
  const methods = Object.hasOwn(routes, path) ? routes[path] : null;
  if (!methods) throw new HttpError(404, 'not_found', 'Not found.');
  if (!Object.hasOwn(methods, request.method)) {
    throw new HttpError(405, 'method_not_allowed', 'Method not allowed.', { allow: Object.keys(methods).join(', ') });
  }
  return methods[request.method](request);
}

export async function handleRequest(request) {
  try {
    return await route(request);
  } catch (error) {
    if (error instanceof HttpError) {
      const { status, code, message, headers } = error;
      return json({ error: { code, message } }, { status, headers });
    }
    console.error(error);
    return json({ error: { code: 'server_error', message: 'Something went wrong. Please try again.' } }, { status: 500 });
  }
}
