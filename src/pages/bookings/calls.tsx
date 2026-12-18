import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router'
import { CallStats } from '@/components/bookings/call-stats'
import { Button } from '@/components/ui/button'
import { paths } from '@/lib/paths'

export function CallsPage() {
  return (
    <div className="flex flex-col gap-8 lg:-mt-2">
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
    </div>
  )
}
