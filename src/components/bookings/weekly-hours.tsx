import { Plus, Shield } from 'lucide-react'
import { useRef, useState } from 'react'
import { CheckBox } from '@/components/bookings/check-box'
import { CopyHours } from '@/components/bookings/copy-hours'
import { HoursEditor } from '@/components/bookings/hours-editor'
import {
  dayNames,
  dayWithBlocks,
  formatBlock,
  suggestBlock,
  toggleDay,
  type DayHours,
  type TimeBlock,
} from '@/lib/availability'

type WeeklyHoursProps = { week: DayHours[]; onChange: (week: DayHours[]) => void }

export function WeeklyHours({ week, onChange }: WeeklyHoursProps) {
  const changeDays = (indexes: number[], day: DayHours) =>
    onChange(week.map((other, index) => (indexes.includes(index) ? day : other)))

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
            index={index}
            week={week}
            onChange={(changed) => changeDays([index], changed)}
            onCopy={(targets) => changeDays(targets, day)}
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

type DayRowProps = {
  index: number
  week: DayHours[]
  onChange: (day: DayHours) => void
  onCopy: (targets: number[]) => void
}

function DayRow({ index, week, onChange, onCopy }: DayRowProps) {
  const day = week[index]
  const name = dayNames[index]
  const id = `day-${name.toLowerCase()}`
  const addRef = useRef<HTMLButtonElement>(null)
  // The hours being changed, or 'new' while adding some.
  const [editing, setEditing] = useState<TimeBlock | 'new'>()
  const suggestion = suggestBlock(day.blocks)
  // Copying over this day can replace the hours that were being changed.
  const isEditing = editing === 'new' || (editing && day.blocks.includes(editing))

  const closeEditor = () => {
    setEditing(undefined)
    requestAnimationFrame(() => addRef.current?.focus())
  }

  const replaceBlock = (old: TimeBlock | undefined, ...added: TimeBlock[]) => {
    onChange(dayWithBlocks([...day.blocks.filter((block) => block !== old), ...added]))
    closeEditor()
  }

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2.5 py-3 text-[13px]/[17px]">
      <CheckBox
        id={id}
        checked={day.on}
        onCheckedChange={() => {
          setEditing(undefined)
          onChange(toggleDay(day))
        }}
        className="size-5"
      />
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
            {day.blocks.map((block) =>
              block === editing ? (
                <HoursEditor
                  key={block.start}
                  initial={block}
                  others={day.blocks.filter((other) => other !== block)}
                  onSave={(changed) => replaceBlock(block, changed)}
                  onRemove={() => replaceBlock(block)}
                  onCancel={closeEditor}
                />
              ) : (
                <button
                  key={block.start}
                  type="button"
                  aria-label={`Change ${name}, ${formatBlock(block)}`}
                  onClick={() => setEditing(block)}
                  className="cursor-pointer rounded-lg border border-[#d8d5cf] px-3 py-[7px] font-medium text-primary outline-none hover:border-primary focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {formatBlock(block)}
                </button>
              ),
            )}
            {editing === 'new' && suggestion && (
              <HoursEditor
                initial={suggestion}
                others={day.blocks}
                onSave={(added) => replaceBlock(undefined, added)}
                onCancel={closeEditor}
              />
            )}
            {!isEditing && suggestion && (
              <button
                ref={addRef}
                type="button"
                aria-label={`Add hours on ${name}`}
                onClick={() => setEditing('new')}
                className="flex size-[30px] cursor-pointer items-center justify-center rounded-lg border outline-none hover:bg-subtle focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Plus aria-hidden className="size-3.5" />
              </button>
            )}
          </>
        ) : (
          <span className="text-tertiary-foreground">Unavailable</span>
        )}
      </div>
      <CopyHours from={index} week={week} onCopy={onCopy} />
    </li>
  )
}
