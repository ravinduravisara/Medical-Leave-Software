use rusqlite::Connection;
use std::{env, fs, path::PathBuf, sync::Mutex};

pub struct AppDb {
  pub conn: Mutex<Connection>,
}

fn migrations_sql() -> Vec<&'static str> {
  vec![
    include_str!("../migrations/001_create_employees.sql"),
    include_str!("../migrations/002_create_leave_rules.sql"),
    include_str!("../migrations/003_create_leave_records.sql"),
    include_str!("../migrations/004_create_leave_balances.sql"),
    include_str!("../migrations/005_create_indexes.sql"),
  ]
}

pub fn default_db_path() -> Result<PathBuf, String> {
  let exe_path = env::current_exe().map_err(|e| format!("Failed to get current executable path: {e}"))?;
  let exe_dir = exe_path
    .parent()
    .ok_or_else(|| "Failed to determine executable directory".to_string())?;

  // Prefer a project-local database folder when available.
  let mut current_dir = exe_dir.to_path_buf();
  loop {
    let candidate = current_dir.join("database");
    if candidate.is_dir() {
      return Ok(candidate.join("medical_leave.sqlite3"));
    }

    if let Some(parent) = current_dir.parent() {
      current_dir = parent.to_path_buf();
    } else {
      break;
    }
  }

  Ok(exe_dir.join("database").join("medical_leave.sqlite3"))
}

pub fn init_db() -> Result<AppDb, String> {
  let db_path = default_db_path()?;
  println!("Using database path: {}", db_path.display());

  if let Some(parent) = db_path.parent() {
    fs::create_dir_all(parent).map_err(|e| format!("Failed to create db dir: {e}"))?;
  }

  let conn = Connection::open(db_path).map_err(|e| format!("Failed to open sqlite db: {e}"))?;
  conn
    .execute_batch("PRAGMA foreign_keys = ON;")
    .map_err(|e| format!("Failed to set pragma: {e}"))?;

  for sql in migrations_sql() {
    conn
      .execute_batch(sql)
      .map_err(|e| format!("Migration failed: {e}"))?;
  }

  Ok(AppDb {
    conn: Mutex::new(conn),
  })
}
