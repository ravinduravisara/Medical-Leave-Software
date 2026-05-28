-- Demo seed data (optional). You can run this manually against the SQLite DB.

INSERT OR IGNORE INTO employees (id, employee_no, full_name, department, position, created_at)
VALUES
  ('e1', 'EMP-001', 'A. Perera', 'HR', 'Officer', datetime('now')),
  ('e2', 'EMP-002', 'S. Silva', 'Finance', 'Assistant', datetime('now'));

INSERT OR IGNORE INTO leave_rules (id, annual_allowance_days, carry_forward_days, require_certificate_after_days, updated_at)
VALUES ('default', 21, 0, 2, datetime('now'));

INSERT OR IGNORE INTO leave_records (id, employee_id, start_date, end_date, days, has_certificate, notes, created_at)
VALUES
  ('l1', 'e1', '2026-05-10', '2026-05-11', 2, 1, 'Flu', datetime('now')),
  ('l2', 'e2', '2026-05-20', '2026-05-22', 3, 0, 'Pending certificate', datetime('now'));
