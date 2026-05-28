CREATE TABLE IF NOT EXISTS employees (
  id TEXT PRIMARY KEY,
  employee_no TEXT NOT NULL,
  full_name TEXT NOT NULL,
  department TEXT,
  position TEXT,
  created_at TEXT NOT NULL
);
