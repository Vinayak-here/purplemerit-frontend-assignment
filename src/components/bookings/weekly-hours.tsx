import { Check, Plus, Shield } from 'lucide-react'
import { Checkbox } from 'radix-ui'
import { dayNames, formatBlock, toggleDay, type DayHours } from '@/lib/availability'
import { showNotBuilt } from '@/lib/not-built'

type WeeklyHoursProps = { week: DayHours[]; onChange: (week: DayHours[]) => void }

export function WeeklyHours({ week, onChange }: WeeklyHoursProps) {
  return (
    <section
      aria-labelledby="weekly-hours-heading"
      className="flex min-w-0 flex-col gap-[18px] rounded-[14px] border p-4 sm:p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 id="weekly-hours-heading" className="text-base/[21px] font-semibold text-primary">
          Weekly hours
        </h2>
        <p className="text-[13px]/[18px] text-muted-foreground">
          Set when you’re free. Fans and brands book from these hours — you approve every request.
          Brand calls follow your AI agent’s hours while it’s on.
        </p>
      </div>

      <ul className="divide-y">
        {week.map((day, index) => (
          <DayRow
            key={dayNames[index]}
            name={dayNames[index]}
            day={day}
            onToggle={() =>
              onChange(week.map((other, i) => (i === index ? toggleDay(other) : other)))
            }
          />
        ))}
      </ul>

      <p className="flex gap-2.5 rounded-[10px] bg-subtle px-3.5 py-3 text-xs/[18px]">
        <Shield aria-hidden className="mt-0.5 size-3.5 shrink-0" />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every
        request needs your approval, and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  )
}

type DayRowProps = { name: string; day: DayHours; onToggle: () => void }

function DayRow({ name, day, onToggle }: DayRowProps) {
  const id = `day-${name.toLowerCase()}`

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3 text-[13px]/[17px]">
      <Checkbox.Root
        id={id}
        checked={day.on}
        onCheckedChange={onToggle}
        className="flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border-[1.5px] border-[#d8d5cf] bg-card text-white outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
      >
        <Checkbox.Indicator>
          <Check aria-hidden className="size-[13px]" strokeWidth={3} />
        </Checkbox.Indicator>
      </Checkbox.Root>
      <label
        htmlFor={id}
        className={`w-[100px] cursor-pointer text-sm/[18px] ${day.on ? 'font-semibold text-primary' : 'font-medium text-tertiary-foreground'}`}
      >
        {name}
      </label>
      {/* On phones the hours move to their own line, under the name. */}
      <div className="order-last flex w-full flex-wrap items-center gap-2 pl-9 sm:order-none sm:w-auto sm:flex-1 sm:pl-0">
        {day.on ? (
          <>
            {day.blocks.map((block) => (
              <span
                key={block.start}
                className="rounded-lg border border-[#d8d5cf] px-3 py-[7px] font-medium text-primary"
              >
                {formatBlock(block)}
              </span>
            ))}
            <button
              type="button"
              aria-label={`Add hours on ${name}`}
              onClick={() => showNotBuilt('Adding hours')}
              className="flex size-[30px] cursor-pointer items-center justify-center rounded-lg border outline-none hover:bg-subtle focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Plus aria-hidden className="size-3.5" />
            </button>
          </>
        ) : (
          <span className="text-tertiary-foreground">Unavailable</span>
        )}
      </div>
      <button
        type="button"
        aria-label={`Copy ${name} hours`}
        onClick={() => showNotBuilt('Copying hours')}
        className="ml-auto cursor-pointer rounded-sm text-xs/4 font-medium text-tertiary-foreground outline-none hover:text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Copy
      </button>
    </li>
  )
}
