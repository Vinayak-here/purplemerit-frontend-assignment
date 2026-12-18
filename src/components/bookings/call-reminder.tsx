import { Video, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { CardButton, PersonAvatar } from '@/components/bookings/call-parts'
import { formatTime } from '@/lib/availability'
import { callPhase, formatWait, type Call } from '@/lib/calls'
import { showNotBuilt } from '@/lib/not-built'

/** Card in the corner of every dashboard page when a call is about to start, and again when it has. */
export function CallReminder({ call, now }: { call?: Call; now: number }) {
  const [dismissed, setDismissed] = useState<string[]>([])
  const [snoozedUntil, setSnoozedUntil] = useState(0)

  const phase = call && callPhase(call, now)
  const key = `${call?.id}-${phase}`
  const isLive = phase === 'live'
  const visible =
    (isLive || (phase === 'open' && now >= snoozedUntil)) && !dismissed.includes(key)

  const dismiss = () => setDismissed([...dismissed, key])

  return (
    <div aria-live="polite" className="fixed top-[72px] right-4 z-40 max-sm:left-4 lg:top-6 lg:right-6">
      {call && visible && (
        <section
          aria-label="Call reminder"
          className="flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-[0_8px_32px_0_#0000002e] sm:w-[360px]"
        >
          <div className="flex items-start gap-3">
            <PersonAvatar name={call.name} className="size-10" />
            <div className="flex flex-1 flex-col gap-[3px]">
              <p
                className={`flex items-center gap-1.5 text-[11px]/[14px] font-semibold uppercase ${isLive ? 'text-[#be2828]' : 'text-muted-foreground'}`}
              >
                {isLive && <span aria-hidden className="size-2 rounded-full bg-[#d94848]" />}
                {isLive ? 'Live now' : `Starts in ${formatWait(call.start - now)}`}
              </p>
              <h2 className="text-[15px]/5 font-semibold text-primary">
                {isLive
                  ? `${call.name.split(' ')[0]} is waiting — your call has started`
                  : `Your call with ${call.name.split(' ')[0]} is coming up`}
              </h2>
              <p className="text-xs/4 text-muted-foreground">
                {call.name} · {call.kind} · {call.minutes} min
              </p>
            </div>
            <button
              type="button"
              aria-label="Close reminder"
              onClick={dismiss}
              className="-mt-1 -mr-1 cursor-pointer rounded-sm p-1 text-tertiary-foreground outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <X aria-hidden className="size-3.5" />
            </button>
          </div>
          <div className="flex gap-2 *:flex-1">
            {isLive ? (
              <CardButton variant="outline" onClick={dismiss}>
                Dismiss
              </CardButton>
            ) : (
              <CardButton
                variant="outline"
                onClick={() => {
                  setSnoozedUntil(now + 5)
                  toast.success(`We’ll remind you again at ${formatTime(now + 5)}.`)
                }}
              >
                Remind me in 5 min
              </CardButton>
            )}
            <CardButton
              variant={isLive ? 'destructive' : 'default'}
              onClick={() => showNotBuilt('The call lobby')}
            >
              <Video aria-hidden className="size-3.5" />
              {isLive ? 'Join now' : 'Open lobby'}
            </CardButton>
          </div>
        </section>
      )}
    </div>
  )
}
