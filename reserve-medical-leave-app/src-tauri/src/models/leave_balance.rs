use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LeaveBalance {
  pub employee_id: String,
  pub used_days_this_year: i64,
  pub remaining_days_this_year: i64,
}
