import { CalendarDays, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { CallRequests } from '@/components/bookings/call-requests'
import { CallStats } from '@/components/bookings/call-stats'
import { DemoClock } from '@/components/bookings/demo-clock'
import { AgentBanner, NextCall } from '@/components/bookings/next-call'
import { UpcomingCalls } from '@/components/bookings/upcoming-calls'
import { Button } from '@/components/ui/button'
import { showNotBuilt } from '@/lib/not-built'
import { paths } from '@/lib/paths'

export function CallsPage() {
  return (
    <div className="flex flex-col gap-8 lg:-mt-2 lg:-ml-1.5">
      <title>Bookings | Creators.app</title>
      <header className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl/[31px] font-semibold text-primary">Bookings</h1>
          <p className="text-sm/[18px] text-muted-foreground">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          className="h-[42px] gap-2 rounded-[10px] bg-card px-[18px] text-sm/[18px] text-primary"
        >
          <Link to={paths.availability}>
            <CalendarDays aria-hidden />
            Manage availability &amp; Pricing
          </Link>
        </Button>
      </header>
      <CallStats />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* Below desktop width the next call comes first. */}
        <div className="flex flex-col gap-4 xl:order-last">
          <NextCall />
          <AgentBanner />
          <DemoClock />
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <button
            type="button"
            onClick={() => showNotBuilt('The past calls page')}
            className="tap-area flex cursor-pointer items-center gap-1 self-end rounded-sm text-sm/[18px] font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Past calls
            <ChevronRight aria-hidden className="size-3" />
          </button>
          <CallRequests />
          <UpcomingCalls />
        </div>
      </div>
    </div>
  )
}
