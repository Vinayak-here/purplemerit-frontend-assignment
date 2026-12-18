import { formatTime } from '@/lib/availability'
import { startOfDemo, useCalls } from '@/lib/calls'

const jumps = [
  { label: '10 min before', time: 15 * 60 + 50 },
  { label: 'Call started', time: 16 * 60 + 2 },
  { label: 'Reset', time: startOfDemo },
]

/** Not part of the design: jumps to the moments that change the call cards. */
export function DemoClock() {
  const { now, jumpTo } = useCalls()

  return (
    <section
      aria-label="Demo clock"
      className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-dashed px-4 py-3 text-xs/4 text-muted-foreground"
    >
      <p>
        Demo clock: <span className="font-semibold text-primary">{formatTime(now)}</span>
      </p>
      <div className="flex gap-3">
        {jumps.map(({ label, time }) => (
          <button
            key={label}
            type="button"
            onClick={() => jumpTo(time)}
            className="tap-area cursor-pointer rounded-sm font-semibold text-foreground underline underline-offset-2 outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}
