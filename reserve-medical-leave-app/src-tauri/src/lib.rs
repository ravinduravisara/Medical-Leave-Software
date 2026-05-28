#![cfg_attr(mobile, tauri::mobile_entry_point)]

mod calculations;
mod db;
mod models;
mod repositories;
mod services;

use crate::{
  db::{default_db_path, init_db, AppDb},
  models::{
    employee::{CreateEmployeeInput, Employee},
    leave_balance::LeaveBalance,
    leave_record::{LeaveRecord, LeaveRequestInput},
    leave_rule::{LeaveRule, SaveLeaveRuleInput},
  },
  services::{employee_service, leave_service, rule_service},
};
use tauri::{Builder, Manager, State};

#[tauri::command]
fn list_employees(db: State<'_, AppDb>) -> Result<Vec<Employee>, String> {
  let conn = db.conn.lock().map_err(|e| e.to_string())?;
  employee_service::list_employees(&conn)
}

#[tauri::command]
fn create_employee(
  db: State<'_, AppDb>,
  input: CreateEmployeeInput,
) -> Result<Employee, String> {
  let conn = db.conn.lock().map_err(|e| e.to_string())?;
  employee_service::create_employee(&conn, input)
}

#[tauri::command]
fn get_leave_rule(db: State<'_, AppDb>) -> Result<LeaveRule, String> {
  let conn = db.conn.lock().map_err(|e| e.to_string())?;
  rule_service::get_leave_rule(&conn)
}

#[tauri::command]
fn save_leave_rule(
  db: State<'_, AppDb>,
  input: SaveLeaveRuleInput,
) -> Result<LeaveRule, String> {
  let conn = db.conn.lock().map_err(|e| e.to_string())?;
  rule_service::save_leave_rule(&conn, input)
}

#[tauri::command]
fn list_leave_records(db: State<'_, AppDb>) -> Result<Vec<LeaveRecord>, String> {
  let conn = db.conn.lock().map_err(|e| e.to_string())?;
  leave_service::list_leave_records(&conn)
}

#[tauri::command]
fn create_leave_record(
  db: State<'_, AppDb>,
  input: LeaveRequestInput,
) -> Result<LeaveRecord, String> {
  let conn = db.conn.lock().map_err(|e| e.to_string())?;
  leave_service::create_leave_record(&conn, input)
}

#[tauri::command]
fn get_leave_balance(db: State<'_, AppDb>, employee_id: String) -> Result<LeaveBalance, String> {
  let conn = db.conn.lock().map_err(|e| e.to_string())?;
  leave_service::get_leave_balance(&conn, &employee_id)
}

#[tauri::command]
fn get_database_path() -> Result<String, String> {
  default_db_path().map(|p| p.display().to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  Builder::default()
    .setup(|app| {
      let db = init_db()?;
      app.manage(db);

      if cfg!(debug_assertions) {
        app.handle().plugin(
          tauri_plugin_log::Builder::default()
            .level(log::LevelFilter::Info)
            .build(),
        )?;
      }
      Ok(())
    })
    .invoke_handler(tauri::generate_handler![
      list_employees,
      create_employee,
      get_leave_rule,
      save_leave_rule,
      list_leave_records,
      create_leave_record,
      get_leave_balance,
      get_database_path,
    ])
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
