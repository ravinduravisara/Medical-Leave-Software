import { invoke } from '@tauri-apps/api/core';

import type {
  CertificatePendingReportRow,
  MonthlyLeaveReportRow,
  RemainingLeaveReportRow,
} from '../types/report';
import { listEmployees } from './employeeService';
import { listLeaveHistory } from './leaveService';
import { getLeaveRule } from './ruleService';

export async function getRemainingLeaveReport(): Promise<RemainingLeaveReportRow[]> {
  try {
    return await invoke<RemainingLeaveReportRow[]>('report_remaining_leave');
  } catch {
    const [employees, rule, records] = await Promise.all([
      listEmployees(),
      getLeaveRule(),
      listLeaveHistory(),
    ]);

    const year = new Date().getFullYear();

    return employees.map((e) => {
      const used = records
        .filter((r) => r.employeeId === e.id)
        .filter((r) => new Date(r.startDate).getFullYear() === year)
        .reduce((sum, r) => sum + r.days, 0);

      return {
        employeeId: e.id,
        employeeName: e.fullName,
        remainingDays: Math.max(0, rule.annualAllowanceDays - used),
      };
    });
  }
}

export async function getMonthlyLeaveReport(): Promise<MonthlyLeaveReportRow[]> {
  try {
    return await invoke<MonthlyLeaveReportRow[]>('report_monthly_leave');
  } catch {
    const records = await listLeaveHistory();
    const grouped = new Map<string, number>();

    for (const r of records) {
      const month = r.startDate.slice(0, 7);
      grouped.set(month, (grouped.get(month) ?? 0) + r.days);
    }

    return [...grouped.entries()]
      .sort(([a], [b]) => (a < b ? 1 : -1))
      .map(([month, totalDays]) => ({ month, totalDays }));
  }
}

export async function getCertificatePendingReport(): Promise<CertificatePendingReportRow[]> {
  try {
    return await invoke<CertificatePendingReportRow[]>('report_certificate_pending');
  } catch {
    const [employees, records] = await Promise.all([listEmployees(), listLeaveHistory()]);
    const nameById = new Map(employees.map((e) => [e.id, e.fullName] as const));

    return records
      .filter((r) => !r.hasCertificate)
      .slice(0, 50)
      .map((r) => ({
        leaveId: r.id,
        employeeName: nameById.get(r.employeeId) ?? r.employeeId,
        startDate: r.startDate,
        endDate: r.endDate,
        days: r.days,
      }));
  }
}
