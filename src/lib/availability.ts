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

const midnight = 24 * 60
const step = 30

/** Every half hour of the day, ending with midnight. */
export const timeSteps = Array.from({ length: midnight / step + 1 }, (_, index) => index * step)

export function formatTime(minutes: number) {
  const hour = Math.floor(minutes / 60) % 12 || 12
  const half = minutes % midnight < midnight / 2 ? 'AM' : 'PM'
  return `${hour}:${String(minutes % 60).padStart(2, '0')} ${half}`
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both are in the same half of the day. */
export function formatBlock({ start, end }: TimeBlock) {
  const from = formatTime(start)
  const to = formatTime(end)
  const sameHalf = from.slice(-2) === to.slice(-2) && end < midnight
  return `${sameHalf ? from.slice(0, -3) : from} – ${to}`
}

/** Times inside a block, or touching it, are taken. */
export function isInUse(time: number, blocks: TimeBlock[]) {
  return blocks.some(({ start, end }) => time >= start && time <= end)
}

/** The latest a block can end when it starts at this time: before the next block, or midnight. */
export function latestEnd(start: number, blocks: TimeBlock[]) {
  const later = blocks.map((block) => block.start).filter((time) => time > start)
  return later.length > 0 ? Math.min(...later) - step : midnight
}

export function canStartAt(time: number, blocks: TimeBlock[]) {
  return !isInUse(time, blocks) && latestEnd(time, blocks) > time
}

/** Two hours from this start, or less when something is in the way. */
export function blockFrom(start: number, blocks: TimeBlock[]): TimeBlock {
  return { start, end: Math.min(start + 120, latestEnd(start, blocks)) }
}

/** New hours to offer: an hour after the last ones, or the first gap. Undefined when the day is full. */
export function suggestBlock(blocks: TimeBlock[]): TimeBlock | undefined {
  const afterLast = Math.max(...blocks.map(({ end }) => end)) + 60
  const start = canStartAt(afterLast, blocks)
    ? afterLast
    : timeSteps.find((time) => canStartAt(time, blocks))
  return start === undefined ? undefined : blockFrom(start, blocks)
}

/** Puts a day's hours in order. A day with none left is switched off. */
export function dayWithBlocks(blocks: TimeBlock[]): DayHours {
  return { on: blocks.length > 0, blocks: blocks.toSorted((a, b) => a.start - b.start) }
}

export function hasSameHours(a: DayHours, b: DayHours) {
  return a.on === b.on && JSON.stringify(a.blocks) === JSON.stringify(b.blocks)
}
