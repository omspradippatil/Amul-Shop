-- Cloudflare D1 (SQLite) schema for Shree Laxmi Amul Shopiee

CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  consent INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'New',
  submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
  deleted_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status ON contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_submitted_at ON contact_messages(submitted_at);

CREATE TABLE IF NOT EXISTS product_enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  preferred_contact TEXT NOT NULL,
  product_category TEXT NOT NULL,
  product_name TEXT,
  enquiry_type TEXT NOT NULL,
  urgency TEXT NOT NULL DEFAULT 'normal',
  message TEXT NOT NULL,
  consent INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  deleted_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_product_enquiries_category ON product_enquiries(product_category);
CREATE INDEX IF NOT EXISTS idx_product_enquiries_type ON product_enquiries(enquiry_type);
CREATE INDEX IF NOT EXISTS idx_product_enquiries_status ON product_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_product_enquiries_created_at ON product_enquiries(created_at);
