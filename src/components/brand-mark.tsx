import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** Creators.app logo: a "C" wrapped around a play button. Keep public/favicon.svg in step with it. */
export function BrandMark({ className, ...props }: ComponentProps<'svg'>) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden className={cn('size-18', className)} {...props}>
      <circle cx="36" cy="36" r="36" className="fill-violet-500" />
      <path d="M48 24a17 17 0 1 0 0 24" stroke="white" strokeWidth="7" strokeLinecap="round" />
      <path
        d="M33 30.5v11l9.5-5.5z"
        strokeWidth="3"
        strokeLinejoin="round"
        className="fill-brand-25 stroke-brand-25"
      />
    </svg>
  )
}
