import { Placeholder } from '@/components/placeholder'
import { paths } from '@/lib/paths'

export function BookingsIntroPage() {
  return (
    <div className="flex flex-col gap-6">
      <Placeholder
        title="Welcome to bookings"
        description="Placeholder for the first-time intro."
        links={[{ to: paths.calls, label: 'Go to calls' }]}
      />
    </div>
  )
}
