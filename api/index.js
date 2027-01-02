// The only Vercel Function. vercel.json sends every /api/* request here; routes are in server/app.js.
import { handleRequest } from '../server/app.js';

export default { fetch: handleRequest };
