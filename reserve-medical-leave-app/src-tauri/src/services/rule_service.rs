use rusqlite::Connection;

use crate::models::leave_rule::{LeaveRule, SaveLeaveRuleInput};
use crate::repositories::rule_repository;

pub fn get_leave_rule(conn: &Connection) -> Result<LeaveRule, String> {
  rule_repository::get_default(conn)
}

pub fn save_leave_rule(conn: &Connection, input: SaveLeaveRuleInput) -> Result<LeaveRule, String> {
  rule_repository::save_default(conn, input)
}
