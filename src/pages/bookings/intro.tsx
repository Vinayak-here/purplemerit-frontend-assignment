import { ArrowUpRight, CalendarDays, Handshake } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { paths } from '@/lib/paths'

export function BookingsIntroPage() {
  return (
    <div className="flex flex-col gap-5">
      <title>Set up bookings | Creators.app</title>
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px]/9 font-semibold text-primary">Bookings</h1>
        <p className="text-sm/[18px] text-muted-foreground">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>

      <section className="relative isolate flex flex-col gap-10 overflow-hidden rounded-3xl bg-primary px-6 py-10 text-white sm:px-14 sm:py-[52px] xl:flex-row xl:items-center xl:justify-between">
        <div className="flex max-w-[582px] flex-col items-start gap-[18px]">
          <p className="text-xs/4 font-semibold tracking-[0.08em] text-[#aaa8b4] uppercase">
            Bookings · 1:1 calls
          </p>
          <h2 className="text-[30px]/[38px] font-semibold sm:text-[38px]/[46px]">
            Get paid for your time, <br className="hidden sm:block" />
            and let brands come to you
          </h2>
          <p className="max-w-[520px] text-base/[25px] text-[#c8c7d0]">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
            the hours and prices — and approve every request.
          </p>
          <Button
            asChild
            size="xl"
            className="gap-2 rounded-xl bg-card px-[22px] text-[15px]/5 text-primary hover:bg-card/90"
          >
            <Link to={paths.availability}>
              Set up bookings
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </Button>
          <p className="text-[13px]/[17px] text-[#9695a0]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <RequestPicture />
      </section>

      <section className="overflow-hidden rounded-[20px] border">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b px-7 py-[18px] text-xs/4 text-muted-foreground">
          <h2 className="font-semibold tracking-[0.08em] uppercase">
            Get started · 2 steps, 1 optional
          </h2>
          <div className="flex items-center gap-2.5 font-medium">
            <span aria-hidden className="flex gap-1">
              <span className="h-1 w-7 rounded-full bg-border" />
              <span className="h-1 w-7 rounded-full bg-border" />
            </span>
            0 of 2 done
          </div>
        </div>
        <ol className="grid divide-y md:grid-cols-2 md:divide-x md:divide-y-0">
          <li className="flex flex-col items-start gap-2.5 px-7 pt-6 pb-7">
            <StepNumber>1</StepNumber>
            <h3 className="text-[17px]/[22px] font-semibold text-primary">
              Set your hours &amp; prices
            </h3>
            <p className="text-sm/[21px] text-muted-foreground">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <Button
              asChild
              className="mt-3.5 h-[33px] gap-2 rounded-[10px] px-3.5 text-[13px]/[17px]"
            >
              <Link to={paths.availability}>
                <CalendarDays aria-hidden className="size-3.5" />
                Set hours &amp; prices
              </Link>
            </Button>
          </li>
          <li className="flex flex-col items-start gap-2.5 px-7 pt-6 pb-7">
            <StepNumber>2</StepNumber>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[17px]/[22px] font-semibold text-primary">
                Let AI take brand calls
              </h3>
              <span className="rounded-full bg-subtle px-2.5 py-1 text-[11px]/[14px] font-medium">
                Optional
              </span>
            </div>
            <p className="text-sm/[21px] text-muted-foreground">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a
              summary.
            </p>
          </li>
        </ol>
      </section>
    </div>
  )
}

function StepNumber({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="flex size-[30px] items-center justify-center rounded-lg bg-subtle text-[13px] font-semibold"
    >
      {children}
    </span>
  )
}

/** Decorative sample of a call request, over rings that fade into the dark card. */
function RequestPicture() {
  return (
    <div
      aria-hidden
      className="relative -z-10 mx-auto h-[190px] w-[290px] shrink-0 select-none max-[359px]:origin-left max-[359px]:scale-85 xl:mx-0 xl:h-[300px] xl:w-[360px]"
    >
      {['size-[180px] border-white/12', 'size-[300px] border-white/9', 'size-[420px] border-white/7'].map(
        (ring) => (
          <span
            key={ring}
            className={`absolute top-1/2 left-[64%] -translate-1/2 rounded-full border-[1.5px] ${ring}`}
          />
        ),
      )}
      <div className="absolute top-[12%] left-0 w-[259px] rotate-3 rounded-[14px] bg-card p-4 text-primary shadow-[0_8px_24px_0_#00000040] xl:top-[25%] xl:left-[10%]">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-full bg-subtle text-[9px] font-semibold text-foreground">
            P
          </span>
          <span className="flex flex-1 flex-col gap-px whitespace-nowrap">
            <span className="text-[13px]/[17px] font-semibold">Priya Sharma</span>
            <span className="text-[11px]/[14px] text-muted-foreground">
              Video · 30 min · Thu 4:00 PM
            </span>
          </span>
          <span className="text-[13px] font-semibold">₹1,500</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-center text-[13px]/[17px] font-semibold">
          <span className="rounded-[10px] border py-[7px]">Decline</span>
          <span className="rounded-[10px] border border-primary bg-primary py-[7px] text-white">
            Accept
          </span>
        </div>
      </div>
      <span className="absolute right-0 bottom-1 flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1.5 text-[11px]/[14px] font-semibold whitespace-nowrap text-primary shadow-[0_8px_24px_0_#00000033] xl:right-auto xl:bottom-16 xl:left-[150px]">
        <Handshake className="size-3" />
        Nike wants a collab call
      </span>
    </div>
  )
}
