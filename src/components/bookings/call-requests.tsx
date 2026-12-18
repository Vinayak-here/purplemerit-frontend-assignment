import { CalendarDays, ChevronRight, Clock } from 'lucide-react'
import { CallDetails } from '@/components/bookings/call-details'
import {
  CallKindIcon,
  CardButton,
  ListHeading,
  PersonAvatar,
} from '@/components/bookings/call-parts'
import { DeclineDialog } from '@/components/bookings/decline-dialog'
import { useCalls, type Call } from '@/lib/calls'

export function CallRequests() {
  const { requests, acceptRequest } = useCalls()

  return (
    <section aria-labelledby="requests-heading" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <ListHeading id="requests-heading" count={requests.length}>
          Needs your response
        </ListHeading>
        <p className="text-xs/4 text-[#8a8a96]">
          Unanswered requests expire after 48h, or 2h before the call
        </p>
      </div>
      {requests.length === 0 ? (
        <p className="rounded-[14px] border border-dashed px-5 py-8 text-center text-sm text-muted-foreground">
          You're all caught up. New call requests will show up here.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {requests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              onAccept={() => acceptRequest(request)}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

function RequestCard({ request, onAccept }: { request: Call; onAccept: () => void }) {
  const { name, handle, history, kind, minutes, price, weekday, day, time } = request

  return (
    <li className="flex flex-col gap-3.5 rounded-[14px] border p-4 text-[13px]/[17px] sm:p-5 has-data-[state=open]:border-primary has-data-[state=open]:ring-1 has-data-[state=open]:ring-primary">
      <div className="flex items-start gap-2">
        <PersonAvatar name={name} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-1">
            <h3 className="text-[15px]/[22px] font-semibold text-primary">{name}</h3>
            <span className="flex items-center gap-1.5 text-[11px]/[14px] font-medium">
              <CallKindIcon kind={kind} className="size-3" />
              {kind} · {minutes} min
            </span>
          </div>
          <p className="text-muted-foreground">
            {handle} · {history}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <p className="text-[15px]/5 font-semibold text-primary">{price}</p>
          <p className="flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[11px]/[14px] font-medium text-[#b06810]">
            <Clock aria-hidden className="size-[11px] max-[359px]:hidden" />
            Respond in {request.respondIn}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 font-medium">
        <p className="flex items-center gap-1.5">
          <CalendarDays aria-hidden className="size-3.5" />
          {weekday}, Oct {day} · {time}
        </p>
        {request.conflict && (
          <p className="flex items-start gap-1.5 rounded-md bg-subtle px-2 py-1 text-[11px]/[14px]">
            <Clock aria-hidden className="mt-px size-[11px] shrink-0" />
            {request.conflict}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <CallDetails call={request} onAccept={onAccept}>
          <button
            type="button"
            className="tap-area mr-auto flex cursor-pointer items-center gap-1 rounded-sm font-medium whitespace-nowrap outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            View details
            <ChevronRight aria-hidden className="size-3" />
          </button>
        </CallDetails>
        <DeclineDialog call={request}>
          <CardButton variant="outline">Decline</CardButton>
        </DeclineDialog>
        <CardButton onClick={onAccept}>Accept</CardButton>
      </div>
    </li>
  )
}
