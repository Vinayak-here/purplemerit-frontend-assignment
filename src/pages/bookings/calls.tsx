import { Placeholder } from '@/components/placeholder'
import { paths } from '@/lib/paths'

export function CallsPage() {
  return (
    <div className="flex flex-col gap-6">
      <Placeholder
        title="Calls"
        description="Placeholder for the calls list, details panel and decline pop-up."
        links={[{ to: paths.availability, label: 'Set availability' }]}
      />
    </div>
  )
}
