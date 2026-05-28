export type RemainingLeaveReportRow = {
  employeeId: string;
  employeeName: string;
  remainingDays: number;
};

export type MonthlyLeaveReportRow = {
  month: string; // YYYY-MM
  totalDays: number;
};

export type CertificatePendingReportRow = {
  leaveId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  days: number;
};
