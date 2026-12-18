import { ArrowLeft, CalendarDays, CircleDollarSign, Globe } from 'lucide-react'
import { Tabs } from 'radix-ui'
import { useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import {
  BarterCard,
  BookingRulesCard,
  UnavailableDays,
} from '@/components/bookings/availability-cards'
import { BookingLink } from '@/components/bookings/booking-link'
import { CallPrices } from '@/components/bookings/call-prices'
import { CompactSelect } from '@/components/bookings/compact-select'
import { WeeklyHours } from '@/components/bookings/weekly-hours'
import { Button } from '@/components/ui/button'
import {
  getAvailability,
  saveAvailability,
  timezones,
  type Availability,
} from '@/lib/availability'
import { paths } from '@/lib/paths'

const tabs = [
  { value: 'availability', label: 'Availability', icon: CalendarDays },
  { value: 'pricing', label: 'Pricing', icon: CircleDollarSign },
]

export function AvailabilityPage() {
  const [saved, setSaved] = useState(getAvailability)
  const [draft, setDraft] = useState(saved)
  const [tab, setTab] = useState('availability')
  const changed = JSON.stringify(draft) !== JSON.stringify(saved)

  const update = (changes: Partial<Availability>) => setDraft({ ...draft, ...changes })

  const save = () => {
    const { video, voice } = draft.prices
    if (Number(video) === 0 || Number(voice) === 0) {
      setTab('pricing') // It shows which price is missing.
      return
    }
    saveAvailability(draft)
    setSaved(draft)
    toast.success(
      `${tab === 'pricing' ? 'Pricing' : 'Availability'} saved · Your booked calls stay as they are`,
    )
  }

  return (
    <Tabs.Root value={tab} onValueChange={setTab} className="flex flex-col gap-6 lg:-mt-3 lg:pb-16">
      <title>Availability &amp; pricing | Creators.app</title>
      <Link
        to={paths.calls}
        className="flex items-center gap-1.5 self-start rounded-sm text-[13px]/[17px] font-medium text-muted-foreground outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ArrowLeft aria-hidden className="size-3.5" />
        Bookings
      </Link>

      <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl/[31px] font-semibold text-primary">Availability &amp; pricing</h1>
          <p className="text-sm/[18px] text-muted-foreground">
            Set when people can book you, and what your calls cost.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <span className="relative flex items-center">
            <Globe aria-hidden className="pointer-events-none absolute left-3.5 z-10 size-3.5" />
            <CompactSelect
              aria-label="Time zone"
              options={timezones}
              value={draft.timezone}
              onChange={(event) => update({ timezone: event.target.value })}
              className="h-10 rounded-[10px] border bg-card pr-8 pl-9"
            />
          </span>
          <Button
            disabled={!changed}
            onClick={save}
            className="h-10 rounded-[10px] px-[18px] text-sm/[18px]"
          >
            {tab === 'pricing' ? 'Save pricing' : 'Save availability'}
          </Button>
        </div>
      </header>

      <Tabs.List
        aria-label="Availability and pricing"
        className="flex gap-1 self-start rounded-xl border p-1"
      >
        {tabs.map(({ value, label, icon: Icon }) => (
          <Tabs.Trigger
            key={value}
            value={value}
            className="flex h-9 cursor-pointer items-center gap-2 rounded-[9px] px-[18px] text-sm/[18px] font-medium text-muted-foreground outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=active]:bg-primary data-[state=active]:font-semibold data-[state=active]:text-white"
          >
            <Icon aria-hidden className="size-[15px]" />
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      <Tabs.Content
        value="availability"
        className="grid items-start gap-6 outline-none xl:grid-cols-[minmax(0,1fr)_360px]"
      >
        <WeeklyHours week={draft.week} onChange={(week) => update({ week })} />
        <div className="flex flex-col gap-4">
          <UnavailableDays timeOff={draft.timeOff} onChange={(timeOff) => update({ timeOff })} />
          <BookingRulesCard rules={draft.rules} onChange={(rules) => update({ rules })} />
          <BarterCard />
        </div>
      </Tabs.Content>
      <Tabs.Content value="pricing" className="outline-none">
        <CallPrices prices={draft.prices} onChange={(prices) => update({ prices })} />
      </Tabs.Content>

      <BookingLink />
    </Tabs.Root>
  )
}
