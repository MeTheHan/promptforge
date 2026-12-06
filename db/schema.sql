-- PromptForge $0 Production Schema (Neon PostgreSQL)
-- Run this once in your Neon SQL Editor (https://console.neon.tech)

CREATE TABLE IF NOT EXISTS community_templates (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 3 AND 120),
  description TEXT NOT NULL CHECK (char_length(description) BETWEEN 10 AND 260),
  technique TEXT NOT NULL DEFAULT 'Community',
  prompt_blueprint TEXT NOT NULL CHECK (char_length(prompt_blueprint) BETWEEN 20 AND 5000),
  variables_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  author_id TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_image TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'quarantined', 'removed')),
  report_count INTEGER NOT NULL DEFAULT 0,
  ai_quality_score INTEGER NOT NULL DEFAULT 80,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comm_tpl_status_created
  ON community_templates (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_comm_tpl_author_created
  ON community_templates (author_id, created_at DESC);

CREATE TABLE IF NOT EXISTS community_comments (
  id TEXT PRIMARY KEY,
  template_id TEXT NOT NULL,
  author_id TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_image TEXT,
  body TEXT NOT NULL CHECK (char_length(body) BETWEEN 2 AND 500),
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'quarantined', 'removed')),
  report_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comm_comments_tpl_created
  ON community_comments (template_id, status, created_at DESC);

CREATE TABLE IF NOT EXISTS community_reports (
  id TEXT PRIMARY KEY,
  target_type TEXT NOT NULL CHECK (target_type IN ('template', 'comment')),
  target_id TEXT NOT NULL,
  reporter_id TEXT NOT NULL,
  reason TEXT NOT NULL CHECK (reason IN ('malicious', 'spam_link', 'low_quality', 'harmful')),
  details TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (target_type, target_id, reporter_id)
);

CREATE INDEX IF NOT EXISTS idx_comm_reports_target
  ON community_reports (target_type, target_id);
