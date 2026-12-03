export function fmtDate(d: Date, precision: 'day' | 'month' = 'day'): string {
  return precision === 'month'
    ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' })
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
