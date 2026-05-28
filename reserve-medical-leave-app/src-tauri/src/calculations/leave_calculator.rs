use chrono::NaiveDate;

pub fn calculate_leave_days(start_date: &str, end_date: &str) -> Result<i64, String> {
  let start = NaiveDate::parse_from_str(start_date, "%Y-%m-%d")
    .map_err(|_| "Invalid startDate".to_string())?;
  let end = NaiveDate::parse_from_str(end_date, "%Y-%m-%d")
    .map_err(|_| "Invalid endDate".to_string())?;

  if end < start {
    return Ok(0);
  }

  let days = (end - start).num_days() + 1;
  Ok(days)
}
