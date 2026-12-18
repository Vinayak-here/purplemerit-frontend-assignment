import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function ResetPasswordPage() {
  return (
    <AuthSection>
      <Placeholder
        title="Reset your password"
        description="Placeholder for the password reset screen."
        links={[
          { to: paths.checkInbox, label: 'Send reset link' },
        ]}
      />
    </AuthSection>
  )
}
