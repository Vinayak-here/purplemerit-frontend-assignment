import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function CheckInboxPage() {
  return (
    <AuthSection>
      <Placeholder
        title="Check your inbox"
        description="Placeholder for the reset link confirmation."
        links={[
          { to: paths.signIn, label: 'Back to sign in' },
        ]}
      />
    </AuthSection>
  )
}
