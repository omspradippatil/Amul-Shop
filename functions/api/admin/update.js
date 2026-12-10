import { jsonResponse, requireAdmin } from '../../../lib/admin-auth.js';

const ALLOWED_CONTACT_STATUSES = new Set(['New', 'In Progress', 'Resolved']);
const ALLOWED_ENQUIRY_STATUSES = new Set(['pending', 'contacted', 'completed']);

export async function onRequestPost(context) {
  const session = await requireAdmin(context.request, context.env);
  if (!session) {
    return jsonResponse({ success: false, message: 'Unauthorized' }, 401);
  }

  const body = await context.request.json().catch(() => ({}));
  const table = body.type === 'contact' ? 'contact_messages' : body.type === 'enquiry' ? 'product_enquiries' : null;
  const id = Number(body.id);
  const action = body.action;

  if (!table || !Number.isInteger(id) || id <= 0) {
    return jsonResponse({ success: false, message: 'Invalid request.' }, 400);
  }

  if (action === 'delete') {
    await context.env.DB.prepare(`UPDATE ${table} SET deleted_at = datetime('now') WHERE id = ?`)
      .bind(id)
      .run();
    return jsonResponse({ success: true });
  }

  if (action === 'status') {
    const status = String(body.status ?? '');
    const allowed = table === 'contact_messages' ? ALLOWED_CONTACT_STATUSES : ALLOWED_ENQUIRY_STATUSES;
    if (!allowed.has(status)) {
      return jsonResponse({ success: false, message: 'Invalid status.' }, 400);
    }
    await context.env.DB.prepare(`UPDATE ${table} SET status = ? WHERE id = ?`)
      .bind(status, id)
      .run();
    return jsonResponse({ success: true });
  }

  return jsonResponse({ success: false, message: 'Invalid action.' }, 400);
}

export async function onRequest() {
  return jsonResponse({ success: false, message: 'Method not allowed.' }, 405);
}
