import { invoke } from '@tauri-apps/api/core';

import type { LeaveRule, SaveLeaveRuleInput } from '../types/rule';

export async function getLeaveRule(): Promise<LeaveRule> {
  return await invoke<LeaveRule>('get_leave_rule');
}

export async function saveLeaveRule(input: SaveLeaveRuleInput): Promise<LeaveRule> {
  return await invoke<LeaveRule>('save_leave_rule', { input });
}
