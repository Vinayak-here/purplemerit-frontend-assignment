import { BadgeCheck, ChevronDown, Image, Pin, Send, Zap } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import heroImage from '@/assets/website-hero.jpg'
import type { Profile } from '@/lib/profile'
import { cn } from '@/lib/utils'

type WebsitePreviewProps = {
  profile: Profile
  color: string
  font: string
  /** Shows only the top of the website, without scrolling. Small screens get its phone layout. */
  still?: boolean
}

/** The width the small website is drawn at. On narrower screens all of it shrinks. */
const siteWidth = 791
/** The same for its phone layout, which is only the profile column. */
const phoneSiteWidth = 255

const highlights = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips']

const poll = [
  { label: 'HIIT', share: '62%' },
  { label: 'Yoga Flow', share: '38%' },
]

const plans = [
  { name: 'Community', price: '₹199', perks: 'Community posts & Lives' },
  { name: 'Inner Circle', price: '₹599', perks: 'Everything + 1:1 access' },
]

/** Picture of the creator's website in a browser frame. Its buttons do nothing. */
export function WebsitePreview({ profile, color, font, still }: WebsitePreviewProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(siteWidth)
  const isPhone = still && width < 480
  const drawnWidth = isPhone ? phoneSiteWidth : siteWidth

  useLayoutEffect(() => {
    const element = viewport.current!
    const fit = () => setWidth(element.clientWidth)
    // Measure before the first paint, so the site never flashes at full size.
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-w-0 self-start overflow-hidden rounded-2xl border bg-card shadow-[0_8px_24px_0_#00000014]">
      <div className="flex h-11 items-center gap-2 bg-background px-4">
        {[1, 2, 3].map((dot) => (
          <span key={dot} className="size-2 shrink-0 rounded-full bg-[#d1d1d1]" />
        ))}
        <span className="truncate rounded-full bg-card px-3 py-[5px] text-xs/[15px] text-tertiary-foreground">
          creators.app/{profile.username}
        </span>
      </div>
      <div
        ref={viewport}
        tabIndex={still ? undefined : 0}
        role="group"
        aria-label="Website preview"
        className={cn(
          'outline-none [scrollbar-color:#8a8a94_#d9d9d9] [scrollbar-width:thin] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset',
          still ? 'overflow-hidden' : 'aspect-[800/719] overflow-x-hidden overflow-y-scroll',
          still && (isPhone ? 'aspect-[255/370]' : 'aspect-[800/560]'),
        )}
      >
        <div
          aria-hidden
          className="text-[8.8px]/[11px] select-none [&_svg]:shrink-0"
          style={
            {
              width: drawnWidth,
              zoom: width / drawnWidth,
              fontFamily: font,
              '--site': color,
            } as CSSProperties
          }
        >
          <SiteHeader />
          <div
            className={cn(
              'flex items-start gap-[13px] pb-8',
              isPhone ? 'px-[22px] pt-4' : 'px-11 pt-[27px]',
            )}
          >
            <ProfileColumn profile={profile} short={isPhone} />
            {!isPhone && (
              <>
                <PostsColumn />
                <PlansColumn />
              </>
            )}
          </div>
          <SiteFooter profile={profile} />
        </div>
      </div>
    </div>
  )
}

function SiteButton({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-[27px] items-center justify-center rounded bg-(--site) px-[13px] font-semibold text-white">
      {children}
    </span>
  )
}

function SiteHeader() {
  return (
    <div className="flex h-10 items-center border-b px-[22px] font-semibold">
      <span className="border-b border-foreground pb-0.5">Home</span>
      <span className="ml-[17px] pb-0.5 text-muted-foreground">Exclusive</span>
      <span className="mr-3 ml-auto">Log In</span>
      <SiteButton>Join</SiteButton>
      <span className="ml-2 flex size-5 items-center justify-center rounded-full bg-secondary">
        <Send className="size-[9px]" />
      </span>
    </div>
  )
}

function ProfileColumn({ profile, short }: { profile: Profile; short?: boolean }) {
  return (
    <div className="flex w-[211px] shrink-0 flex-col gap-[14px]">
      <div className="flex flex-col items-center rounded-[13px] bg-background pb-3">
        <img
          src={heroImage}
          alt=""
          className={cn('w-full rounded-[13px] object-cover', short ? 'h-[150px]' : 'h-[220px]')}
        />
        <img
          src={profile.photo}
          alt=""
          className="relative -mt-[29px] size-[59px] rounded-full border-[1.65px] border-(--site)"
        />
        <p className="mt-[3px] flex max-w-full items-center gap-[3px] px-3 text-[12px]/4 font-semibold">
          <span className="truncate">
            {profile.firstName} {profile.lastName}
          </span>
          <BadgeCheck className="size-2.5" />
        </p>
        <p className="mt-2 px-3 text-center text-[7.7px]/[10px] text-muted-foreground">
          Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build
          a life that feels good, one mindful step at a time{' '}
          <span className="font-semibold text-(--site)">see more</span>
        </p>
        <div className="mt-2 grid w-full grid-cols-2 gap-[5px] px-3">
          <SiteButton>Send Enquiry</SiteButton>
          <span className="flex h-[27px] items-center justify-center gap-[3px] rounded-[6.6px] border bg-card font-semibold">
            Connect <ChevronDown className="size-2" />
          </span>
        </div>
      </div>
      <div className="overflow-hidden rounded-[8.8px] bg-background p-[6.6px]">
        <p className="text-[9.9px]/[13px] font-semibold">Highlights</p>
        <div className="mt-2.5 flex gap-1">
          {highlights.map((name) => (
            <span
              key={name}
              className="flex shrink-0 flex-col items-center gap-[3px] text-[5.5px]/[7px] font-medium text-muted-foreground"
            >
              <span className="size-[33px] rounded-[6.6px] bg-(--site)/15" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Photo({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <span className={cn('flex items-center justify-center bg-[#d0cecb]', className)}>
      {children ?? <Image className="size-[11px]" />}
    </span>
  )
}

function Post({ time, pinned, children }: { time: string; pinned?: boolean; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-[6.6px] border-b border-border-subtle pb-2 font-medium">
      <p className="flex items-center gap-[3px] text-[7.1px]/[11px] font-normal text-tertiary-foreground">
        {pinned && (
          <>
            <Pin className="size-[7px]" />
            <span className="mr-1 font-semibold">Pinned</span>
          </>
        )}
        {time}
      </p>
      {children}
    </div>
  )
}

function PostsColumn() {
  return (
    <div className="flex w-[302px] shrink-0 flex-col gap-[7.7px]">
      <div className="flex gap-[5.5px] text-[7.7px]/[10px] font-semibold">
        <span className="rounded-full border border-foreground bg-foreground px-[8.8px] py-[5px] text-white">
          All
        </span>
        {['Members Only', 'Public'].map((filter) => (
          <span
            key={filter}
            className="rounded-full border px-[8.8px] py-[5px] text-muted-foreground"
          >
            {filter}
          </span>
        ))}
      </div>
      <p className="font-semibold">Recent</p>
      <Post time="1h ago" pinned>
        <div className="grid h-[187px] grid-cols-[175px_1fr_1fr] grid-rows-2 gap-0.5 overflow-hidden rounded-[8.8px]">
          <Photo className="row-span-2" />
          <Photo />
          <Photo />
          <Photo />
          <Photo className="bg-[#535251] text-[13.2px] font-semibold text-white">+3</Photo>
        </div>
        <p>Sunday market haul + what’s in my studio bag this week</p>
      </Post>
      <Post time="2h ago">
        <p>
          Three things I wish someone told me before my first year of teaching yoga: your body will
          not look like your students’ bodies, rest is a practice not a reward, and the...
        </p>
        <p className="text-[7.1px]/[9px] font-semibold text-primary">see more</p>
      </Post>
      <Post time="5h ago">
        <div className="grid h-[187px] grid-cols-[175px_1fr] grid-rows-2 gap-0.5 overflow-hidden rounded-[8.8px]">
          <Photo className="row-span-2" />
          <Photo />
          <Photo />
        </div>
        <p>Studio shoot</p>
      </Post>
      <Post time="2d ago">
        {poll.map(({ label, share }) => (
          <div
            key={label}
            className="relative flex h-[22px] items-center justify-between overflow-hidden rounded-[5.5px] bg-border-subtle px-[7px] text-[7.7px]"
          >
            <span className="absolute inset-y-0 left-0 bg-(--site)/14" style={{ width: share }} />
            <span className="relative">{label}</span>
            <span className="relative font-semibold text-muted-foreground">{share}</span>
          </div>
        ))}
        <p>Which workout style should I cover next week?</p>
      </Post>
    </div>
  )
}

function PlansColumn() {
  return (
    <div className="w-[165px] shrink-0">
      <div className="relative h-[154px] overflow-hidden rounded-[13px] bg-linear-135 from-(--site) to-[#1f192f] to-75% p-[11px] text-white">
        <span className="absolute -top-11 left-[88px] size-[121px] rounded-full bg-white/8" />
        <span className="relative flex w-fit items-center gap-[3px] rounded bg-white/16 px-[5.5px] py-[2.7px] text-[6px]/[8px] font-semibold">
          <span className="size-[3px] rounded-full bg-[#e5484d]" /> UPCOMING EVENT
        </span>
        <div className="absolute inset-x-[11px] bottom-[11px]">
          <p className="text-[11px]/[14px] font-semibold">
            Live Q&amp;A: Building a<br />
            Slow Morning Routine
          </p>
          <p className="mt-1 text-[7.1px]/[9px] text-white/75">Sun, Aug 24 · 7:00 PM</p>
          <span className="mt-1.5 inline-block rounded-[5.5px] bg-white px-[8.8px] py-[5px] text-[7.1px]/[9px] font-semibold text-foreground">
            Set Reminder
          </span>
        </div>
      </div>
      <div className="mt-1 flex justify-center gap-[3px]">
        <span className="h-[3px] w-[9px] rounded-full bg-foreground" />
        <span className="size-[3px] rounded-full bg-border" />
        <span className="size-[3px] rounded-full bg-border" />
      </div>
      <div className="mt-[14px] flex items-center justify-between font-semibold">
        <span className="text-[9.9px]/[13px]">Subscriptions</span>
        <span className="text-[7.1px]/[9px]">View all ›</span>
      </div>
      {plans.map(({ name, price, perks }) => (
        <div key={name} className="mt-[7px] rounded-[8.8px] border bg-background p-[11px]">
          <p className="font-semibold">{name}</p>
          <p className="mt-[3px] text-[7.1px] text-tertiary-foreground">
            <span className="text-[12px]/4 font-semibold text-foreground">{price}</span> /mo
          </p>
          <p className="mt-1 mb-[5px] text-[7.1px]/[9px] text-muted-foreground">{perks}</p>
          <SiteButton>Subscribe</SiteButton>
        </div>
      ))}
    </div>
  )
}

function SiteFooter({ profile }: { profile: Profile }) {
  return (
    <div className="border-t px-11 py-[18px] text-[7.7px]/[10px]">
      <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-semibold">
        <span className="flex items-center gap-1 text-muted-foreground">
          <Zap className="size-[9px]" /> Powered by Creator-O
        </span>
        <span>2.4K Subscribers</span>
      </div>
      <p className="pt-3 text-[7.1px] text-tertiary-foreground">
        © 2026 {profile.firstName} {profile.lastName} · creators.app/{profile.username}
      </p>
    </div>
  )
}
