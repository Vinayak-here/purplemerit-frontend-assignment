import { ChevronDown } from 'lucide-react'
import { Select } from 'radix-ui'
import type { ReactNode } from 'react'
import { SelectList, SelectOption } from '@/components/bookings/select-list'
import { cn } from '@/lib/utils'

type CompactSelectProps<Value extends string | number> = {
  options: { value: Value; label: string }[]
  value: Value
  onChange: (value: Value) => void
  icon?: ReactNode
  'aria-label'?: string
  className?: string
}

/** A small dropdown that is as wide as its chosen option. */
export function CompactSelect<Value extends string | number>({
  options,
  value,
  onChange,
  icon,
  className,
  ...props
}: CompactSelectProps<Value>) {
  const choose = (chosen: string) => {
    const option = options.find((option) => String(option.value) === chosen)
    if (option) onChange(option.value)
  }

  return (
    <Select.Root value={String(value)} onValueChange={choose}>
      <Select.Trigger
        {...props}
        className={cn(
          'flex h-[31px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-transparent bg-subtle px-[9px] text-[13px]/[17px] font-medium whitespace-nowrap text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-open:border-primary',
          className,
        )}
      >
        {icon}
        <Select.Value />
        <ChevronDown aria-hidden className="size-3 shrink-0" />
      </Select.Trigger>
      <SelectList align="end" className="min-w-[max(160px,var(--radix-select-trigger-width))]">
        {options.map(({ value, label }) => (
          <SelectOption key={value} value={String(value)} label={label} />
        ))}
      </SelectList>
    </Select.Root>
  )
}
