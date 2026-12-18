import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export type PlaceholderProps = {
  title: string
  description: string
  links?: { to: string; label: string }[]
}

/** Temporary page body. Delete once every screen is built. */
export function Placeholder({ title, description, links = [] }: PlaceholderProps) {
  return (
    <>
      <title>{`${title} | Creators.app`}</title>
      <div className="flex flex-col gap-1 text-center">
        <h1 className="type-subheading-lg">{title}</h1>
        <p className="type-body text-muted-foreground">{description}</p>
      </div>
      {links.length > 0 && (
        <div className="flex flex-col gap-3">
          {links.map(({ to, label }) => (
            <Button key={to} asChild variant="secondary" className="h-12 border-border px-6">
              <Link to={to}>{label}</Link>
            </Button>
          ))}
        </div>
      )}
    </>
  )
}
