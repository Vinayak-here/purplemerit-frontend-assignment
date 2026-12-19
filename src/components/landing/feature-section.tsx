import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type FeatureSectionProps = {
  id: string
  label: string
  title: string
  text: string
  points: string[]
  /** Puts the picture on the left on wide screens. */
  pictureFirst?: boolean
  /** The picture. */
  children: ReactNode
}

/** One feature of the landing page: text on one side and a picture of the app on the other. */
export function FeatureSection({
  id,
  label,
  title,
  text,
  points,
  pictureFirst,
  children,
}: FeatureSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        'mx-auto grid max-w-[1048px] scroll-mt-12 grid-cols-1 items-center gap-6 px-5 py-8 sm:gap-8 sm:px-6 sm:py-10 md:gap-10 lg:scroll-mt-6 lg:gap-16 lg:py-16',
        pictureFirst
          ? 'lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]'
          : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]',
      )}
    >
      <div className={cn('flex flex-col gap-3 sm:gap-4', pictureFirst && 'lg:order-last')}>
        <SectionLabel>{label}</SectionLabel>
        <h2 id={`${id}-heading`} className="text-2xl font-semibold sm:text-3xl text-balance">
          {title}
        </h2>
        <p className="text-base text-muted-foreground sm:text-lg">{text}</p>
        <ul className="mt-1 flex flex-col gap-2.5 text-sm/5 sm:mt-2 sm:gap-3 sm:text-base/6">
          {points.map((point) => (
            <li key={point} className="flex gap-2.5 sm:gap-3">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-500 sm:mt-0.5">
                <Check aria-hidden className="size-3" strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      {children}
    </section>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px]/4 font-semibold tracking-[1.2px] text-violet-500 uppercase sm:text-xs">{children}</p>
  )
}
