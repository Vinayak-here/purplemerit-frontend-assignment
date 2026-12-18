import { ChevronDown } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type CompactSelectProps = ComponentProps<'select'> & {
  options: { value: string | number; label: string }[]
}

/** A small native select that is as wide as its chosen option. */
export function CompactSelect({ options, className, ...props }: CompactSelectProps) {
  return (
    <span className="relative inline-flex items-center text-[13px]/[17px] font-medium text-primary">
      <select
        {...props}
        className={cn(
          'field-sizing-content h-[31px] cursor-pointer appearance-none rounded-lg bg-subtle pr-7 pl-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
          className,
        )}
      >
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-2.5 size-3" />
    </span>
  )
}
