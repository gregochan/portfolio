-- Contact form enquiries. The API creates this table on first use as well, so applying
-- this by hand is optional: npx wrangler d1 migrations apply gregory_portfolio --remote
CREATE TABLE IF NOT EXISTS enquiries (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  name       TEXT    NOT NULL,
  email      TEXT    NOT NULL,
  company    TEXT,
  website    TEXT,
  needs      TEXT,
  budget     TEXT,
  timeline   TEXT,
  message    TEXT    NOT NULL,
  country    TEXT,
  emailed    INTEGER NOT NULL DEFAULT 0
);
