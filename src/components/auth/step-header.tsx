import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import type { AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

type StepHeaderProps = {
  title: string
  description: string
  backTo: string
  /** Sent along with the links, so earlier steps stay filled in. */
  state: AuthState
}

/** Back arrow, email chip (when there is an email) and heading, shared by the steps after sign-in. */
export function StepHeader({ title, description, backTo, state }: StepHeaderProps) {
  return (
    <>
      <title>{`${title} | Creators.app`}</title>
      <Link to={backTo} state={state} aria-label="Back" className="-m-2 self-start rounded-lg p-2">
        <ArrowLeft aria-hidden className="size-4" />
      </Link>
      {state.email && (
        <div className="flex h-14 items-center justify-between gap-4 rounded-lg bg-background px-4">
          <span className="truncate">{state.email}</span>
          <Link
            to={paths.signIn}
            state={state}
            aria-label="Edit email"
            className="type-label rounded-sm text-primary hover:underline"
          >
            Edit
          </Link>
        </div>
      )}
      <div className="flex flex-col gap-1">
        <h1 className="type-subheading">{title}</h1>
        <p className="wrap-break-word text-muted-foreground">{description}</p>
      </div>
    </>
  )
}
