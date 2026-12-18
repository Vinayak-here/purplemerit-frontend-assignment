import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function OtpPage() {
  return (
    <AuthSection>
      <Placeholder
        title="Enter the code"
        description="Placeholder for the one-time code screen."
        links={[
          { to: paths.profile, label: 'Verify' },
        ]}
      />
    </AuthSection>
  )
}
