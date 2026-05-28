CREATE TABLE IF NOT EXISTS leave_rules (
  id TEXT PRIMARY KEY,
  annual_allowance_days INTEGER NOT NULL,
  carry_forward_days INTEGER NOT NULL,
  require_certificate_after_days INTEGER NOT NULL,
  updated_at TEXT
);

INSERT OR IGNORE INTO leave_rules (id, annual_allowance_days, carry_forward_days, require_certificate_after_days, updated_at)
VALUES ('default', 21, 0, 2, NULL);
