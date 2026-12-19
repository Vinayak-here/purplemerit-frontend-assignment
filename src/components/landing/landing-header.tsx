import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { BrandMark } from '@/components/brand-mark'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { paths } from '@/lib/paths'

const navLinks = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'calls', label: 'Paid calls' },
  { id: 'availability', label: 'Availability' },
  { id: 'website', label: 'Your website' },
]

/** Top bar of the landing page. On phones and tablets it stays in view and its links are in a menu. */
export function LandingHeader() {
  return (
    <header className="top-0 z-40 flex items-center justify-between gap-2 bg-background px-5 py-2.5 max-lg:sticky sm:px-6 sm:py-3 lg:py-4">
      <Link to={paths.landing} className="type-label flex items-center gap-2">
        <BrandMark className="size-7" />
        Creators.app
      </Link>
      <nav aria-label="Main" className="hidden gap-8 lg:flex">
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-1 sm:gap-2">
        <Button asChild variant="ghost" className="h-9 px-3 text-sm max-sm:hidden">
          <Link to={paths.signIn}>Sign In</Link>
        </Button>
        <Button asChild className="h-9 px-3.5 text-[13px] sm:px-4 sm:text-sm">
          <Link to={paths.signIn}>
            <span className="sm:hidden">Join</span>
            <span className="max-sm:hidden">Join as a Creator</span>
          </Link>
        </Button>
        <PhoneMenu />
      </div>
    </header>
  )
}

function PhoneMenu() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { pathname } = useLocation()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" aria-label="Open menu" className="-mr-2 size-10 p-0 lg:hidden">
          <Menu aria-hidden className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          // The login pop-up has just opened, so leave the focus in it.
          if (pathname !== paths.landing) event.preventDefault()
        }}
        className="gap-4 p-5 text-[15px] data-[side=right]:w-[264px]"
      >
        <SheetTitle className="text-base font-semibold">Menu</SheetTitle>
        <nav aria-label="Main" className="flex flex-col">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={close}
              className="border-b border-border-subtle py-3 font-medium"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="mt-2 grid grid-cols-2 gap-2 *:h-10 *:text-sm">
          <Button asChild>
            <Link to={paths.signIn} onClick={close}>
              Join
            </Link>
          </Button>
          <Button asChild variant="outline" className="bg-card">
            <Link to={paths.signIn} onClick={close}>
              Sign In
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
