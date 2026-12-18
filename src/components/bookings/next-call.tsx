import { ChevronRight, Sparkles } from 'lucide-react'
import { CardButton } from '@/components/bookings/call-parts'
import { formatTime } from '@/lib/availability'
import { callPhase, formatWait, joinOpensAt, today, useCalls } from '@/lib/calls'
import { showNotBuilt } from '@/lib/not-built'

/** Dark card with the first upcoming call. */
export function NextCall() {
  const {
    upcoming: [call],
    now,
  } = useCalls()
  if (!call) return null

  const phase = callPhase(call, now)
  const isLive = phase === 'live'
  const isToday = call.day === today
  const daysAway = call.day - today
  const firstName = call.name.split(' ')[0]

  const startText = () => {
    if (isLive) return now === call.start ? 'Started just now' : `Started ${now - call.start} min ago`
    if (isToday) return `in ${formatWait(call.start - now)}`
    return daysAway === 1 ? 'tomorrow' : `in ${daysAway} days`
  }

  const hints = {
    later: 'You can join 10 minutes before the call.',
    open: `Check your camera and mic in the lobby before ${firstName} joins.`,
    live: `${firstName} is waiting for you.`,
    over: '',
  }

  return (
    <section
      aria-labelledby="next-call-heading"
      className="flex flex-col gap-3.5 rounded-[14px] bg-primary p-5 text-xs/4 text-[#c8c7d0]"
    >
      <div className="flex items-center justify-between font-medium">
        <h2
          id="next-call-heading"
          className="rounded-full bg-white/10 px-2.5 py-1 text-[11px]/[14px] font-medium"
        >
          {isLive ? 'Live now' : 'Next call'}
        </h2>
        {startText()}
      </div>
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-10 items-center justify-center rounded-full bg-white/10 text-[15px] font-semibold text-white"
        >
          {call.name[0]}
        </span>
        <div className="flex flex-col gap-[3px]">
          <p className="text-[15px]/5 font-semibold text-white">{call.name}</p>
          <p>
            {isToday ? 'Today' : `${call.weekday}, Oct ${call.day}`} · {formatTime(call.start)} ·{' '}
            {call.kind} · {call.minutes} min
          </p>
        </div>
      </div>
      {phase === 'later' ? (
        <p className="rounded-[10px] bg-white/10 py-2 text-center text-[13px]/[17px] font-semibold">
          Opens at {formatTime(joinOpensAt(call))}
        </p>
      ) : (
        <CardButton
          variant={isLive ? 'destructive' : 'outline'}
          onClick={() => showNotBuilt('The call lobby')}
          className="h-[33px]"
        >
          {isLive ? 'Join now' : 'Join call'}
        </CardButton>
      )}
      <p className="text-[11px]/[14px] text-[#8a8a96]">{hints[phase]}</p>
    </section>
  )
}

export function AgentBanner() {
  return (
    <section className="flex items-center gap-3 rounded-xl border px-4 py-3 text-[13px]/[17px] text-primary">
      <Sparkles aria-hidden className="size-4 shrink-0" />
      <p className="flex-1 font-medium">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
      <button
        type="button"
        onClick={() => showNotBuilt('The brands page')}
        className="tap-area flex shrink-0 cursor-pointer items-center gap-1 rounded-sm font-semibold outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        View all
        <ChevronRight aria-hidden className="size-3" />
      </button>
    </section>
  )
}
