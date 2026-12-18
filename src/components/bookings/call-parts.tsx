import { Phone, Video } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import ananyaRao from '@/assets/avatars/ananya-rao.png'
import kabirSingh from '@/assets/avatars/kabir-singh.png'
import meeraIyer from '@/assets/avatars/meera-iyer.png'
import priyaSharma from '@/assets/avatars/priya-sharma.png'
import rohanMehta from '@/assets/avatars/rohan-mehta.png'
import { Button } from '@/components/ui/button'
import type { Call } from '@/lib/calls'
import { cn } from '@/lib/utils'

const faces: Record<string, string> = {
  'Ananya Rao': ananyaRao,
  'Kabir Singh': kabirSingh,
  'Meera Iyer': meeraIyer,
  'Priya Sharma': priyaSharma,
  'Rohan Mehta': rohanMehta,
}

/** The person's face, or their first letter when there is no picture. */
export function PersonAvatar({ name, className }: { name: string; className?: string }) {
  const face = faces[name]
  if (face) return <img src={face} alt="" className={cn('size-6 shrink-0 rounded-full', className)} />
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-6 shrink-0 items-center justify-center rounded-full bg-subtle text-[9px] font-semibold',
        className,
      )}
    >
      {name[0]}
    </span>
  )
}

export function CallKindIcon({ kind, className }: { kind: Call['kind']; className?: string }) {
  const Icon = kind === 'Video' ? Video : Phone
  return <Icon aria-hidden className={className} />
}

/** The small button size used on call cards. */
export function CardButton({ className, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      className={cn(
        'h-[35px] rounded-[10px] bg-clip-border px-3.5 text-[13px]/[17px] data-[variant=destructive]:bg-[#d94848] data-[variant=destructive]:text-white data-[variant=destructive]:hover:bg-[#c73e3e] data-[variant=outline]:bg-card data-[variant=outline]:text-primary',
        className,
      )}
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
