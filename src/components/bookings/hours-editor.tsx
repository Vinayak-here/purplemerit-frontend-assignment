import { Check, ChevronDown, Trash2, X } from 'lucide-react'
import { Select } from 'radix-ui'
import { useState } from 'react'
import { SelectList, SelectOption } from '@/components/bookings/select-list'
import {
  blockFrom,
  canStartAt,
  formatTime,
  isInUse,
  latestEnd,
  timeSteps,
  type TimeBlock,
} from '@/lib/availability'

type HoursEditorProps = {
  initial: TimeBlock
  /** The day's other hours, which can't be picked again. */
  others: TimeBlock[]
  onSave: (block: TimeBlock) => void
  /** Only for hours that already exist. */
  onRemove?: () => void
  onCancel: () => void
}

const iconButton =
  'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50'

/** Start and end pickers, shown in a day's row while adding or changing hours. */
export function HoursEditor({ initial, others, onSave, onRemove, onCancel }: HoursEditorProps) {
  const [block, setBlock] = useState(initial)
  const lastEnd = latestEnd(block.start, others)

  const changeStart = (start: number) => {
    const endStillFits = block.end > start && block.end <= latestEnd(start, others)
    setBlock(endStillFits ? { start, end: block.end } : blockFrom(start, others))
  }

  return (
    <div
      className="flex max-w-full flex-wrap items-center gap-1.5 rounded-[10px] bg-subtle px-1.5 py-1"
      onKeyDown={(event) => {
        // Escape inside an open time list only closes that list.
        if (event.key === 'Escape' && event.currentTarget.contains(event.target as Node)) onCancel()
      }}
    >
      <TimeSelect
        label="Start time"
        autoFocus
        value={block.start}
        onChange={changeStart}
        options={timeSteps.slice(0, -1).map((time) => ({
          time,
          disabled: !canStartAt(time, others),
          inUse: isInUse(time, others),
        }))}
      />
      <span className="text-muted-foreground">–</span>
      <TimeSelect
        label="End time"
        value={block.end}
        onChange={(end) => setBlock({ ...block, end })}
        options={timeSteps
          .filter((time) => time > block.start)
          .map((time) => ({ time, disabled: time > lastEnd, inUse: isInUse(time, others) }))}
      />
      <button
        type="button"
        aria-label="Save these hours"
        onClick={() => onSave(block)}
        className={`${iconButton} bg-primary text-white`}
      >
        <Check aria-hidden className="size-3.5" />
      </button>
      {onRemove && (
        <button
          type="button"
          aria-label="Remove these hours"
          onClick={onRemove}
          className={`${iconButton} border text-destructive`}
        >
          <Trash2 aria-hidden className="size-3.5" />
        </button>
      )}
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className={`${iconButton} border text-muted-foreground`}
      >
        <X aria-hidden className="size-3.5" />
      </button>
    </div>
  )
}

type TimeSelectProps = {
  label: string
  autoFocus?: boolean
  value: number
  onChange: (time: number) => void
  options: { time: number; disabled: boolean; inUse: boolean }[]
}

function TimeSelect({ label, autoFocus, value, onChange, options }: TimeSelectProps) {
  return (
    <Select.Root value={String(value)} onValueChange={(time) => onChange(Number(time))}>
      <Select.Trigger
        aria-label={label}
        autoFocus={autoFocus}
        className="flex h-[33px] min-w-0 cursor-pointer items-center gap-1.5 rounded-lg border bg-card px-2.5 text-[13px]/[17px] font-medium whitespace-nowrap text-primary outline-none focus-visible:border-primary data-open:border-primary data-open:ring-[0.5px] data-open:ring-primary"
      >
        <Select.Value />
        <ChevronDown aria-hidden className="size-[11px] shrink-0" />
      </Select.Trigger>
      <SelectList className="w-[190px]" note="Times already in your hours are greyed out.">
        {options.map(({ time, disabled, inUse }) => (
          <SelectOption
            key={time}
            value={String(time)}
            label={formatTime(time)}
            disabled={disabled}
            hint={inUse && 'In use'}
          />
        ))}
      </SelectList>
    </Select.Root>
  )
}
