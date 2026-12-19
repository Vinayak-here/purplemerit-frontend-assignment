import { useState } from 'react'
import { Link } from 'react-router'
import ananyaRao from '@/assets/avatars/ananya-rao.png'
import { SectionLabel } from '@/components/landing/feature-section'
import { Button } from '@/components/ui/button'
import { WebsitePreview } from '@/components/website/website-preview'
import { paths } from '@/lib/paths'
import { colors, fonts } from '@/lib/website-look'

const sampleProfile = {
  firstName: 'Ananya',
  lastName: 'Rao',
  username: 'ananya',
  photo: ananyaRao,
}

/** The website feature, where visitors can try the same colors and fonts as in signup. */
export function WebsiteSection({ id, label }: { id: string; label: string }) {
  const [color, setColor] = useState(colors[0])
  const [font, setFont] = useState(fonts[0])

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-[1048px] scroll-mt-12 px-5 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:scroll-mt-6 lg:pt-16 lg:pb-24"
    >
      <div className="flex flex-col items-center gap-3 text-center sm:gap-4">
        <SectionLabel>{label}</SectionLabel>
        <h2 id={`${id}-heading`} className="text-2xl font-semibold sm:text-3xl text-balance">
          A website that looks like you
        </h2>
        <p className="max-w-[560px] text-base text-pretty text-muted-foreground sm:text-lg">
          Get your own page at creators.app/you for posts, memberships and events. Pick a color and
          a font to see it change.
        </p>
      </div>

      <div className="mt-6 rounded-3xl bg-violet-100 p-3 pt-4 md:mt-10 sm:mt-8 sm:p-10">
        <div className="mb-4 flex flex-col items-center justify-between gap-3 sm:mb-8 sm:gap-4 md:flex-row">
          <div role="radiogroup" aria-label="Color" className="flex gap-3 sm:gap-2">
            {colors.map((option) => (
              <label
                key={option.name}
                className="relative flex size-9 cursor-pointer items-center justify-center rounded-full border-2 border-transparent sm:size-10 has-checked:border-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <input
                  type="radio"
                  name="landing-color"
                  aria-label={option.name}
                  className="sr-only"
                  checked={option === color}
                  onChange={() => setColor(option)}
                />
                <span className="size-6 rounded-full sm:size-7" style={{ backgroundColor: option.value }} />
              </label>
            ))}
          </div>
          <div
            role="radiogroup"
            aria-label="Font"
            className="grid w-full grid-cols-4 gap-1.5 text-xs font-medium whitespace-nowrap max-[359px]:grid-cols-2 sm:flex sm:w-auto sm:gap-2 sm:text-sm"
          >
            {fonts.map((option) => (
              <label
                key={option.name}
                className="relative flex h-9 cursor-pointer items-center justify-center rounded-full border border-transparent bg-card sm:h-10 sm:px-4 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                style={{ fontFamily: option.family }}
              >
                <input
                  type="radio"
                  name="landing-font"
                  className="sr-only"
                  checked={option === font}
                  onChange={() => setFont(option)}
                />
                {option.name}
              </label>
            ))}
          </div>
        </div>
        <WebsitePreview still profile={sampleProfile} color={color.value} font={font.family} />
      </div>

      <div className="mt-6 flex justify-center sm:mt-8 md:mt-10">
        <Button asChild className="h-11 px-5 text-sm sm:h-12 sm:px-6 sm:text-base">
          <Link to={paths.signIn}>Create Your Website</Link>
        </Button>
      </div>
    </section>
  )
}
