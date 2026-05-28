export type LeaveRule = {
  id: string;
  annualAllowanceDays: number;
  carryForwardDays: number;
  requireCertificateAfterDays: number;
  updatedAt?: string;
};

export type SaveLeaveRuleInput = Omit<LeaveRule, 'id' | 'updatedAt'>;
