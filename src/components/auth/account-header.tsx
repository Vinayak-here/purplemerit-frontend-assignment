import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import type { AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

type AccountHeaderProps = { email: string; title: string; description: string }

/** Back arrow, email chip and heading shared by the two password screens. */
export function AccountHeader({ email, title, description }: AccountHeaderProps) {
  const state: AuthState = { email }

  return (
    <>
      <title>{`${title} | Creators.app`}</title>
      <Link to={paths.signIn} state={state} aria-label="Back" className="-m-2 self-start rounded-lg p-2">
        <ArrowLeft aria-hidden className="size-4" />
      </Link>
      <div className="flex h-14 items-center justify-between gap-4 rounded-lg bg-background px-4">
        <span className="truncate">{email}</span>
        <Link
          to={paths.signIn}
          state={state}
          aria-label="Edit email"
          className="type-label rounded-sm text-primary hover:underline"
        >
          Edit
        </Link>
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="type-subheading">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </>
  )
}
