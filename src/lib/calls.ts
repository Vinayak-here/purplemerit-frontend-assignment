import { toast } from 'sonner'
import { create } from 'zustand'
import { formatBlock } from '@/lib/availability'

export type Call = {
  id: string
  name: string
  kind: 'Video' | 'Voice'
  /** In minutes after midnight. */
  start: number
  minutes: number
  price: string
  weekday: string
  /** Day of the month. Every sample call is in October. */
  day: number
  /** Start and end as text, such as "4:00 – 4:30 PM". */
  time: string
  handle?: string
  fanSince?: string
  history?: string
  message?: string
  respondIn?: string
  /** Other people asking for the same time. */
  conflict?: string
}

// Sample data from the design, where today is Monday, October 5.
export const today = 5
export const startOfDemo = 13 * 60 + 45

const slot = (start: number, minutes: number) => ({
  start,
  minutes,
  time: formatBlock({ start, end: start + minutes }),
})

const initialCalls: { requests: Call[]; upcoming: Call[] } = {
  requests: [
    {
      id: 'priya',
      name: 'Priya Sharma',
      handle: '@priya.wellness',
      fanSince: 'Aug 2026',
      history: 'First-time booking',
      message:
        'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.',
      kind: 'Video',
      price: '₹1,500',
      weekday: 'Thu',
      day: 8,
      ...slot(16 * 60, 30),
      respondIn: '22h',
      conflict: '1 other request for this time · the first one you accept gets the slot',
    },
    {
      id: 'rohan',
      name: 'Rohan Mehta',
      handle: '@rohan.lifts',
      fanSince: 'May 2026',
      history: 'Booked 2 calls before',
      message: 'Quick fitness Q&A, following up on your last reel.',
      kind: 'Voice',
      price: '₹800',
      weekday: 'Fri',
      day: 9,
      ...slot(11 * 60, 15),
      respondIn: '40h',
    },
  ],
  upcoming: [
    {
      id: 'kabir',
      name: 'Kabir Singh',
      kind: 'Video',
      price: '₹1,500',
      weekday: 'Mon',
      day: today,
      ...slot(16 * 60, 30),
    },
    {
      id: 'ananya',
      name: 'Ananya Rao',
      kind: 'Voice',
      price: '₹800',
      weekday: 'Wed',
      day: 7,
      ...slot(18 * 60, 15),
    },
    {
      id: 'meera',
      name: 'Meera Iyer',
      kind: 'Video',
      price: '₹1,500',
      weekday: 'Sat',
      day: 10,
      ...slot(12 * 60, 30),
    },
  ],
}

/** Each stage changes what the call cards and reminder show. */
export type CallPhase = 'later' | 'open' | 'live' | 'over'

const joinMinutes = 10

export function callPhase({ day, start, minutes }: Call, now: number): CallPhase {
  if (day > today || now < start - joinMinutes) return 'later'
  if (now < start) return 'open'
  return now < start + minutes ? 'live' : 'over'
}

/** When the lobby opens. */
export const joinOpensAt = (call: Call) => call.start - joinMinutes

/** "2h 15m" or "8 min" */
export function formatWait(minutes: number) {
  if (minutes < 60) return `${minutes} min`
  const rest = minutes % 60
  return `${Math.floor(minutes / 60)}h${rest ? ` ${rest}m` : ''}`
}

const byDate = (a: Call, b: Call) => a.day - b.day || a.start - b.start

type CallsStore = {
  requests: Call[]
  upcoming: Call[]
  /** The demo's time today, in minutes after midnight. */
  now: number
  /** How many times the demo clock was moved by hand. */
  jumps: number
  jumpTo: (time: number) => void
  /** Moves the demo clock on by a minute. */
  tick: () => void
  acceptRequest: (request: Call) => void
  declineRequest: (request: Call) => void
  cancelCalls: (cancelled: Call[]) => void
}

/** The calls and the demo clock. They stay the same between pages and start over on a refresh. */
export const useCallsStore = create<CallsStore>()((set) => ({
  ...initialCalls,
  now: startOfDemo,
  jumps: 0,

  jumpTo: (time) => set(({ jumps }) => ({ now: time, jumps: jumps + 1 })),
  tick: () => set(({ now }) => ({ now: now + 1 })),

  acceptRequest: (request) => {
    set(({ requests, upcoming }) => ({
      requests: requests.filter(({ id }) => id !== request.id),
      upcoming: [...upcoming, request].sort(byDate),
    }))
    toast.success(`Call with ${request.name} accepted.`)
  },

  declineRequest: (request) => {
    set(({ requests }) => ({ requests: requests.filter(({ id }) => id !== request.id) }))
    const firstName = request.name.split(' ')[0]
    toast.success(`Request declined · ${firstName} is refunded ${request.price}`, {
      duration: 8000,
      action: {
        label: 'Undo',
        onClick: () =>
          set(({ requests }) => ({ requests: [...requests, request].sort(byDate) })),
      },
    })
  },

  cancelCalls: (cancelled) => {
    set(({ upcoming }) => ({ upcoming: upcoming.filter((call) => !cancelled.includes(call)) }))
    const [first] = cancelled
    const message =
      cancelled.length === 1
        ? `Call cancelled · ${first.name.split(' ')[0]} is refunded ${first.price}`
        : `${cancelled.length} calls cancelled · Everyone is refunded`
    toast.success(message, {
      duration: 8000,
      action: {
        label: 'Undo',
        onClick: () =>
          set(({ upcoming }) => ({ upcoming: [...upcoming, ...cancelled].sort(byDate) })),
      },
    })
  },
}))

/** The store as the pages show it, without calls that have ended. */
export function useCalls() {
  const store = useCallsStore()

  return {
    ...store,
    upcoming: store.upcoming.filter((call) => callPhase(call, store.now) !== 'over'),
  }
}
