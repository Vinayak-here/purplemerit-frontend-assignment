import { ArrowUpRight, Globe } from 'lucide-react'
import { toast } from 'sonner'
import { CardButton } from '@/components/bookings/call-parts'
import { useAuthStore } from '@/lib/account'
import { showNotBuilt } from '@/lib/not-built'

/** The creator's public booking link. It floats in the corner on desktop. */
export function BookingLink() {
  const username = useAuthStore((state) => state.account.username)
  const link = `creators.app/${username}`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`https://${link}`)
      toast.success('Booking link copied.')
    } catch {
      toast.error('Your browser blocked copying. Select the link and copy it yourself.')
    }
  }

  return (
    <aside
      aria-label="Your booking page"
      className="flex items-center gap-2.5 rounded-full border bg-card p-2 pl-4 shadow-[0_8px_24px_0_#00000024] lg:fixed lg:right-8 lg:bottom-6 lg:z-30 [&_button]:rounded-full"
    >
      <Globe aria-hidden className="hidden size-4 shrink-0 sm:block" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[11px]/[14px] font-medium text-muted-foreground">
          Your booking page
        </span>
        <span className="truncate text-[13px]/[17px] font-semibold text-primary">{link}</span>
      </div>
      <CardButton variant="outline" onClick={copyLink}>
        Copy
      </CardButton>
      <CardButton onClick={() => showNotBuilt('The public booking page')}>
        <ArrowUpRight aria-hidden className="size-3.5" />
        Open
      </CardButton>
    </aside>
  )
}
