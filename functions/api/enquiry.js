function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
  });
}

async function parseBody(request) {
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await request.json();
  }
  const formData = await request.formData();
  const data = {};
  for (const [key, value] of formData.entries()) {
    data[key] = typeof value === 'string' ? value : value.name;
  }
  return data;
}

export async function onRequestPost(context) {
  try {
    const body = await parseBody(context.request);
    const name = String(body.name ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const emailRaw = String(body.email ?? '').trim();
    const email = emailRaw === '' ? null : emailRaw;
    const preferredContact = String(body.preferredContact ?? '').trim();
    const productCategory = String(body.productCategory ?? '').trim();
    const productName = String(body.productName ?? '').trim();
    const enquiryType = String(body.enquiryType ?? '').trim();
    const urgency = String(body.urgency ?? 'normal').trim() || 'normal';
    const message = String(body.message ?? '').trim();
    const consent = body.termsCheck !== undefined && body.termsCheck !== '' && body.termsCheck !== '0' && body.termsCheck !== false ? 1 : 0;

    if (
      !name || name.length > 100 ||
      !/^[0-9]{10}$/.test(phone) ||
      (email && (email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) ||
      !preferredContact || preferredContact.length > 20 ||
      !productCategory || productCategory.length > 50 ||
      productName.length > 100 ||
      !enquiryType || enquiryType.length > 50 ||
      urgency.length > 20 ||
      !message || message.length > 2000 ||
      consent !== 1
    ) {
      return jsonResponse(
        { success: false, message: 'Please complete all required fields with a valid 10-digit phone number.' },
        400
      );
    }

    // Optional Cloudflare D1 persistence if DB binding is configured
    if (context.env && context.env.DB) {
      await context.env.DB.prepare(
        'INSERT INTO product_enquiries (name, phone, email, preferred_contact, product_category, product_name, enquiry_type, urgency, message, consent, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
        .bind(name, phone, email, preferredContact, productCategory, productName, enquiryType, urgency, message, consent, 'pending')
        .run();
    }

    // Optional webhook forwarding (e.g., Discord/Slack/Make/Formspree)
    if (context.env && context.env.ENQUIRY_WEBHOOK_URL) {
      await fetch(context.env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'enquiry',
          name,
          phone,
          email,
          preferredContact,
          productCategory,
          productName,
          enquiryType,
          urgency,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
    }

    return jsonResponse({ success: true, message: 'Enquiry submitted successfully!' });
  } catch (err) {
    console.error('Enquiry submission error:', err);
    return jsonResponse(
      { success: false, message: 'Unable to process your enquiry right now. Please try again later.' },
      500
    );
  }
}

export async function onRequest() {
  return jsonResponse({ success: false, message: 'Method not allowed.' }, 405);
}
