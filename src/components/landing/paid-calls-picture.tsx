import { CalendarDays, Video } from 'lucide-react'
import { PersonAvatar } from '@/components/bookings/call-parts'

/** Decorative picture of a call request and the next call, with made-up sample data. */
export function PaidCallsPicture() {
  return (
    <div
      aria-hidden
      className="flex flex-col items-center justify-center rounded-3xl bg-violet-100 p-3 text-[13px]/[17px] select-none sm:p-10 lg:min-h-[460px]"
    >
      <div className="flex w-full max-w-[400px] flex-col gap-3 rounded-2xl border bg-card p-4 shadow-md sm:gap-3.5 sm:p-5">
        <div className="flex items-start gap-3">
          <PersonAvatar name="Priya Sharma" className="size-10" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-[15px]/5 font-semibold text-primary">Priya Sharma</p>
            <p className="flex items-center gap-1.5 whitespace-nowrap text-muted-foreground">
              <Video className="size-3.5 shrink-0" />
              Video · 30 min
            </p>
          </div>
          <p className="text-lg/5 font-semibold text-primary">₹1,500</p>
        </div>
        <p className="rounded-[10px] bg-subtle px-3.5 py-3 text-muted-foreground">
          “I’d love tips on building a morning habit.”
        </p>
        <p className="flex items-center gap-1.5 font-medium">
          <CalendarDays className="size-3.5" />
          Thu, Oct 8 · 4:00 – 4:30 PM
        </p>
        <div className="grid grid-cols-2 gap-2 text-center font-semibold text-primary">
          <span className="rounded-[10px] border py-2 sm:py-2.5">Decline</span>
          <span className="rounded-[10px] bg-primary py-2 text-white sm:py-2.5">Accept</span>
        </div>
      </div>

      <div className="relative mt-2.5 flex w-full max-w-[400px] items-center gap-3 rounded-2xl bg-primary p-3 text-[#c8c7d0] shadow-md sm:-mt-3 sm:max-w-[340px] sm:p-4 sm:translate-x-10">
        <PersonAvatar name="Kabir Singh" className="size-9" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="text-sm/[18px] font-semibold text-white">Kabir Singh</p>
          <p className="text-xs/4">Starts in 10 min</p>
        </div>
        <span className="rounded-[10px] bg-white px-3 py-1.5 text-xs font-semibold text-primary sm:px-3.5 sm:py-2 sm:text-[13px]/[17px]">
          Join call
        </span>
      </div>
    </div>
  )
}
