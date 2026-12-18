import { CalendarDays, Clock, Phone, Video, Wallet, X, type LucideIcon } from 'lucide-react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import type { ReactNode } from 'react'
import { PersonAvatar } from '@/components/bookings/call-parts'
import { DeclineDialog } from '@/components/bookings/decline-dialog'
import { Button } from '@/components/ui/button'
import type { Call } from '@/lib/calls'

type CallDetailsProps = {
  call: Call
  /** Only for calls that still need an answer. Shows Decline and Accept. */
  onAccept?: () => void
  /** The button that opens the panel. */
  children: ReactNode
}

/** Side panel with everything about one call. */
export function CallDetails({ call, onAccept, children }: CallDetailsProps) {
  const firstName = call.name.split(' ')[0]
  const isRequest = onAccept !== undefined

  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>{children}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-primary/22 data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[500px] flex-col gap-5 overflow-y-auto bg-card p-5 shadow-[0_0_32px_0_#00000029] outline-none data-closed:animate-out data-closed:slide-out-to-right data-open:animate-in data-open:slide-in-from-right sm:rounded-l-[20px] sm:p-7"
        >
          <header className="flex gap-3.5 border-b pb-5">
            <PersonAvatar name={call.name} className="size-[52px] text-xl" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <DialogPrimitive.Title className="text-[19px]/[25px] font-semibold text-primary">
                {call.name}
              </DialogPrimitive.Title>
              {call.handle && (
                <p className="text-[13px]/[17px] text-muted-foreground">
                  {call.handle} · Fan since {call.fanSince}
                </p>
              )}
              <div className="flex flex-wrap gap-1.5 text-[11px]/[14px] font-medium">
                {call.history && (
                  <span className="rounded-full bg-subtle px-2.5 py-1">{call.history}</span>
                )}
                {isRequest ? (
                  <span className="flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[#b06810]">
                    <Clock aria-hidden className="size-[11px]" />
                    Respond in {call.respondIn}
                  </span>
                ) : (
                  <span className="rounded-full bg-success-muted px-2.5 py-1">Accepted</span>
                )}
              </div>
            </div>
            <DialogPrimitive.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close" className="-mt-1.5 -mr-2">
                <X aria-hidden className="text-muted-foreground" />
              </Button>
            </DialogPrimitive.Close>
          </header>

          <dl className="flex flex-col gap-3.5">
            <DetailRow
              icon={call.kind === 'Video' ? Video : Phone}
              label="Call"
              value={`${call.kind} call · ${call.minutes} min`}
            />
            <DetailRow
              icon={CalendarDays}
              label="When"
              value={`${call.weekday}, Oct ${call.day} · ${call.time} IST`}
              note={isRequest ? call.conflict : undefined}
            />
            <DetailRow
              icon={Wallet}
              label="Payment"
              value={`${call.price} paid`}
              note={
                isRequest
                  ? `Held safely until you accept. Refunded to ${firstName} automatically if you decline.`
                  : undefined
              }
            />
          </dl>

          {call.message && (
            <section className="flex flex-col gap-1.5 rounded-xl bg-subtle px-4 py-3.5">
              <h3 className="text-xs/4 font-semibold text-muted-foreground">
                Message from {firstName}
              </h3>
              <p className="text-sm/[21px]">“{call.message}”</p>
            </section>
          )}

          {isRequest && (
            <footer className="mt-auto flex justify-end gap-2.5 border-t pt-4">
              <DeclineDialog call={call}>
                <Button
                  variant="outline"
                  className="h-[42px] rounded-[10px] border-[#d94848] bg-card px-[18px] text-sm/[18px] text-[#d94848] hover:bg-destructive/5 hover:text-[#d94848]"
                >
                  Decline
                </Button>
              </DeclineDialog>
              <Button
                onClick={onAccept}
                className="h-[42px] rounded-[10px] px-[18px] text-sm/[18px]"
              >
                Accept
              </Button>
            </footer>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

type DetailRowProps = { icon: LucideIcon; label: string; value: string; note?: string }

function DetailRow({ icon: Icon, label, value, note }: DetailRowProps) {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-subtle">
        <Icon aria-hidden className="size-[15px]" />
      </span>
      <div className="flex flex-col gap-0.5">
        <dt className="text-xs/4 text-muted-foreground">{label}</dt>
        <dd className="text-sm/[18px] font-semibold text-primary">{value}</dd>
        {note && <dd className="text-xs/[17px] text-[#8a8a96]">{note}</dd>}
      </div>
    </div>
  )
}
