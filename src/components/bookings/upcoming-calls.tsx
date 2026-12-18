import { Clock, Ellipsis } from 'lucide-react'
import { CallDetails } from '@/components/bookings/call-details'
import {
  CallKindIcon,
  CardButton,
  ListHeading,
  PersonAvatar,
} from '@/components/bookings/call-parts'
import { Button } from '@/components/ui/button'
import { today, useCalls, type Call } from '@/lib/calls'
import { showNotBuilt } from '@/lib/not-built'
import { cn } from '@/lib/utils'

export function UpcomingCalls() {
  const { upcoming } = useCalls()

  return (
    <section aria-labelledby="upcoming-heading" className="flex flex-col gap-3">
      <ListHeading id="upcoming-heading" count={upcoming.length}>
        Upcoming
      </ListHeading>
      <ul className="divide-y rounded-[14px] border">
        {upcoming.map((call) => (
          <UpcomingRow key={call.id} call={call} />
        ))}
      </ul>
    </section>
  )
}

function UpcomingRow({ call }: { call: Call }) {
  const { name, kind, minutes, price, weekday, day, time } = call
  const isToday = day === today

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-4">
      <p
        className={cn(
          'flex size-[54px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px]',
          isToday ? 'bg-primary text-white' : 'bg-subtle text-primary',
        )}
      >
        <span
          className={cn(
            'text-[10px]/[13px] font-semibold uppercase',
            isToday ? 'text-[#c8c7d0]' : 'text-[#8a8a96]',
          )}
        >
          {isToday ? 'Today' : weekday}
        </span>
        <span className="text-lg/[23px] font-semibold">{day}</span>
      </p>
      <div className="flex min-w-0 flex-1 gap-2 max-sm:basis-[60%]">
        <PersonAvatar name={name} />
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="text-sm/[18px] font-semibold text-primary">{name}</h3>
          <p className="flex items-start gap-2 text-[13px]/[17px] text-muted-foreground">
            <CallKindIcon kind={kind} className="mt-0.5 size-[13px] shrink-0" />
            {time} · {kind} · {minutes} min · {price}
          </p>
        </div>
      </div>
      <div className="ml-auto flex items-center gap-4">
        {isToday ? (
          <p className="flex items-center gap-1.5 px-2.5 text-xs/4 font-medium">
            <Clock aria-hidden className="size-3" />
            Starts in 2h 15m
          </p>
        ) : (
          <CallDetails call={call}>
            <CardButton variant="outline">Details</CardButton>
          </CallDetails>
        )}
        <Button
          variant="ghost"
          aria-label={`More options for the call with ${name}`}
          onClick={() => showNotBuilt('The more menu')}
          className="size-[34px] p-0"
        >
          <Ellipsis aria-hidden />
        </Button>
      </div>
    </li>
  )
}
