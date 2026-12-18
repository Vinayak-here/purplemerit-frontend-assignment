import { TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="type-error flex items-start gap-1.5 text-destructive">
      <TriangleAlert aria-hidden className="size-3.5 shrink-0" />
      {children}
    </p>
  )
}
