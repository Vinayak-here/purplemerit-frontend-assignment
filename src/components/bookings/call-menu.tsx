import { Ellipsis } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'
import { Button } from '@/components/ui/button'
import { useCalls, type Call } from '@/lib/calls'

const itemStyle =
  'cursor-pointer rounded-lg px-[15px] py-[9px] text-[13px]/[17px] font-medium outline-none'

/** The ⋯ menu of an upcoming call. */
export function CallMenu({ call }: { call: Call }) {
  const { upcoming, cancelCalls } = useCalls()

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button
          variant="ghost"
          aria-label={`More options for the call with ${call.name}`}
          className="size-[34px] p-0"
        >
          <Ellipsis aria-hidden />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          collisionPadding={12}
          className="z-50 flex w-[200px] flex-col gap-0.5 rounded-xl border bg-card p-1.5 shadow-[0_8px_24px_0_#00000029]"
        >
          <DropdownMenu.Item
            onSelect={() => cancelCalls([call])}
            className={`${itemStyle} text-primary data-highlighted:bg-subtle`}
          >
            Cancel this call
          </DropdownMenu.Item>
          <DropdownMenu.Item
            onSelect={() => cancelCalls(upcoming)}
            className={`${itemStyle} bg-[#d93d42] text-white data-highlighted:bg-[#c2343a]`}
          >
            Cancel all upcoming calls
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
