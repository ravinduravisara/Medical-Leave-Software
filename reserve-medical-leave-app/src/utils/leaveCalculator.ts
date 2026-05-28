import { parseIsoDateOnly } from './dateUtils';

export function calculateLeaveDays(startDateIso: string, endDateIso: string): number {
  const start = parseIsoDateOnly(startDateIso);
  const end = parseIsoDateOnly(endDateIso);

  const startMid = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
  const endMid = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();

  if (Number.isNaN(startMid) || Number.isNaN(endMid) || endMid < startMid) return 0;

  const diffDays = Math.floor((endMid - startMid) / (24 * 60 * 60 * 1000));
  return diffDays + 1; // inclusive
}
