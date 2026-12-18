import { Popover } from 'radix-ui'
import { useState } from 'react'
import { CardButton } from '@/components/bookings/call-parts'
import { CheckBox } from '@/components/bookings/check-box'
import { dayNames, formatBlock, hasSameHours, type DayHours } from '@/lib/availability'

type CopyHoursProps = {
  /** Which day to copy, as an index in dayNames. */
  from: number
  week: DayHours[]
  onCopy: (targets: number[]) => void
}

/** The Copy button of a day, with its list of days to copy to. */
export function CopyHours({ from, week, onCopy }: CopyHoursProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        disabled={!week[from].on}
        aria-label={`Copy ${dayNames[from]} hours`}
        className="tap-area ml-auto cursor-pointer rounded-sm text-xs/4 font-medium text-tertiary-foreground outline-none hover:text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
      >
        Copy
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={8}
          collisionPadding={12}
          aria-label={`Copy ${dayNames[from]}’s hours`}
          className="z-50 flex max-h-(--radix-popover-content-available-height) w-[280px] flex-col gap-2.5 overflow-y-auto rounded-xl border bg-card p-4 shadow-[0_8px_24px_0_#00000029] outline-none data-open:animate-in data-open:fade-in-0"
        >
          <CopyForm
            from={from}
            week={week}
            onCopy={(targets) => {
              onCopy(targets)
              setOpen(false)
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

const weekdays = [0, 1, 2, 3, 4]

// Its own component, so the choices start fresh each time the list opens.
function CopyForm({ from, week, onCopy }: CopyHoursProps) {
  const others = week.map((_, index) => index).filter((index) => index !== from)
  const same = others.filter((index) => hasSameHours(week[index], week[from]))
  const different = others.filter((index) => !same.includes(index))

  // Start with the weekdays, or the next open day when those already match.
  const [targets, setTargets] = useState(() => {
    const suggested = different.filter((index) => weekdays.includes(index))
    return suggested.length > 0 ? suggested : different.filter((index) => week[index].on).slice(0, 1)
  })

  const toggle = (index: number) =>
    setTargets(
      targets.includes(index) ? targets.filter((other) => other !== index) : [...targets, index],
    )

  const sameNames = new Intl.ListFormat('en-GB').format(
    same.map((index) => dayNames[index].slice(0, 3)),
  )

  return (
    <>
      <h3 className="text-sm/[18px] font-semibold text-primary">
        Copy {dayNames[from]}’s hours to
      </h3>
      <p className="text-xs/4 text-muted-foreground">
        {week[from].blocks.map(formatBlock).join(', ')}
      </p>
      {same.length > 0 && (
        <p className="rounded-lg bg-subtle px-2.5 py-2 text-xs/4">
          {sameNames} already {same.length === 1 ? 'has' : 'have'} these hours — nothing to copy
          there.
        </p>
      )}
      {others.map((index) => {
        const isSame = same.includes(index)
        return (
          <label
            key={index}
            className="flex cursor-pointer items-center gap-2.5 py-1 text-[13px]/[17px] font-medium has-disabled:cursor-default has-disabled:text-tertiary-foreground"
          >
            <CheckBox
              checked={isSame || targets.includes(index)}
              disabled={isSame}
              onCheckedChange={() => toggle(index)}
            />
            {dayNames[index]}
            {(isSame || !week[index].on) && (
              <span className="ml-auto text-[11px]/[14px] text-tertiary-foreground">
                {isSame ? 'Same hours' : 'Turns it on'}
              </span>
            )}
          </label>
        )
      })}
      <p className="text-[11px]/[14px] text-tertiary-foreground">
        Replaces the hours on the days you pick.
      </p>
      <div className="flex justify-end gap-2">
        <Popover.Close asChild>
          <CardButton variant="outline">Cancel</CardButton>
        </Popover.Close>
        <CardButton disabled={targets.length === 0} onClick={() => onCopy(targets)}>
          {targets.length === 0 && 'Copy'}
          {targets.length === 1 && `Copy to ${dayNames[targets[0]]}`}
          {targets.length > 1 && `Copy to ${targets.length} days`}
        </CardButton>
      </div>
    </>
  )
}
