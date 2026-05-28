export function toIsoDateOnly(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function todayIso(): string {
  return toIsoDateOnly(new Date());
}

export function parseIsoDateOnly(value: string): Date {
  // Treat as local date
  const [yyyy, mm, dd] = value.split('-').map((s) => Number(s));
  return new Date(yyyy, (mm ?? 1) - 1, dd ?? 1);
}
