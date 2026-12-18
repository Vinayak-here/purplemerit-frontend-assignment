import '@fontsource-variable/dm-sans'
import '@fontsource-variable/figtree'
import '@fontsource-variable/urbanist'
import { CreditCard, Image, Link as LinkIcon } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { WebsitePreview } from '@/components/website/website-preview'
import { useAuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

const colors = [
  { name: 'Purple', value: '#592eff' },
  { name: 'Charcoal', value: '#000100' },
  { name: 'Orange', value: '#ff4d00' },
  { name: 'Red', value: '#e9281f' },
]

const fonts = ['Geist', 'Figtree', 'DM Sans', 'Urbanist'].map((name) => ({
  name,
  family: `"${name} Variable", system-ui, sans-serif`,
}))

const perks = [
  { icon: Image, text: 'Post exclusive content for your subscribers' },
  { icon: CreditCard, text: 'Sell memberships & one-off unlocks' },
  { icon: LinkIcon, text: 'Replace every other bio link with this one' },
]

export function WebsitePage() {
  const { profile } = useAuthState()
  const [color, setColor] = useState(colors[0])
  const [font, setFont] = useState(fonts[0])

  if (!profile) return <Navigate to={paths.profile} replace />

  return (
    <main className="min-h-svh bg-card font-inter">
      <title>Your website | Creators.app</title>
      <div className="mx-auto flex max-w-[1440px] flex-col px-4 py-10 sm:px-12">
        <h1 className="text-center text-[30px]/9 font-bold">Here's your website</h1>
        <p className="mt-1 text-center text-[15px]/[18px] text-muted-foreground">
          Preview and customize the look — you can always change this later.
        </p>

        <div className="mt-[42px] grid gap-6 xl:grid-cols-[minmax(0,800px)_minmax(0,512px)]">
          <WebsitePreview profile={profile} color={color.value} font={font.family} />

          <div className="flex min-w-0 flex-col gap-[13px]">
            <section className="flex flex-1 flex-col gap-6 rounded-2xl border p-6 text-[13px]/4 text-muted-foreground shadow-[0_4px_16px_0_#0000000f] sm:p-7">
              <h2 className="text-xl/6 font-bold text-foreground">Make it yours</h2>
              <p>Pick a look for your site. You can change this anytime.</p>

              <p id="color-label" className="font-medium">
                Color
              </p>
              <div role="radiogroup" aria-labelledby="color-label" className="flex gap-4">
                {colors.map((option) => (
                  <label
                    key={option.name}
                    className="relative flex w-12 cursor-pointer flex-col items-center gap-1.5 text-[11px]/[13px] text-tertiary-foreground"
                  >
                    <input
                      type="radio"
                      name="color"
                      className="peer sr-only"
                      checked={option === color}
                      onChange={() => setColor(option)}
                    />
                    <span className="flex size-12 items-center justify-center rounded-full border-2 border-transparent peer-checked:border-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50">
                      <span
                        className="size-9 rounded-full"
                        style={{ backgroundColor: option.value }}
                      />
                    </span>
                    {option.name}
                  </label>
                ))}
              </div>

              <p id="font-label" className="font-medium">
                Font
              </p>
              <div role="radiogroup" aria-labelledby="font-label" className="flex flex-col gap-2.5">
                {fonts.map((option) => (
                  <label
                    key={option.name}
                    className="relative flex h-[45px] cursor-pointer items-center gap-3 rounded-[10px] border bg-background px-3.5 text-foreground has-checked:border-[1.5px] has-checked:border-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                  >
                    <input
                      type="radio"
                      name="font"
                      className="sr-only"
                      checked={option === font}
                      onChange={() => setFont(option)}
                    />
                    <span aria-hidden className="text-lg" style={{ fontFamily: option.family }}>
                      Aa
                    </span>
                    {option.name}
                  </label>
                ))}
              </div>
            </section>

            <ul className="flex flex-col gap-6 rounded-2xl border p-6 text-muted-foreground shadow-[0_4px_16px_0_#0000000f] sm:p-7">
              {perks.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3 text-base/[19px]">
                  <Icon aria-hidden className="size-[19px] shrink-0 text-foreground" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Both lead to Bookings, the only part of the dashboard in this project. */}
        <div className="mt-[42px] flex flex-col gap-4 sm:flex-row">
          <Button
            asChild
            size="xl"
            className="h-16 bg-brand-500 px-5 font-medium hover:bg-brand-500/90 sm:w-[278px]"
          >
            <Link to={paths.bookingsIntro}>Complete Building the Website</Link>
          </Button>
          <Button
            asChild
            variant="secondary"
            size="xl"
            className="h-16 border-border font-normal sm:w-[217px]"
          >
            <Link to={paths.bookingsIntro}>Skip to Dashboard</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
