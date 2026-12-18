// Dates are kept as "2026-10-20" text, which sorts and compares correctly.

export function toIsoDate(year: number, month: number, day: number) {
  return new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10)
}

function format(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(date).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' })
}

/** "Tue, Oct 20" */
export const formatDay = (date: string) =>
  format(date, { weekday: 'short', month: 'short', day: 'numeric' })

/** "October 2026" */
export const formatMonth = (date: string) => format(date, { month: 'long', year: 'numeric' })

/** "Oct" */
export const shortMonth = (date: string) => format(date, { month: 'short' })

export const dayOfMonth = (date: string) => Number(date.slice(8))

/** How many days a range has, counting both ends. */
export const countDays = (from: string, to: string) =>
  (Date.parse(to) - Date.parse(from)) / (24 * 60 * 60 * 1000) + 1

/** The month as calendar rows from Monday to Sunday. Days outside the month are undefined. */
export function monthWeeks(year: number, month: number): (string | undefined)[][] {
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const blanks = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7
  const weeks = Math.ceil((blanks + daysInMonth) / 7)
  return Array.from({ length: weeks }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const day = week * 7 + weekday - blanks + 1
      return day >= 1 && day <= daysInMonth ? toIsoDate(year, month, day) : undefined
    }),
  )
}
