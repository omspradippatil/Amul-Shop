import { SESSION_COOKIE_NAME, jsonResponse } from '../../../lib/admin-auth.js';

export async function onRequestPost() {
  return jsonResponse(
    { success: true },
    200,
    { 'Set-Cookie': `${SESSION_COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0` }
  );
}

export async function onRequest() {
  return jsonResponse({ success: false, message: 'Method not allowed.' }, 405);
}
