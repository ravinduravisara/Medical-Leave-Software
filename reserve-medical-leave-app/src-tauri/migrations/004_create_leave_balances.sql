-- Optional denormalized balances table (the app can also compute on the fly).
CREATE TABLE IF NOT EXISTS leave_balances (
  employee_id TEXT PRIMARY KEY,
  used_days_this_year INTEGER NOT NULL,
  remaining_days_this_year INTEGER NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);
