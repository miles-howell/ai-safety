export const LEVELS = {
  local: 'Springfield area',
  state: 'Missouri',
  federal: 'Federal',
  elsewhere: 'Elsewhere',
} as const;

export const STATUS = {
  upcoming: 'Upcoming',
  proposed: 'Proposed',
  'in-committee': 'In committee',
  passed: 'Passed',
  failed: 'Failed',
  'in-effect': 'In effect',
  withdrawn: 'Withdrawn',
  ongoing: 'Ongoing',
  happened: 'Happened',
} as const;

export function fmtDate(d: Date, precision: 'day' | 'month' = 'day'): string {
  return precision === 'month'
    ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' })
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
