import { X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import type { ReactNode } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type PopUpProps = {
  /** The button that opens it. Leave it out when `open` decides. */
  trigger?: ReactNode
  /** Mounted each time the pop-up opens, so any form inside starts fresh. */
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

/** The white card over a dimmed page. It scrolls when the screen is too short for it. */
export function PopUp({ trigger, children, open, onOpenChange, className }: PopUpProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 overflow-y-auto bg-primary/45 data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0">
          <div className="flex min-h-full items-center justify-center p-4">
            <Dialog.Content
              aria-describedby={undefined}
              // Clear older messages, which would cover the buttons on a phone.
              onOpenAutoFocus={() => toast.dismiss()}
              className={cn(
                'w-full max-w-[560px] rounded-[18px] bg-card p-5 shadow-[0_8px_24px_0_#00000033] outline-none sm:p-7',
                className,
              )}
            >
              {children}
            </Dialog.Content>
          </div>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function PopUpHeader({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex flex-col gap-[3px]">
        <Dialog.Title className="text-[19px]/[25px] font-semibold text-primary">
          {title}
        </Dialog.Title>
        <p className="text-[13px]/[17px] text-muted-foreground">{children}</p>
      </div>
      <Dialog.Close asChild>
        <Button variant="ghost" size="icon" aria-label="Close" className="-mr-2">
          <X aria-hidden className="text-muted-foreground" />
        </Button>
      </Dialog.Close>
    </div>
  )
}
