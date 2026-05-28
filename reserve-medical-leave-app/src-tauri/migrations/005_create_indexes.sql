CREATE INDEX IF NOT EXISTS idx_employees_employee_no ON employees(employee_no);
CREATE INDEX IF NOT EXISTS idx_leave_records_employee_id ON leave_records(employee_id);
CREATE INDEX IF NOT EXISTS idx_leave_records_start_date ON leave_records(start_date);
