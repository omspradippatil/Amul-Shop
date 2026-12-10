import { jsonResponse, requireAdmin } from '../../../lib/admin-auth.js';

export async function onRequestGet(context) {
  const session = await requireAdmin(context.request, context.env);
  if (!session) {
    return jsonResponse({ authenticated: false }, 401);
  }
  return jsonResponse({ authenticated: true, username: session.username, role: session.role });
}

export async function onRequest() {
  return jsonResponse({ success: false, message: 'Method not allowed.' }, 405);
}
