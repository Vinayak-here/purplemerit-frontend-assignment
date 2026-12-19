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
      className="mx-auto max-w-[1048px] scroll-mt-6 px-6 pt-12 pb-24 lg:pt-16"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <SectionLabel>{label}</SectionLabel>
        <h2 id={`${id}-heading`} className="text-3xl font-semibold text-balance">
          A website that looks like you
        </h2>
        <p className="max-w-[560px] text-lg text-muted-foreground">
          Get your own page at creators.app/you for posts, memberships and events. Pick a color and
          a font to see it change.
        </p>
      </div>

      <div className="mt-10 rounded-3xl bg-violet-100 p-4 sm:p-10">
        <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:mb-8 md:flex-row">
          <div role="radiogroup" aria-label="Color" className="flex gap-2">
            {colors.map((option) => (
              <label
                key={option.name}
                className="relative flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-transparent has-checked:border-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <input
                  type="radio"
                  name="landing-color"
                  aria-label={option.name}
                  className="sr-only"
                  checked={option === color}
                  onChange={() => setColor(option)}
                />
                <span className="size-7 rounded-full" style={{ backgroundColor: option.value }} />
              </label>
            ))}
          </div>
          <div
            role="radiogroup"
            aria-label="Font"
            className="flex flex-wrap justify-center gap-2 text-sm font-medium"
          >
            {fonts.map((option) => (
              <label
                key={option.name}
                className="relative flex h-10 cursor-pointer items-center rounded-full border border-transparent bg-card px-4 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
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

      <div className="mt-10 flex justify-center">
        <Button asChild className="h-12 px-6">
          <Link to={paths.signIn}>Create Your Website</Link>
        </Button>
      </div>
    </section>
  )
}
