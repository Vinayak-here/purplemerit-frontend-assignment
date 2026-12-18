export const dayNames = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const

/** Start and end in minutes after midnight. */
export type TimeBlock = { start: number; end: number }
export type DayHours = { on: boolean; blocks: TimeBlock[] }
export type TimeOff = { id: string; month: string; days: string; reason: string }
export type BookingRules = { breakMinutes: number; noticeHours: number; daysAhead: number }
/** Whole rupees, kept as typed. */
export type Prices = { video: string; voice: string }

export type Availability = {
  timezone: string
  /** One entry for each name in dayNames. */
  week: DayHours[]
  timeOff: TimeOff[]
  rules: BookingRules
  prices: Prices
}

export const timezones = [
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)' },
  { value: 'Asia/Dubai', label: 'Asia/Dubai (GST)' },
  { value: 'Asia/Singapore', label: 'Asia/Singapore (SGT)' },
  { value: 'Europe/London', label: 'Europe/London (UK)' },
  { value: 'America/New_York', label: 'America/New York (ET)' },
]

export const recommendedRules: BookingRules = { breakMinutes: 15, noticeHours: 24, daysAhead: 30 }

const hours = (start: number, end: number): TimeBlock => ({ start: start * 60, end: end * 60 })

// Used when a day without hours is switched on.
const defaultBlock = hours(10, 18)

// Sample hours from the design.
const sampleAvailability: Availability = {
  timezone: 'Asia/Kolkata',
  week: [
    { on: true, blocks: [hours(10, 13), hours(15, 18)] },
    { on: true, blocks: [hours(10, 13), hours(14, 18)] },
    { on: true, blocks: [hours(10, 18)] },
    { on: true, blocks: [hours(11, 13), hours(14, 18)] },
    { on: true, blocks: [hours(10, 16)] },
    { on: true, blocks: [hours(11, 14)] },
    { on: false, blocks: [] },
  ],
  timeOff: [{ id: 'travelling', month: 'Oct', days: '15–18', reason: 'Travelling' }],
  rules: recommendedRules,
  prices: { video: '1500', voice: '800' },
}

const storageKey = 'availability'

/** Keeps the settings until the tab closes. There is no backend. */
export function saveAvailability(availability: Availability) {
  sessionStorage.setItem(storageKey, JSON.stringify(availability))
}

export function getAvailability(): Availability {
  const saved = sessionStorage.getItem(storageKey)
  return saved ? (JSON.parse(saved) as Availability) : sampleAvailability
}

/** Switches a day on or off. Its hours are kept, so switching it back on restores them. */
export function toggleDay(day: DayHours): DayHours {
  const blocks = day.blocks.length > 0 ? day.blocks : [defaultBlock]
  return day.on ? { ...day, on: false } : { on: true, blocks }
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both are in the same half of the day. */
export function formatBlock({ start, end }: TimeBlock) {
  const time = (minutes: number) =>
    `${Math.floor(minutes / 60) % 12 || 12}:${String(minutes % 60).padStart(2, '0')}`
  const half = (minutes: number) => (minutes % 1440 < 720 ? 'AM' : 'PM')
  const startHalf = half(start) === half(end) ? '' : ` ${half(start)}`
  return `${time(start)}${startHalf} – ${time(end)} ${half(end)}`
}
