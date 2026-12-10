import { jsonResponse, requireAdmin } from '../../../lib/admin-auth.js';

export async function onRequestGet(context) {
  const session = await requireAdmin(context.request, context.env);
  if (!session) {
    return jsonResponse({ success: false, message: 'Unauthorized' }, 401);
  }

  if (!context.env?.DB) {
    return jsonResponse({ success: false, message: 'Database not configured.' }, 500);
  }

  const [{ results: contacts }, { results: enquiries }] = await Promise.all([
    context.env.DB.prepare(
      'SELECT id, name, phone, email, subject, message, status, submitted_at FROM contact_messages WHERE deleted_at IS NULL ORDER BY id DESC LIMIT 200'
    ).all(),
    context.env.DB.prepare(
      'SELECT id, name, phone, email, preferred_contact, product_category, product_name, enquiry_type, urgency, message, status, created_at FROM product_enquiries WHERE deleted_at IS NULL ORDER BY id DESC LIMIT 200'
    ).all(),
  ]);

  return jsonResponse({
    success: true,
    contacts,
    enquiries,
    stats: {
      totalContacts: contacts.length,
      newContacts: contacts.filter((c) => c.status === 'New').length,
      totalEnquiries: enquiries.length,
      pendingEnquiries: enquiries.filter((e) => e.status === 'pending').length,
    },
  });
}

export async function onRequest() {
  return jsonResponse({ success: false, message: 'Method not allowed.' }, 405);
}
