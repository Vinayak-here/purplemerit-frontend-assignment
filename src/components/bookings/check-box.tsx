import { Check } from 'lucide-react'
import { Checkbox } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function CheckBox({ className, ...props }: ComponentProps<typeof Checkbox.Root>) {
  return (
    <Checkbox.Root
      {...props}
      className={cn(
        'tap-area flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border-[1.5px] border-[#d8d5cf] bg-card text-white outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default disabled:bg-subtle disabled:text-tertiary-foreground data-[state=checked]:not-disabled:border-primary data-[state=checked]:not-disabled:bg-primary',
        className,
      )}
    >
      <Checkbox.Indicator>
        <Check aria-hidden className="size-[13px]" strokeWidth={3} />
      </Checkbox.Indicator>
    </Checkbox.Root>
  )
}
