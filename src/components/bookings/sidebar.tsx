import {
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  ChevronRight,
  ChevronsUpDown,
  Handshake,
  House,
  Images,
  MessageCircleMore,
  Wallet,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { toast } from 'sonner'
import { BrandMark } from '@/components/brand-mark'
import { getAccount } from '@/lib/account'
import { paths } from '@/lib/paths'
import { cn } from '@/lib/utils'

type MenuItem = { label: string; icon: LucideIcon; to?: string; count?: number }

const menu: { title: string; items: MenuItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Home', icon: House },
      { label: 'Bookings', icon: CalendarDays, to: paths.calls },
      { label: 'Messages', icon: MessageCircleMore },
      { label: 'Analytics', icon: ChartNoAxesColumn },
    ],
  },
  {
    title: 'Main',
    items: [
      { label: 'Brands & Work', icon: Handshake, count: 3 },
      { label: 'DM Automation', icon: Zap },
      { label: 'Scheduling Posts', icon: Images },
    ],
  },
  {
    title: 'More',
    items: [
      { label: 'Wallet & Earnings', icon: Wallet },
      { label: 'Learn & Earn', icon: BookOpen },
    ],
  },
]

const itemStyle =
  'flex h-[42px] w-full cursor-pointer items-center gap-2.5 rounded-lg border border-transparent px-2.5 text-left outline-none hover:bg-card/60 focus-visible:ring-3 focus-visible:ring-ring/50'

// Only Bookings is part of this project, so the other menu items say so.
const showNotBuilt = (label: string) => toast.info(`${label} isn't part of this demo.`)

/** Dashboard menu. `onNavigate` lets the phone version close itself. */
export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const account = getAccount()

  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto bg-subtle px-5 py-6 text-foreground">
      <Link to={paths.landing} className="flex items-center gap-2 self-start rounded-md type-label">
        <BrandMark className="size-6" />
        Creators.app
      </Link>

      <div className="flex flex-col gap-2">
        <p className="type-caption pt-1 pb-1.5 text-tertiary-foreground uppercase">Your website</p>
        <button
          type="button"
          onClick={() => showNotBuilt('The website page')}
          className="flex h-14 cursor-pointer items-center gap-2.5 rounded-xl border bg-card px-[11px] text-left text-[13px] font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <AccountAvatar name={account.websiteName} photo={account.photo} />
          <span className="min-w-0 flex-1 truncate">creators.app/{account.username}</span>
          <ChevronRight aria-hidden className="size-4 shrink-0" />
        </button>
      </div>

      <nav aria-label="Dashboard" className="flex flex-col gap-5">
        {menu.map(({ title, items }) => (
          <div key={title} className="flex flex-col gap-0.5">
            <p className="type-caption px-2.5 pt-1 pb-1.5 text-tertiary-foreground uppercase">
              {title}
            </p>
            {items.map(({ label, icon: Icon, to, count }) => {
              const content = (
                <>
                  <Icon aria-hidden className="size-4 shrink-0" />
                  <span className="flex-1">{label}</span>
                  {count && (
                    <span className="type-caption flex size-[18px] items-center justify-center rounded-full bg-destructive-ring text-white">
                      {count}
                    </span>
                  )}
                </>
              )
              return to ? (
                <NavLink
                  key={label}
                  to={to}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(itemStyle, isActive && 'h-11 border-border bg-card hover:bg-card')
                  }
                >
                  {content}
                </NavLink>
              ) : (
                <button
                  key={label}
                  type="button"
                  onClick={() => showNotBuilt(label)}
                  className={itemStyle}
                >
                  {content}
                </button>
              )
            })}
          </div>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => showNotBuilt('The account menu')}
        className="mt-auto flex min-h-[63px] cursor-pointer items-center gap-3 rounded-xl border bg-card px-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <AccountAvatar name={account.name} photo={account.photo} />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-sm/5 font-semibold">{account.name}</span>
          <span className="truncate text-[11px]/4 text-tertiary-foreground">{account.contact}</span>
        </span>
        <ChevronsUpDown aria-hidden className="size-4 shrink-0" />
      </button>
    </div>
  )
}

function AccountAvatar({ name, photo }: { name: string; photo?: string }) {
  if (photo) return <img src={photo} alt="" className="size-8 shrink-0 rounded-full" />
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
  return (
    <span
      aria-hidden
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] text-xs font-semibold text-white"
    >
      {initials}
    </span>
  )
}
