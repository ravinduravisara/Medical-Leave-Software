use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LeaveRule {
  pub id: String,
  pub annual_allowance_days: i64,
  pub carry_forward_days: i64,
  pub require_certificate_after_days: i64,
  pub updated_at: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SaveLeaveRuleInput {
  pub annual_allowance_days: i64,
  pub carry_forward_days: i64,
  pub require_certificate_after_days: i64,
}
