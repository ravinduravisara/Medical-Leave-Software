use rusqlite::{params, Connection};
use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RemainingLeaveReportRow {
  pub employee_id: String,
  pub employee_name: String,
  pub remaining_days: i64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MonthlyLeaveReportRow {
  pub month: String,
  pub total_days: i64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CertificatePendingReportRow {
  pub leave_id: String,
  pub employee_name: String,
  pub start_date: String,
  pub end_date: String,
  pub days: i64,
}

pub fn remaining_leave(conn: &Connection, year: i32, annual_allowance_days: i64) -> Result<Vec<RemainingLeaveReportRow>, String> {
  let prefix = format!("{}%", format!("{}-", year));

  let mut stmt = conn
    .prepare(
      "SELECT e.id, e.full_name, COALESCE(SUM(l.days), 0) AS used_days \
       FROM employees e \
       LEFT JOIN leave_records l \
         ON l.employee_id = e.id AND l.start_date LIKE ?1 \
       GROUP BY e.id, e.full_name \
       ORDER BY e.full_name ASC",
    )
    .map_err(|e| e.to_string())?;

  let rows = stmt
    .query_map(params![prefix], |row| {
      let used: i64 = row.get(2)?;
      Ok(RemainingLeaveReportRow {
        employee_id: row.get(0)?,
        employee_name: row.get(1)?,
        remaining_days: (annual_allowance_days - used).max(0),
      })
    })
    .map_err(|e| e.to_string())?;

  let mut out = Vec::new();
  for r in rows {
    out.push(r.map_err(|e| e.to_string())?);
  }
  Ok(out)
}

pub fn monthly_leave(conn: &Connection) -> Result<Vec<MonthlyLeaveReportRow>, String> {
  let mut stmt = conn
    .prepare(
      "SELECT substr(start_date, 1, 7) AS month, COALESCE(SUM(days), 0) AS total_days \
       FROM leave_records \
       GROUP BY month \
       ORDER BY month DESC",
    )
    .map_err(|e| e.to_string())?;

  let rows = stmt
    .query_map([], |row| {
      Ok(MonthlyLeaveReportRow {
        month: row.get(0)?,
        total_days: row.get(1)?,
      })
    })
    .map_err(|e| e.to_string())?;

  let mut out = Vec::new();
  for r in rows {
    out.push(r.map_err(|e| e.to_string())?);
  }
  Ok(out)
}

pub fn certificate_pending(conn: &Connection) -> Result<Vec<CertificatePendingReportRow>, String> {
  let mut stmt = conn
    .prepare(
      "SELECT l.id, e.full_name, l.start_date, l.end_date, l.days \
       FROM leave_records l \
       JOIN employees e ON e.id = l.employee_id \
       WHERE l.has_certificate = 0 \
       ORDER BY l.created_at DESC \
       LIMIT 50",
    )
    .map_err(|e| e.to_string())?;

  let rows = stmt
    .query_map([], |row| {
      Ok(CertificatePendingReportRow {
        leave_id: row.get(0)?,
        employee_name: row.get(1)?,
        start_date: row.get(2)?,
        end_date: row.get(3)?,
        days: row.get(4)?,
      })
    })
    .map_err(|e| e.to_string())?;

  let mut out = Vec::new();
  for r in rows {
    out.push(r.map_err(|e| e.to_string())?);
  }
  Ok(out)
}
