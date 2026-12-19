import { Link, useOutlet } from 'react-router'
import { AvailabilityPicture } from '@/components/landing/availability-picture'
import { CallsPreview } from '@/components/landing/calls-preview'
import { FeatureSection } from '@/components/landing/feature-section'
import { LandingHeader } from '@/components/landing/landing-header'
import { PaidCallsPicture } from '@/components/landing/paid-calls-picture'
import { WebsiteSection } from '@/components/landing/website-section'
import { Button } from '@/components/ui/button'
import { paths } from '@/lib/paths'

const steps = [
  { title: 'Create your account', text: 'Sign up with your email or mobile number, then add your photo and profile.' },
  { title: 'Set your hours and price', text: 'Choose when you are free and what a call with you costs.' },
  { title: 'Take calls', text: 'Accept the requests you like and join each call from the app.' },
]

/** Public home page. The auth routes are its children and open as a pop-up on top of it. */
export function LandingPage() {
  const popup = useOutlet()

  return (
    <>
      {popup ?? <title>Creators.app | Paid video calls with your fans</title>}

      <LandingHeader />

      <main className="bg-secondary">
        <section className="flex flex-col items-center gap-4 px-5 pt-10 pb-8 text-center sm:gap-5 sm:px-6 sm:py-12 md:py-24">
          <p className="text-[11px]/4 tracking-[1.2px] text-tertiary-foreground uppercase sm:text-xs">
            For creators and their fans
          </p>
          <h1 className="max-w-[760px] text-[32px]/[38px] font-bold text-balance sm:text-4xl md:text-5xl">
            Get closer to your fans, on your schedule.
          </h1>
          <p className="max-w-[560px] text-base text-pretty text-muted-foreground sm:text-lg">
            Offer 1:1 video calls without the DMs, spreadsheets or payment chasing. Set your
            availability once and we handle the rest.
          </p>
          <div className="flex justify-center gap-2.5 sm:gap-3">
            <Button asChild className="h-11 px-5 text-sm sm:h-12 sm:px-6 sm:text-base">
              <Link to={paths.signIn}>Get Started</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 bg-card px-5 text-sm sm:h-12 sm:px-6 sm:text-base">
              <a href="#how-it-works">Learn More</a>
            </Button>
          </div>
          <CallsPreview />
        </section>

        <section id="how-it-works" className="mx-auto max-w-[1000px] scroll-mt-12 px-5 py-8 sm:px-6 sm:py-12 md:py-16">
          <h2 className="text-center text-2xl font-semibold sm:text-3xl">How it works</h2>
          <ol className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 md:mt-10 md:grid-cols-3 md:gap-8">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="flex gap-3.5 md:flex-col md:gap-2">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[13px] font-semibold text-violet-500 sm:size-8 sm:text-sm">
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1 md:gap-2">
                  <h3 className="text-base/7 font-medium sm:text-lg/7">{title}</h3>
                  <p className="text-sm/5 text-muted-foreground sm:text-base/6">{text}</p>
                </div>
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
