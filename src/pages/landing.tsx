import { Link, useOutlet } from 'react-router'
import { BrandMark } from '@/components/brand-mark'
import { AvailabilityPicture } from '@/components/landing/availability-picture'
import { CallsPreview } from '@/components/landing/calls-preview'
import { FeatureSection } from '@/components/landing/feature-section'
import { PaidCallsPicture } from '@/components/landing/paid-calls-picture'
import { WebsiteSection } from '@/components/landing/website-section'
import { Button } from '@/components/ui/button'
import { paths } from '@/lib/paths'

const steps = [
  { title: 'Create your account', text: 'Sign up with your email or mobile number, then add your photo and profile.' },
  { title: 'Set your hours and price', text: 'Choose when you are free and what a call with you costs.' },
  { title: 'Take calls', text: 'Accept the requests you like and join each call from the app.' },
]

const navLinks = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'calls', label: 'Paid calls' },
  { id: 'availability', label: 'Availability' },
  { id: 'website', label: 'Your website' },
]

/** Public home page. The auth routes are its children and open as a pop-up on top of it. */
export function LandingPage() {
  const popup = useOutlet()

  return (
    <>
      {popup ?? <title>Creators.app | Paid video calls with your fans</title>}

      <header className="flex items-center justify-between gap-2 bg-background px-4 py-4 sm:px-6">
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
          <Button asChild variant="ghost" className="h-9 px-2 text-sm sm:px-3">
            <Link to={paths.signIn}>Sign In</Link>
          </Button>
          <Button asChild className="h-9 px-3 text-sm sm:px-4">
            <Link to={paths.signIn}>
              <span className="sm:hidden">Join</span>
              <span className="hidden sm:inline">Join as a Creator</span>
            </Link>
          </Button>
        </div>
      </header>

      <main className="bg-secondary">
        <section className="flex flex-col items-center gap-5 px-6 py-16 text-center md:py-24">
          <p className="text-xs tracking-[1.2px] text-tertiary-foreground uppercase">
            For creators and their fans
          </p>
          <h1 className="max-w-[760px] text-4xl font-bold text-balance md:text-5xl">
            Get closer to your fans, on your schedule.
          </h1>
          <p className="max-w-[560px] text-lg text-muted-foreground">
            Offer 1:1 video calls without the DMs, spreadsheets or payment chasing. Set your
            availability once and we handle the rest.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild className="h-12 px-6">
              <Link to={paths.signIn}>Get Started</Link>
            </Button>
            <Button asChild variant="outline" className="h-12 bg-card px-6">
              <a href="#how-it-works">Learn More</a>
            </Button>
          </div>
          <CallsPreview />
        </section>

        <section id="how-it-works" className="mx-auto max-w-[1000px] px-6 py-16">
          <h2 className="text-center text-3xl font-semibold">How it works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="flex flex-col gap-2">
                <span className="flex size-8 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-500">
                  {index + 1}
                </span>
                <h3 className="type-subheading">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <FeatureSection
          id="calls"
          label="Paid calls"
          title="Get paid for every call"
          text="Fans pick a time and pay upfront. You see who they are and what they want to talk about before you say yes."
          points={[
            'Video or voice, at the price you set',
            'Nothing is booked until you accept',
            'Fans get a full refund if you decline',
          ]}
        >
          <PaidCallsPicture />
        </FeatureSection>

        <FeatureSection
          id="availability"
          label="Availability"
          title="Set your hours once"
          text="Choose the days and times you take calls, and fans can only book what you open up."
          points={[
            'Copy one day’s hours to the rest of the week',
            'Block days off when you travel',
            'Set a break between calls and how much notice you need',
          ]}
          pictureFirst
        >
          <AvailabilityPicture />
        </FeatureSection>

        <WebsiteSection id="website" label="Your website" />
      </main>
    </>
  )
}
