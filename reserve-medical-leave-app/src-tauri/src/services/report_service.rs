use chrono::Datelike;
use rusqlite::Connection;

use crate::repositories::{report_repository, rule_repository};

pub fn remaining_leave(conn: &Connection) -> Result<Vec<report_repository::RemainingLeaveReportRow>, String> {
  let rule = rule_repository::get_default(conn)?;
  let year = chrono::Local::now().year();
  report_repository::remaining_leave(conn, year, rule.annual_allowance_days)
}

pub fn monthly_leave(conn: &Connection) -> Result<Vec<report_repository::MonthlyLeaveReportRow>, String> {
  report_repository::monthly_leave(conn)
}

pub fn certificate_pending(conn: &Connection) -> Result<Vec<report_repository::CertificatePendingReportRow>, String> {
  report_repository::certificate_pending(conn)
}
