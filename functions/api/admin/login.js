import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  jsonResponse,
  verifyPassword,
} from '../../../lib/admin-auth.js';

export async function onRequestPost(context) {
  try {
    const body = await context.request.json().catch(() => ({}));
    const username = String(body.username ?? '').trim();
    const password = String(body.password ?? '');

    if (!username || !password) {
      return jsonResponse({ success: false, message: 'Username and password are required.' }, 400);
    }

    if (!context.env?.DB) {
      return jsonResponse({ success: false, message: 'Database not configured.' }, 500);
    }

    const user = await context.env.DB.prepare(
      'SELECT id, username, password_hash, role FROM users WHERE username = ?'
    )
      .bind(username)
      .first();

    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return jsonResponse({ success: false, message: 'Invalid username or password.' }, 401);
    }

    await context.env.DB.prepare("UPDATE users SET last_login = datetime('now') WHERE id = ?")
      .bind(user.id)
      .run();

    const token = await createSessionToken(context.env, user);
    const cookie = `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400`;

    return jsonResponse(
      { success: true, username: user.username, role: user.role },
      200,
      { 'Set-Cookie': cookie }
    );
  } catch (err) {
    console.error('Admin login error:', err);
    return jsonResponse({ success: false, message: 'Login failed.' }, 500);
  }
}

export async function onRequest() {
  return jsonResponse({ success: false, message: 'Method not allowed.' }, 405);
}
