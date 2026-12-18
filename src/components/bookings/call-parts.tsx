import { Phone, Video } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import type { Call } from '@/lib/calls'

const tints = ['bg-brand-25', 'bg-success-muted', 'bg-brand-50']

export function PersonAvatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('')
  // The same person always gets the same colour.
  const tint = tints[(name.length + name.charCodeAt(0)) % tints.length]
  return (
    <span
      aria-hidden
      className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold text-foreground ${tint}`}
    >
      {initials}
    </span>
  )
}

export function CallKindIcon({ kind, className }: { kind: Call['kind']; className?: string }) {
  const Icon = kind === 'Video' ? Video : Phone
  return <Icon aria-hidden className={className} />
}

/** The small button size used on call cards. */
export function CardButton(props: ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      className="h-[35px] rounded-[10px] bg-clip-border px-3.5 text-[13px]/[17px] data-[variant=outline]:bg-card data-[variant=outline]:text-primary"
    />
  )
}

/** Small heading with a count, above a list of calls. */
type ListHeadingProps = { id: string; count: number; children: ReactNode }

export function ListHeading({ id, count, children }: ListHeadingProps) {
  return (
    <div className="flex items-center gap-2">
      <h2
        id={id}
        className="text-[11px]/[14px] font-semibold tracking-[0.06em] text-muted-foreground uppercase"
      >
        {children}
      </h2>
      <span className="rounded-full bg-subtle px-[7px] py-0.5 text-[11px]/[14px] font-semibold text-primary">
        {count}
      </span>
    </div>
  )
}
