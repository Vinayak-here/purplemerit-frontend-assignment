import { Placeholder } from '@/components/placeholder'
import { paths } from '@/lib/paths'

export function AvailabilityPage() {
  return (
    <div className="flex flex-col gap-6">
      <Placeholder
        title="Availability"
        description="Placeholder for hours and pricing."
        links={[{ to: paths.calls, label: 'Back to calls' }]}
      />
    </div>
  )
}
