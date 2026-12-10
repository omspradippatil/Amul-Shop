import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.xml': 'application/xml; charset=UTF-8',
  '.txt': 'text/plain; charset=UTF-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=UTF-8' });
  res.end(JSON.stringify(data));
}

async function readMultipartOrForm(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const rawBuffer = Buffer.concat(chunks);
  const contentType = req.headers['content-type'] || '';

  if (contentType.includes('application/json')) {
    return JSON.parse(rawBuffer.toString('utf8') || '{}');
  }

  if (contentType.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(rawBuffer.toString('utf8')));
  }

  // Parse multipart/form-data via Web Request API (available in Node 18+)
  const webReq = new Request('http://localhost/upload', {
    method: 'POST',
    headers: { 'content-type': contentType },
    body: rawBuffer,
  });
  const formData = await webReq.formData();
  const data = {};
  for (const [k, v] of formData.entries()) {
    data[k] = typeof v === 'string' ? v : v.name;
  }
  return data;
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(urlObj.pathname);

  if (pathname === '/api/contact') {
    if (req.method !== 'POST') return sendJson(res, 405, { success: false, message: 'Method not allowed.' });
    try {
      const body = await readMultipartOrForm(req);
      const name = String(body.name ?? '').trim();
      const phone = String(body.phone ?? '').trim();
      const subject = String(body.subject ?? '').trim();
      const message = String(body.message ?? '').trim();
      const consent = body.consent !== undefined && body.consent !== '' && body.consent !== '0' && body.consent !== false;

      if (!name || !/^[0-9]{10}$/.test(phone) || !subject || !message || !consent) {
        return sendJson(res, 400, { success: false, message: 'Please complete all required fields with a valid 10-digit phone number.' });
      }
      return sendJson(res, 200, { success: true, message: 'Form submitted successfully!' });
    } catch {
      return sendJson(res, 500, { success: false, message: 'Unable to process your message right now.' });
    }
  }

  if (pathname === '/api/enquiry') {
    if (req.method !== 'POST') return sendJson(res, 405, { success: false, message: 'Method not allowed.' });
    try {
      const body = await readMultipartOrForm(req);
      const name = String(body.name ?? '').trim();
      const phone = String(body.phone ?? '').trim();
      const preferredContact = String(body.preferredContact ?? '').trim();
      const productCategory = String(body.productCategory ?? '').trim();
      const enquiryType = String(body.enquiryType ?? '').trim();
      const message = String(body.message ?? '').trim();
      const consent = body.termsCheck !== undefined && body.termsCheck !== '' && body.termsCheck !== '0' && body.termsCheck !== false;

      if (!name || !/^[0-9]{10}$/.test(phone) || !preferredContact || !productCategory || !enquiryType || !message || !consent) {
        return sendJson(res, 400, { success: false, message: 'Please complete all required fields with a valid 10-digit phone number.' });
      }
      return sendJson(res, 200, { success: true, message: 'Enquiry submitted successfully!' });
    } catch {
      return sendJson(res, 500, { success: false, message: 'Unable to process your enquiry right now.' });
    }
  }

  // Static file serving
  let relPath = pathname === '/' ? '/index.html' : pathname;
  if (!path.extname(relPath)) {
    const htmlCandidate = path.join(__dirname, `${relPath}.html`);
    if (fs.existsSync(htmlCandidate)) relPath = `${relPath}.html`;
  }

  const safePath = path.normalize(path.join(__dirname, relPath));
  if (!safePath.startsWith(__dirname)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(safePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      return res.end('404 Not Found');
    }
    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Shree Laxmi Amul Shopiee running at http://localhost:${PORT}`);
});
