use rusqlite::Connection;

use crate::models::employee::{CreateEmployeeInput, Employee};
use crate::repositories::employee_repository;

pub fn list_employees(conn: &Connection) -> Result<Vec<Employee>, String> {
  employee_repository::list(conn)
}

pub fn create_employee(conn: &Connection, input: CreateEmployeeInput) -> Result<Employee, String> {
  employee_repository::create(conn, input)
}
