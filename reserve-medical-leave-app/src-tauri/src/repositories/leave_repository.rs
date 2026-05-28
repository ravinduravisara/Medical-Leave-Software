use rusqlite::{params, Connection};
use uuid::Uuid;

use crate::models::leave_record::{LeaveRecord, LeaveRequestInput};

pub fn list(conn: &Connection) -> Result<Vec<LeaveRecord>, String> {
  let mut stmt = conn
    .prepare(
      "SELECT id, employee_id, start_date, end_date, days, has_certificate, notes, created_at \
       FROM leave_records \
       ORDER BY created_at DESC",
    )
    .map_err(|e| e.to_string())?;

  let rows = stmt
    .query_map([], |row| {
      let has_cert: i64 = row.get(5)?;
      Ok(LeaveRecord {
        id: row.get(0)?,
        employee_id: row.get(1)?,
        start_date: row.get(2)?,
        end_date: row.get(3)?,
        days: row.get(4)?,
        has_certificate: has_cert != 0,
        notes: row.get(6)?,
        created_at: row.get(7)?,
      })
    })
    .map_err(|e| e.to_string())?;

  let mut records = Vec::new();
  for r in rows {
    records.push(r.map_err(|e| e.to_string())?);
  }
  Ok(records)
}

pub fn create(conn: &Connection, input: LeaveRequestInput, days: i64) -> Result<LeaveRecord, String> {
  let record = LeaveRecord {
    id: Uuid::new_v4().to_string(),
    employee_id: input.employee_id,
    start_date: input.start_date,
    end_date: input.end_date,
    days,
    has_certificate: input.has_certificate,
    notes: input.notes,
    created_at: chrono::Utc::now().to_rfc3339(),
  };

  conn
    .execute(
      "INSERT INTO leave_records (id, employee_id, start_date, end_date, days, has_certificate, notes, created_at) \
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
      params![
        record.id,
        record.employee_id,
        record.start_date,
        record.end_date,
        record.days,
        if record.has_certificate { 1 } else { 0 },
        record.notes,
        record.created_at,
      ],
    )
    .map_err(|e| e.to_string())?;

  Ok(record)
}

pub fn total_used_days_for_year(conn: &Connection, employee_id: &str, year: i32) -> Result<i64, String> {
  let year_prefix = format!("{}-", year);
  let mut stmt = conn
    .prepare(
      "SELECT COALESCE(SUM(days), 0) \
       FROM leave_records \
       WHERE employee_id = ?1 AND start_date LIKE ?2",
    )
    .map_err(|e| e.to_string())?;

  let used: i64 = stmt
    .query_row(params![employee_id, format!("{}%", year_prefix)], |row| row.get(0))
    .map_err(|e| e.to_string())?;
  Ok(used)
}
