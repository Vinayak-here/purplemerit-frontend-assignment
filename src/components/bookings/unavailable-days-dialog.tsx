import { CalendarDays, TriangleAlert } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { useState, type ReactNode } from 'react'
import { DateRangeCalendar, type DateRange } from '@/components/bookings/date-range-calendar'
import { PopUp, PopUpHeader } from '@/components/bookings/pop-up'
import { Button } from '@/components/ui/button'
import { formatTimeOff, type TimeOff } from '@/lib/availability'
import { today, useCalls, type Call } from '@/lib/calls'
import { countDays, formatDay, toIsoDate } from '@/lib/dates'

type UnavailableDaysDialogProps = {
  timeOff: TimeOff[]
  onAdd: (added: TimeOff) => void
  /** The button that opens the pop-up. */
  children: ReactNode
}

export function UnavailableDaysDialog({ timeOff, onAdd, children }: UnavailableDaysDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <PopUp trigger={children} open={open} onOpenChange={setOpen}>
      <UnavailableDaysForm
        timeOff={timeOff}
        onAdd={(added) => {
          onAdd(added)
          setOpen(false)
        }}
      />
    </PopUp>
  )
}

// Every sample call is in October 2026.
const callDate = (day: number) => toIsoDate(2026, 9, day)

function UnavailableDaysForm({ timeOff, onAdd }: Omit<UnavailableDaysDialogProps, 'children'>) {
  const { upcoming } = useCalls()
  const [range, setRange] = useState<DateRange>()
  const [reason, setReason] = useState('')
  const affected = upcoming.filter(
    ({ day }) => range && callDate(day) >= range.from && callDate(day) <= range.to,
  )

  return (
    <form
      className="flex flex-col gap-[18px] text-[13px]/[17px]"
      onSubmit={(event) => {
        event.preventDefault()
        if (range) onAdd({ ...range, id: range.from, reason: reason.trim() })
      }}
    >
      <PopUpHeader title="Add unavailable days">
        Pick the days you’re not available. No one can book you on these days.
      </PopUpHeader>

      <DateRangeCalendar
        today={callDate(today)}
        taken={timeOff}
        range={range}
        onChange={setRange}
        footer={(firstDay, lastDay) =>
          timeOff
            .filter(({ from, to }) => from <= lastDay && to >= firstDay)
            .map((item) => (
              <p key={item.id} className="text-[11px]/[14px] text-tertiary-foreground">
                {formatTimeOff(item)} is already unavailable{item.reason && ` (${item.reason})`}
              </p>
            ))
        }
      />

      <p
        aria-live="polite"
        className="flex items-center gap-2 rounded-[10px] bg-subtle px-3 py-2.5 font-semibold text-primary"
      >
        <CalendarDays aria-hidden className="size-3.5 shrink-0" />
        {range ? <RangeSummary {...range} /> : 'Pick one day, or a first and last day'}
      </p>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="time-off-reason" className="text-xs/4 font-semibold">
          Note for yourself (optional)
        </label>
        <input
          id="time-off-reason"
          autoComplete="off"
          maxLength={40}
          placeholder="e.g. Goa shoot"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="h-10 rounded-[10px] border bg-transparent px-3 text-base text-primary outline-none placeholder:text-tertiary-foreground focus:border-primary focus:ring-1 focus:ring-primary sm:text-sm"
        />
      </div>

      {affected.length > 0 && <AffectedCalls calls={affected} />}

      <div className="flex justify-end gap-2.5 max-[359px]:flex-col-reverse">
        <Dialog.Close asChild>
          <Button
            type="button"
            variant="outline"
            className="h-[42px] rounded-[10px] bg-card px-[18px] text-sm/[18px] text-primary"
          >
            Cancel
          </Button>
        </Dialog.Close>
        <Button
          type="submit"
          disabled={!range}
          className="h-[42px] rounded-[10px] px-[18px] text-sm/[18px]"
        >
          Add unavailable days
        </Button>
      </div>
    </form>
  )
}

function RangeSummary({ from, to }: DateRange) {
  if (from === to) return <span>{formatDay(from)} · 1 day unavailable</span>
  return (
    <span>
      {formatDay(from)} – {formatDay(to)} · {countDays(from, to)} days unavailable
    </span>
  )
}

function AffectedCalls({ calls }: { calls: Call[] }) {
  const isOne = calls.length === 1

  return (
    <section
      role="status"
      className="flex flex-col gap-2.5 rounded-xl bg-[#fff4e5] px-4 py-3.5 text-[#96570a]"
    >
      <h3 className="flex items-center gap-2 font-semibold">
        <TriangleAlert aria-hidden className="size-3.5 shrink-0" />
        {isOne ? '1 booked call falls' : `${calls.length} booked calls fall`} on these days
      </h3>
      {calls.map(({ id, name, weekday, day, time, kind }) => (
        <p key={id} className="flex flex-wrap gap-x-2 gap-y-0.5">
          <span className="font-semibold text-primary">{name}</span>
          <span className="text-xs/[17px] text-muted-foreground">
            {weekday}, Oct {day} · {time} · {kind}
          </span>
        </p>
      ))}
      <p className="text-[13px]/[19px]">
        {isOne
          ? 'This call stays booked. If you can’t make it, cancel it from Upcoming'
          : 'These calls stay booked. If you can’t make one, cancel it from Upcoming'}{' '}
        — they’ll get your booking link to pick another time.
      </p>
    </section>
  )
}
