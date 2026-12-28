-- Klyvanta Solution Pvt Ltd - Cloudflare D1 (SQLite) Schema
-- Data strictly sourced from https://klyvantasolutionpvtltd.com/

CREATE TABLE IF NOT EXISTS quote_enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  service_required TEXT NOT NULL,
  message TEXT NOT NULL,
  source_page TEXT NOT NULL DEFAULT 'contact',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'closed')),
  email_status TEXT NOT NULL DEFAULT 'not_configured',
  whatsapp_status TEXT NOT NULL DEFAULT 'not_configured',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_quote_enquiries_status ON quote_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_quote_enquiries_created ON quote_enquiries(created_at);

CREATE TABLE IF NOT EXISTS career_applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_slug TEXT,
  role_title TEXT NOT NULL,
  applicant_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  resume_url TEXT,
  experience_summary TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'received' CHECK (status IN ('received', 'shortlisted', 'interviewing', 'closed')),
  email_status TEXT NOT NULL DEFAULT 'not_configured',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_career_apps_status ON career_applications(status);
CREATE INDEX IF NOT EXISTS idx_career_apps_created ON career_applications(created_at);

CREATE TABLE IF NOT EXISTS site_content (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
