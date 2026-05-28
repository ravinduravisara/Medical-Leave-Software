use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Employee {
  pub id: String,
  pub employee_no: String,
  pub full_name: String,
  pub department: Option<String>,
  pub position: Option<String>,
  pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateEmployeeInput {
  pub employee_no: String,
  pub full_name: String,
  pub department: Option<String>,
  pub position: Option<String>,
}
