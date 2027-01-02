/** An error whose message is safe to show to the visitor. */
export class HttpError extends Error {
  constructor(status, code, message, headers = {}) {
    super(message);
    Object.assign(this, { status, code, headers });
  }
}

export function json(body, { status = 200, headers = {} } = {}) {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });
}

/** Requiring JSON also stops plain HTML forms on other sites from submitting to the API. */
export async function readJson(request) {
  if (!/^application\/json\s*(;|$)/i.test(request.headers.get('content-type') ?? '')) {
    throw new HttpError(415, 'json_required', 'Send the request as JSON.');
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'invalid_json', 'The request could not be read.');
  }
  return body;
}

/** Browsers always send Origin on writes, so a missing one is refused too. */
export function checkOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!host || !origin || !URL.canParse(origin) || new URL(origin).host !== host) {
    throw new HttpError(403, 'wrong_origin', 'This request did not come from the FERA website.');
  }
}
