import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function WebsitePage() {
  return (
    <AuthSection>
      <Placeholder
        title="Your website"
        description="Placeholder for the website screen."
        links={[
          { to: paths.bookingsIntro, label: 'Go to bookings' },
        ]}
      />
    </AuthSection>
  )
}
