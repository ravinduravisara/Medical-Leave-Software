import { invoke } from '@tauri-apps/api/core';

import type { LeaveBalance, LeaveRecord, LeaveRequestInput } from '../types/leave';

export async function listLeaveHistory(): Promise<LeaveRecord[]> {
  return await invoke<LeaveRecord[]>('list_leave_records');
}

export async function createLeaveRequest(input: LeaveRequestInput): Promise<LeaveRecord> {
  return await invoke<LeaveRecord>('create_leave_record', { input });
}

export async function getLeaveBalance(employeeId: string): Promise<LeaveBalance> {
  return await invoke<LeaveBalance>('get_leave_balance', { employeeId });
}
