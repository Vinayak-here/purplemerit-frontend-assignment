import { useOutletContext } from 'react-router'
import { toast } from 'sonner'

export type Call = {
  id: string
  name: string
  kind: 'Video' | 'Voice'
  minutes: number
  price: string
  weekday: string
  /** Day of the month. Every sample call is in October. */
  day: number
  time: string
  handle?: string
  fanSince?: string
  history?: string
  message?: string
  respondIn?: string
  /** Other people asking for the same time. */
  conflict?: string
}

export type CallsState = { requests: Call[]; upcoming: Call[] }

// Sample data from the design, where today is Monday, October 5.
export const today = 5

export const initialCalls: CallsState = {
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
      minutes: 30,
      price: '₹1,500',
      weekday: 'Thu',
      day: 8,
      time: '4:00 – 4:30 PM',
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
      minutes: 15,
      price: '₹800',
      weekday: 'Fri',
      day: 9,
      time: '11:00 – 11:15 AM',
      respondIn: '40h',
    },
  ],
  upcoming: [
    {
      id: 'kabir',
      name: 'Kabir Singh',
      kind: 'Video',
      minutes: 30,
      price: '₹1,500',
      weekday: 'Mon',
      day: today,
      time: '4:00 – 4:30 PM',
    },
    {
      id: 'ananya',
      name: 'Ananya Rao',
      kind: 'Voice',
      minutes: 15,
      price: '₹800',
      weekday: 'Wed',
      day: 7,
      time: '6:00 – 6:15 PM',
    },
    {
      id: 'meera',
      name: 'Meera Iyer',
      kind: 'Video',
      minutes: 30,
      price: '₹1,500',
      weekday: 'Sat',
      day: 10,
      time: '12:00 – 12:30 PM',
    },
  ],
}

export type CallsContext = {
  calls: CallsState
  setCalls: (update: (calls: CallsState) => CallsState) => void
}

/** The calls live in BookingsLayout, so they stay the same when moving between its pages. */
export function useCalls() {
  const { calls, setCalls } = useOutletContext<CallsContext>()

  const acceptRequest = (request: Call) => {
    setCalls(({ requests, upcoming }) => ({
      requests: requests.filter(({ id }) => id !== request.id),
      upcoming: [...upcoming, request].sort((a, b) => a.day - b.day),
    }))
    toast.success(`Call with ${request.name} accepted.`)
  }

  const declineRequest = (request: Call) => {
    setCalls((current) => ({
      ...current,
      requests: current.requests.filter(({ id }) => id !== request.id),
    }))
    const firstName = request.name.split(' ')[0]
    toast.success(`Request declined · ${firstName} is refunded ${request.price}`, {
      duration: 8000,
      action: {
        label: 'Undo',
        onClick: () =>
          setCalls((current) => ({
            ...current,
            requests: [...current.requests, request].sort((a, b) => a.day - b.day),
          })),
      },
    })
  }

  return { ...calls, acceptRequest, declineRequest }
}
