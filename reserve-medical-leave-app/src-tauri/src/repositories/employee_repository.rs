use rusqlite::{params, Connection};
use uuid::Uuid;

use crate::models::employee::{CreateEmployeeInput, Employee};

pub fn list(conn: &Connection) -> Result<Vec<Employee>, String> {
  let mut stmt = conn
    .prepare(
      "SELECT id, employee_no, full_name, department, position, created_at \
       FROM employees \
       ORDER BY created_at DESC",
    )
    .map_err(|e| e.to_string())?;

  let rows = stmt
    .query_map([], |row| {
      Ok(Employee {
        id: row.get(0)?,
        employee_no: row.get(1)?,
        full_name: row.get(2)?,
        department: row.get(3)?,
        position: row.get(4)?,
        created_at: row.get(5)?,
      })
    })
    .map_err(|e| e.to_string())?;

  let mut employees = Vec::new();
  for r in rows {
    employees.push(r.map_err(|e| e.to_string())?);
  }
  Ok(employees)
}

pub fn create(conn: &Connection, input: CreateEmployeeInput) -> Result<Employee, String> {
  let employee = Employee {
    id: Uuid::new_v4().to_string(),
    employee_no: input.employee_no,
    full_name: input.full_name,
    department: input.department,
    position: input.position,
    created_at: chrono::Utc::now().to_rfc3339(),
  };

  conn
    .execute(
      "INSERT INTO employees (id, employee_no, full_name, department, position, created_at) \
       VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
      params![
        employee.id,
        employee.employee_no,
        employee.full_name,
        employee.department,
        employee.position,
        employee.created_at,
      ],
    )
    .map_err(|e| e.to_string())?;

  Ok(employee)
}
