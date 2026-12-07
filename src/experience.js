// Career start: 1 April 2023. Everything below is counted live from today's date.
export const CAREER_START = new Date(2023, 3, 1)

export function monthsSince(start = CAREER_START, now = new Date()) {
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
  if (now.getDate() < start.getDate()) months -= 1
  return Math.max(0, months)
}

// "3 years 8 months"
export function experienceText(now = new Date()) {
  const months = monthsSince(CAREER_START, now)
  const y = Math.floor(months / 12), m = months % 12
  const part = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`
  return [y && part(y, 'year'), m && part(m, 'month')].filter(Boolean).join(' ') || 'Less than a month'
}

// Rounded down to the nearest half year: "3+ yrs", "3.5+ yrs", "4+ yrs" ...
export function experienceShort(now = new Date()) {
  const halves = Math.floor(monthsSince(CAREER_START, now) / 6)
  const years = halves / 2
  return `${years}+ ${years === 1 ? 'yr' : 'yrs'}`
}
