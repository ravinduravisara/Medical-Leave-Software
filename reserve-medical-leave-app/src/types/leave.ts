export type LeaveRecord = {
  id: string;
  employeeId: string;
  startDate: string; // ISO date (YYYY-MM-DD)
  endDate: string; // ISO date (YYYY-MM-DD)
  days: number;
  hasCertificate: boolean;
  notes?: string;
  createdAt?: string;
};

export type LeaveRequestInput = {
  employeeId: string;
  startDate: string;
  endDate: string;
  hasCertificate: boolean;
  notes?: string;
};

export type LeaveBalance = {
  employeeId: string;
  usedDaysThisYear: number;
  remainingDaysThisYear: number;
};
