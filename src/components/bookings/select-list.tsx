import { Check } from 'lucide-react'
import { Select } from 'radix-ui'
import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SelectListProps = ComponentProps<typeof Select.Content> & { note?: string }

/** The open list of a dropdown, with an optional note under the options. */
export function SelectList({ note, className, children, ...props }: SelectListProps) {
  return (
    <Select.Portal>
      <Select.Content
        position="popper"
        sideOffset={6}
        collisionPadding={12}
        {...props}
        className={cn(
          'z-50 flex max-h-[min(246px,var(--radix-select-content-available-height))] flex-col rounded-[10px] border bg-card p-1.5 shadow-[0_8px_24px_0_#00000029]',
          className,
        )}
      >
        <Select.Viewport>{children}</Select.Viewport>
        {note && (
          <p className="mt-1 border-t pt-1 text-[11px]/[14px] text-tertiary-foreground">{note}</p>
        )}
      </Select.Content>
    </Select.Portal>
  )
}

type SelectOptionProps = {
  value: string
  label: string
  disabled?: boolean
  /** Shown after the label, such as "In use". */
  hint?: ReactNode
}

export function SelectOption({ value, label, disabled, hint }: SelectOptionProps) {
  return (
    <Select.Item
      value={value}
      disabled={disabled}
      className="flex h-[33px] cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 text-[13px]/[17px] whitespace-nowrap text-primary outline-none data-disabled:cursor-default data-disabled:text-[#a09fa8] data-highlighted:bg-subtle data-[state=checked]:font-semibold"
    >
      <Select.ItemText>{label}</Select.ItemText>
      {hint && <span className="text-[11px]/[14px]">{hint}</span>}
      <Select.ItemIndicator>
        <Check aria-hidden className="size-3" />
      </Select.ItemIndicator>
    </Select.Item>
  )
}
