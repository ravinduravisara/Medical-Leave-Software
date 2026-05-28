import { invoke } from '@tauri-apps/api/core';

import type { CreateEmployeeInput, Employee } from '../types/employee';

export async function listEmployees(): Promise<Employee[]> {
  return await invoke<Employee[]>('list_employees');
}

export async function createEmployee(input: CreateEmployeeInput): Promise<Employee> {
  return await invoke<Employee>('create_employee', { input });
}
