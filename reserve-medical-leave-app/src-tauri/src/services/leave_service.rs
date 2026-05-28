use chrono::Datelike;
use rusqlite::Connection;

use crate::calculations::leave_calculator;
use crate::models::leave_balance::LeaveBalance;
use crate::models::leave_record::{LeaveRecord, LeaveRequestInput};
use crate::repositories::{leave_repository, rule_repository};

pub fn list_leave_records(conn: &Connection) -> Result<Vec<LeaveRecord>, String> {
  leave_repository::list(conn)
}

pub fn create_leave_record(conn: &Connection, input: LeaveRequestInput) -> Result<LeaveRecord, String> {
  let days = leave_calculator::calculate_leave_days(&input.start_date, &input.end_date)?;
  leave_repository::create(conn, input, days)
}

pub fn get_leave_balance(conn: &Connection, employee_id: &str) -> Result<LeaveBalance, String> {
  let rule = rule_repository::get_default(conn)?;
  let year = chrono::Local::now().year();

  let used = leave_repository::total_used_days_for_year(conn, employee_id, year)?;

  Ok(LeaveBalance {
    employee_id: employee_id.to_string(),
    used_days_this_year: used,
    remaining_days_this_year: (rule.annual_allowance_days - used).max(0),
  })
}
