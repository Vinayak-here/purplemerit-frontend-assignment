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
        'mx-auto grid max-w-[1048px] scroll-mt-12 items-center gap-8 px-4 py-10 sm:px-6 md:gap-10 lg:scroll-mt-6 lg:gap-16 lg:py-16',
        pictureFirst
          ? 'lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]'
          : 'lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]',
      )}
    >
      <div className={cn('flex flex-col gap-4', pictureFirst && 'lg:order-last')}>
        <SectionLabel>{label}</SectionLabel>
        <h2 id={`${id}-heading`} className="text-3xl font-semibold text-balance">
          {title}
        </h2>
        <p className="text-lg text-muted-foreground">{text}</p>
        <ul className="mt-2 flex flex-col gap-3">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-500">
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
    <p className="text-xs font-semibold tracking-[1.2px] text-violet-500 uppercase">{children}</p>
  )
}
