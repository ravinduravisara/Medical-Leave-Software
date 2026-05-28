use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LeaveRecord {
  pub id: String,
  pub employee_id: String,
  pub start_date: String,
  pub end_date: String,
  pub days: i64,
  pub has_certificate: bool,
  pub notes: Option<String>,
  pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LeaveRequestInput {
  pub employee_id: String,
  pub start_date: String,
  pub end_date: String,
  pub has_certificate: bool,
  pub notes: Option<String>,
}
