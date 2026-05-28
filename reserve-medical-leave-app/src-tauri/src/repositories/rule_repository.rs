use rusqlite::{params, Connection, OptionalExtension};

use crate::models::leave_rule::{LeaveRule, SaveLeaveRuleInput};

pub fn get_default(conn: &Connection) -> Result<LeaveRule, String> {
  conn
    .query_row(
      "SELECT id, annual_allowance_days, carry_forward_days, require_certificate_after_days, updated_at \
       FROM leave_rules WHERE id = 'default'",
      [],
      |row| {
        Ok(LeaveRule {
          id: row.get(0)?,
          annual_allowance_days: row.get(1)?,
          carry_forward_days: row.get(2)?,
          require_certificate_after_days: row.get(3)?,
          updated_at: row.get(4)?,
        })
      },
    )
    .optional()
    .map_err(|e| e.to_string())?
    .ok_or_else(|| "Default rule not found".to_string())
}

pub fn save_default(conn: &Connection, input: SaveLeaveRuleInput) -> Result<LeaveRule, String> {
  let updated_at = chrono::Utc::now().to_rfc3339();

  conn
    .execute(
      "INSERT INTO leave_rules (id, annual_allowance_days, carry_forward_days, require_certificate_after_days, updated_at) \
       VALUES ('default', ?1, ?2, ?3, ?4) \
       ON CONFLICT(id) DO UPDATE SET \
         annual_allowance_days = excluded.annual_allowance_days, \
         carry_forward_days = excluded.carry_forward_days, \
         require_certificate_after_days = excluded.require_certificate_after_days, \
         updated_at = excluded.updated_at",
      params![
        input.annual_allowance_days,
        input.carry_forward_days,
        input.require_certificate_after_days,
        updated_at
      ],
    )
    .map_err(|e| e.to_string())?;

  Ok(LeaveRule {
    id: "default".to_string(),
    annual_allowance_days: input.annual_allowance_days,
    carry_forward_days: input.carry_forward_days,
    require_certificate_after_days: input.require_certificate_after_days,
    updated_at: Some(updated_at),
  })
}
