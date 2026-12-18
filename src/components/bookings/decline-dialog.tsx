import { Check, Wallet, X } from 'lucide-react'
import { Checkbox, Dialog as DialogPrimitive } from 'radix-ui'
import { useRef, useState, type ReactNode, type RefObject } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useCalls, type Call } from '@/lib/calls'

const reasons = [
  'I’m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
]

const maxMessage = 300

type DeclineDialogProps = {
  call: Call
  /** The button that opens the pop-up. */
  children: ReactNode
}

/** Pop-up that asks for a reason before declining a call request. */
export function DeclineDialog({ call, children }: DeclineDialogProps) {
  const messageRef = useRef<HTMLTextAreaElement>(null)

  return (
    // Clear older messages, which would cover the buttons on a phone.
    <DialogPrimitive.Root onOpenChange={(open) => open && toast.dismiss()}>
      <DialogPrimitive.Trigger asChild>{children}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 overflow-y-auto bg-primary/45 data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPrimitive.Content
              aria-describedby={undefined}
              onOpenAutoFocus={(event) => {
                event.preventDefault()
                messageRef.current?.focus()
              }}
              className="w-full max-w-[560px] rounded-[18px] bg-card p-5 shadow-[0_8px_24px_0_#00000033] outline-none sm:p-7"
            >
              <DeclineForm call={call} messageRef={messageRef} />
            </DialogPrimitive.Content>
          </div>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

type DeclineFormProps = { call: Call; messageRef: RefObject<HTMLTextAreaElement | null> }

// Its own component, so the answers start fresh each time the pop-up opens.
function DeclineForm({ call, messageRef }: DeclineFormProps) {
  const { declineRequest } = useCalls()
  const [reason, setReason] = useState(reasons[0])
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const firstName = call.name.split(' ')[0]

  return (
    <form
      className="flex flex-col gap-[18px] text-[13px]/[17px]"
      onSubmit={(event) => {
        event.preventDefault()
        // There is no backend, so the reason, message and link are not sent anywhere.
        declineRequest(call)
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-[3px]">
          <DialogPrimitive.Title className="text-[19px]/[25px] font-semibold text-primary">
            Decline {firstName}’s request?
          </DialogPrimitive.Title>
          <p className="text-muted-foreground">
            {call.weekday}, Oct {call.day} · {call.time} · {call.kind} · {call.minutes} min ·{' '}
            {call.price}
          </p>
        </div>
        <DialogPrimitive.Close asChild>
          <Button variant="ghost" size="icon" aria-label="Close" className="-mr-2">
            <X aria-hidden className="text-muted-foreground" />
          </Button>
        </DialogPrimitive.Close>
      </div>

      <fieldset>
        <legend className="mb-2 font-semibold">Reason</legend>
        <div className="flex flex-wrap gap-2">
          {reasons.map((option) => (
            <label
              key={option}
              className="relative flex h-[33px] cursor-pointer items-center rounded-full border px-3 font-medium has-checked:border-primary has-checked:bg-primary has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name="reason"
                className="sr-only"
                checked={option === reason}
                onChange={() => setReason(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="decline-message" className="font-semibold">
          Message for {firstName} <span className="font-normal text-[#8a8a96]">(optional)</span>
        </label>
        <p id="decline-message-help" className="text-xs/[17px] text-muted-foreground">
          {firstName} will see this. A short note on why helps.
        </p>
        <div className="flex flex-col gap-2 rounded-[10px] border px-4 pt-3 pb-2.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
          <textarea
            ref={messageRef}
            id="decline-message"
            aria-describedby="decline-message-help"
            rows={2}
            maxLength={maxMessage}
            placeholder={`e.g. “So sorry ${firstName}, I’m travelling that day — would love to chat another time!”`}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="field-sizing-content max-h-40 min-h-[42px] resize-none bg-transparent text-base/[21px] outline-none placeholder:text-tertiary-foreground sm:text-sm/[21px]"
          />
          <p className="text-right text-[11px]/[14px] text-[#8a8a96]">
            {message.length} / {maxMessage}
          </p>
        </div>
      </div>

      <div className="flex gap-2.5">
        <Checkbox.Root
          id="decline-send-link"
          aria-describedby="decline-send-link-help"
          checked={sendLink}
          onCheckedChange={(checked) => setSendLink(checked === true)}
          className="flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border bg-card text-white outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=checked]:border-primary data-[state=checked]:bg-primary"
        >
          <Checkbox.Indicator>
            <Check aria-hidden className="size-3" strokeWidth={3} />
          </Checkbox.Indicator>
        </Checkbox.Root>
        <div className="flex flex-col gap-0.5">
          <label
            htmlFor="decline-send-link"
            className="cursor-pointer text-sm/[18px] font-medium text-primary"
          >
            Send my booking link so {firstName} can pick another time
          </label>
          <p id="decline-send-link-help" className="text-xs/4 text-muted-foreground">
            They’ll see your open times for the next 30 days.
          </p>
        </div>
      </div>

      <p className="flex items-start gap-2 rounded-[10px] bg-subtle px-3 py-2.5 text-xs/[17px]">
        <Wallet aria-hidden className="mt-px size-3.5 shrink-0" />
        {firstName} gets the {call.price} back automatically. The slot opens up for others.
      </p>

      <div className="flex justify-end gap-2.5">
        <DialogPrimitive.Close asChild>
          <Button
            type="button"
            variant="outline"
            className="h-[42px] rounded-[10px] bg-card px-[18px] text-sm/[18px] text-primary"
          >
            Cancel
          </Button>
        </DialogPrimitive.Close>
        <Button
          type="submit"
          className="h-[42px] rounded-[10px] bg-[#d94848] px-[18px] text-sm/[18px] hover:bg-[#d94848]/90"
        >
          Decline request
        </Button>
      </div>
    </form>
  )
}
