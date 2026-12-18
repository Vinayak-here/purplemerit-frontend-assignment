import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { TimeOff } from '@/lib/availability'
import { dayOfMonth, formatDay, formatMonth, monthWeeks, toIsoDate } from '@/lib/dates'
import { cn } from '@/lib/utils'

export type DateRange = { from: string; to: string }

type DateRangeCalendarProps = {
  today: string
  /** Days that are already off and can't be picked. */
  taken: TimeOff[]
  range?: DateRange
  onChange: (range: DateRange) => void
  /** Shown under the days of the visible month. */
  footer: (firstDay: string, lastDay: string) => ReactNode
}

const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

/** One month at a time. The first click picks a day, and a later day makes it a range. */
export function DateRangeCalendar({
  today,
  taken,
  range,
  onChange,
  footer,
}: DateRangeCalendarProps) {
  const [monthsAhead, setMonthsAhead] = useState(0)
  const year = Number(today.slice(0, 4))
  const month = Number(today.slice(5, 7)) - 1 + monthsAhead
  const firstDay = toIsoDate(year, month, 1)

  const isTaken = (date: string) => taken.some(({ from, to }) => date >= from && date <= to)

  const pick = (date: string) => {
    const extendsRange =
      range &&
      range.from === range.to &&
      date > range.from &&
      !taken.some(({ from }) => from > range.from && from < date)
    onChange({ from: extendsRange ? range.from : date, to: date })
  }

  const monthButton =
    '-my-1.5 cursor-pointer rounded-md p-1.5 text-primary outline-none hover:bg-subtle focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-30'

  return (
    <div className="flex flex-col gap-1.5 rounded-xl border p-3 sm:p-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={monthsAhead === 0}
          onClick={() => setMonthsAhead(monthsAhead - 1)}
          className={monthButton}
        >
          <ChevronLeft aria-hidden className="size-3.5" />
        </button>
        <p aria-live="polite" className="text-sm/[18px] font-semibold text-primary">
          {formatMonth(firstDay)}
        </p>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setMonthsAhead(monthsAhead + 1)}
          className={monthButton}
        >
          <ChevronRight aria-hidden className="size-3.5" />
        </button>
      </div>
      <div
        aria-hidden
        className="grid h-6 grid-cols-7 items-center text-center text-[11px]/[14px] font-medium text-tertiary-foreground"
      >
        {weekdays.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      {monthWeeks(year, month).map((week, index) => (
        <div key={index} className="grid grid-cols-7">
          {week.map((date, weekday) => {
            if (!date) return <span key={weekday} />
            const isStart = date === range?.from
            const isEnd = date === range?.to
            const isSelected = range && date >= range.from && date <= range.to
            return (
              <button
                key={weekday}
                type="button"
                aria-label={`${formatDay(date)}${isTaken(date) ? ', already unavailable' : ''}`}
                aria-pressed={isSelected}
                disabled={date < today || isTaken(date)}
                onClick={() => pick(date)}
                className={cn(
                  'h-9 cursor-pointer text-[13px]/[17px] text-primary outline-none focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default',
                  date < today && 'text-[#bebdc4]',
                  isTaken(date) && 'text-[#8a8a96] line-through',
                  isSelected ? 'bg-border font-semibold' : 'not-disabled:hover:bg-subtle',
                  (isStart || isEnd) && 'bg-primary text-white',
                  isStart && 'rounded-l-lg',
                  isEnd && 'rounded-r-lg',
                  !isSelected && 'rounded-lg',
                )}
              >
                {dayOfMonth(date)}
              </button>
            )
          })}
        </div>
      ))}
      {footer(firstDay, toIsoDate(year, month + 1, 0))}
    </div>
  )
}
