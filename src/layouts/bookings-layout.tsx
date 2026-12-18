import { NavLink, Outlet } from 'react-router'
import { paths } from '@/lib/paths'
import { cn } from '@/lib/utils'

const links = [
  { to: paths.calls, label: 'Calls' },
  { to: paths.availability, label: 'Availability' },
]

// Placeholder shell. The real navigation comes with the bookings screens.
export function BookingsLayout() {
  return (
    <div className="min-h-svh">
      <header className="border-b bg-card">
        <nav aria-label="Bookings" className="mx-auto flex max-w-6xl gap-6 px-6 py-4">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                cn('type-label', isActive ? 'text-foreground' : 'text-muted-foreground')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
