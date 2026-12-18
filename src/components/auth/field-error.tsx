import { TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type FieldErrorProps = { id: string; className?: string; children: ReactNode }

export function FieldError({ id, className, children }: FieldErrorProps) {
  return (
    <p
      id={id}
      role="alert"
      className={cn('type-error flex items-start gap-1.5 text-destructive', className)}
    >
      <TriangleAlert aria-hidden className="size-3.5 shrink-0 text-foreground" />
      {children}
    </p>
  )
}
