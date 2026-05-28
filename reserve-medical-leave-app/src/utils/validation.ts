export function isNonEmpty(value: string | undefined | null): boolean {
  return Boolean(value && value.trim().length > 0);
}

export function assertNonEmpty(value: string, fieldName: string): string {
  if (!isNonEmpty(value)) throw new Error(`${fieldName} is required.`);
  return value.trim();
}
