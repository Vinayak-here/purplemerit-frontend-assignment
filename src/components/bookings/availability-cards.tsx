import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { CardButton } from '@/components/bookings/call-parts'
import { CompactSelect } from '@/components/bookings/compact-select'
import { UnavailableDaysDialog } from '@/components/bookings/unavailable-days-dialog'
import {
  formatTimeOff,
  recommendedRules,
  type BookingRules,
  type TimeOff,
} from '@/lib/availability'
import { dayOfMonth, shortMonth } from '@/lib/dates'

type SideCardProps = { title: string; description: string; className: string; children: ReactNode }

function SideCard({ title, description, className, children }: SideCardProps) {
  return (
    <section className={`flex flex-col rounded-[14px] border p-5 ${className}`}>
      <h2 className="text-[15px]/5 font-semibold text-primary">{title}</h2>
      <p className="text-xs/4 text-muted-foreground">{description}</p>
      {children}
    </section>
  )
}

type UnavailableDaysProps = { timeOff: TimeOff[]; onChange: (timeOff: TimeOff[]) => void }

export function UnavailableDays({ timeOff, onChange }: UnavailableDaysProps) {
  return (
    <SideCard
      title="Unavailable days"
      description="No one can book you on these days. If your AI agent is on, it still takes brand calls."
      className="gap-3"
    >
      {timeOff.length > 0 && (
        <ul className="flex flex-col gap-2">
          {timeOff.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-[10px] bg-subtle px-3 py-2.5"
            >
              <div className="flex min-w-11 flex-col items-center font-semibold">
                <span className="text-[10px]/[13px] text-tertiary-foreground uppercase">
                  {shortMonth(item.from)}
                  {shortMonth(item.to) !== shortMonth(item.from) && `–${shortMonth(item.to)}`}
                </span>
                <span className="text-[15px]/5 text-primary">
                  {dayOfMonth(item.from)}
                  {item.to !== item.from && `–${dayOfMonth(item.to)}`}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[13px]/[17px] font-semibold wrap-anywhere text-primary">
                  {item.reason || 'Time off'}
                </span>
                <span className="text-xs/4 text-muted-foreground">Unavailable all day</span>
              </div>
              <button
                type="button"
                aria-label={`Remove ${item.reason || 'time off'}, ${formatTimeOff(item)}`}
                onClick={() => onChange(timeOff.filter((other) => other !== item))}
                className="-mr-1.5 cursor-pointer rounded-sm p-1.5 text-tertiary-foreground outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <X aria-hidden className="size-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <UnavailableDaysDialog
        timeOff={timeOff}
        onAdd={(added) =>
          onChange([...timeOff, added].toSorted((a, b) => a.from.localeCompare(b.from)))
        }
      >
        <CardButton variant="outline">Add unavailable days</CardButton>
      </UnavailableDaysDialog>
    </SideCard>
  )
}

const ruleFields: {
  key: keyof BookingRules
  label: string
  options: { value: number; label: string }[]
}[] = [
  {
    key: 'breakMinutes',
    label: 'Break between calls',
    options: [
      { value: 0, label: 'No break' },
      { value: 5, label: '5 min' },
      { value: 10, label: '10 min' },
      { value: 15, label: '15 min' },
      { value: 30, label: '30 min' },
    ],
  },
  {
    key: 'noticeHours',
    label: 'Notice before a booking',
    options: [
      { value: 4, label: '4 hours' },
      { value: 12, label: '12 hours' },
      { value: 24, label: '24 hours' },
      { value: 48, label: '48 hours' },
    ],
  },
  {
    key: 'daysAhead',
    label: 'Book up to',
    options: [
      { value: 14, label: '14 days ahead' },
      { value: 30, label: '30 days ahead' },
      { value: 60, label: '60 days ahead' },
      { value: 90, label: '90 days ahead' },
    ],
  },
]

type BookingRulesCardProps = { rules: BookingRules; onChange: (rules: BookingRules) => void }

export function BookingRulesCard({ rules, onChange }: BookingRulesCardProps) {
  return (
    <SideCard
      title="Booking rules"
      description="Recommended settings — most creators keep these."
      className="gap-3.5"
    >
      {ruleFields.map(({ key, label, options }) => (
        <label
          key={key}
          className="flex items-center justify-between gap-2.5 text-[13px]/[17px] font-medium"
        >
          {label}
          <CompactSelect
            aria-label={label}
            options={options}
            value={rules[key]}
            onChange={(value) => onChange({ ...rules, [key]: value })}
          />
        </label>
      ))}
      <button
        type="button"
        onClick={() => onChange(recommendedRules)}
        className="tap-area cursor-pointer self-start rounded-sm text-xs/4 font-semibold outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Reset to recommended
      </button>
    </SideCard>
  )
}

export function BarterCard() {
  return (
    <SideCard
      title="Barter collaborations"
      description="Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count."
      className="gap-2.5"
    >
      <p className="flex gap-2 text-[13px]/[17px] font-semibold text-primary">
        <span aria-hidden className="mt-[5px] size-2 shrink-0 rounded-full bg-primary" />
        Available to you — under 10,000 Instagram followers
      </p>
      <p className="text-xs/4 text-muted-foreground">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </SideCard>
  )
}
