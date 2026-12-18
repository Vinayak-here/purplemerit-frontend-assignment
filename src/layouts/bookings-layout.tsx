import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router'
import { CallReminder } from '@/components/bookings/call-reminder'
import { Sidebar } from '@/components/bookings/sidebar'
import { BrandMark } from '@/components/brand-mark'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { callPhase, initialCalls, startOfDemo, type CallsContext } from '@/lib/calls'
import { paths } from '@/lib/paths'

/** Dashboard frame: a fixed side menu on desktop, a top bar with a slide-in menu on smaller screens. */
export function BookingsLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [calls, setCalls] = useState(initialCalls)
  const [clock, setClock] = useState({ now: startOfDemo, jumps: 0 })
  const { now, jumps } = clock

  useEffect(() => {
    const timer = setTimeout(() => setClock({ now: now + 1, jumps }), 60_000)
    return () => clearTimeout(timer)
  }, [now, jumps])

  const jumpTo = (time: number) => setClock({ now: time, jumps: jumps + 1 })
  const startingCall = calls.upcoming.find((call) =>
    ['open', 'live'].includes(callPhase(call, now)),
  )

  return (
    <div className="min-h-svh bg-card lg:pl-[266px]">
      <aside className="fixed inset-y-0 left-0 hidden w-[266px] border-r lg:block">
        <Sidebar />
      </aside>

      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-card px-4 lg:hidden">
        <Link to={paths.landing} className="type-label flex items-center gap-2">
          <BrandMark className="size-6" />
          Creators.app
        </Link>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-lg" aria-label="Open menu">
              <Menu aria-hidden className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            aria-describedby={undefined}
            className="gap-0 text-base data-[side=left]:w-[280px]"
          >
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 pt-6 pb-12 sm:px-10 lg:pt-10">
        <Outlet context={{ calls, setCalls, now, jumpTo } satisfies CallsContext} />
      </main>

      {/* A new key after each jump brings back reminders that were closed. */}
      <CallReminder key={jumps} call={startingCall} now={now} />
    </div>
  )
}
