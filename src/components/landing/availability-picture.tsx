import { Phone, Video } from 'lucide-react'
import { cn } from '@/lib/utils'

type Slot = { start: number; end: number; booked?: boolean }

const firstHour = 10
const lastHour = 18

// In hours of the day. The free hours are the sample week from the app.
const week: { day: string; slots: Slot[] }[] = [
  { day: 'Mon', slots: [{ start: 10, end: 13 }, { start: 15, end: 18 }, { start: 16, end: 17, booked: true }] },
  { day: 'Tue', slots: [{ start: 10, end: 13 }, { start: 14, end: 18 }] },
  { day: 'Wed', slots: [{ start: 10, end: 18 }, { start: 13, end: 14, booked: true }] },
  { day: 'Thu', slots: [{ start: 11, end: 13 }, { start: 14, end: 18 }] },
  { day: 'Fri', slots: [{ start: 10, end: 16 }, { start: 11, end: 12, booked: true }] },
  { day: 'Sat', slots: [{ start: 11, end: 14 }] },
  { day: 'Sun', slots: [] },
]

const hourLabels = [
  { hour: 10, label: '10 AM' },
  { hour: 12, label: '12 PM' },
  { hour: 14, label: '2 PM' },
  { hour: 16, label: '4 PM' },
  { hour: 18, label: '6 PM' },
]

const prices = [
  { icon: Video, label: 'Video · 30 min', price: '₹1,500' },
  { icon: Phone, label: 'Voice · 15 min', price: '₹800' },
]

const percent = (hours: number) => `${(hours / (lastHour - firstHour)) * 100}%`

/** Decorative picture of a week of open hours, with the price of each call under it. */
export function AvailabilityPicture() {
  return (
    <div
      aria-hidden
      className="flex flex-col items-center justify-center gap-2.5 rounded-3xl bg-violet-100 p-3 select-none sm:gap-3 sm:p-10 lg:min-h-[460px]"
    >
      <div className="w-full max-w-[440px] rounded-2xl border bg-card p-4 shadow-md sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px]/5 font-semibold text-primary">Weekly hours</p>
          <div className="flex gap-3 text-[11px]/[14px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-violet-50" />
              Open
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-violet-500" />
              Booked
            </span>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <div className="relative mt-6 h-[160px] sm:h-[200px] w-9 shrink-0 text-[10px]/3 text-tertiary-foreground">
            {hourLabels.map(({ hour, label }) => (
              <span
                key={hour}
                className="absolute right-0 -translate-y-1/2 whitespace-nowrap"
                style={{ top: percent(hour - firstHour) }}
              >
                {label}
              </span>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-7 gap-1 sm:gap-1.5">
            {week.map(({ day, slots }) => (
              <div key={day} className="flex flex-col gap-2">
                <p
                  className={cn(
                    'text-center text-[11px]/4 font-medium max-[359px]:text-[9px]',
                    slots.length === 0 && 'text-tertiary-foreground',
                  )}
                >
                  {day}
                </p>
                <div className="relative h-[160px] sm:h-[200px] rounded-md bg-subtle">
                  {slots.map(({ start, end, booked }) => (
                    <span
                      key={start}
                      className={cn(
                        'absolute inset-x-0 rounded-md',
                        booked ? 'bg-violet-500' : 'bg-violet-50',
                      )}
                      style={{ top: percent(start - firstHour), height: percent(end - start) }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid w-full max-w-[440px] grid-cols-2 gap-2.5 text-xs/[17px] sm:gap-3 sm:text-[13px]/[17px]">
        {prices.map(({ icon: Icon, label, price }) => (
          <div key={label} className="flex flex-col gap-1 rounded-2xl border bg-card px-3.5 py-3 shadow-md sm:gap-1.5 sm:p-4">
            <p className="flex items-center gap-1.5 whitespace-nowrap text-muted-foreground">
              <Icon className="size-3.5 shrink-0 max-[359px]:hidden" />
              {label}
            </p>
            <p className="text-base/6 font-semibold text-primary sm:text-lg/6">{price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
