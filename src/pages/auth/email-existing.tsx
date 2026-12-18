import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function EmailExistingPage() {
  return (
    <AuthSection>
      <Placeholder
        title="Enter your password"
        description="Placeholder for an email that already has an account."
        links={[
          { to: paths.resetPassword, label: 'Forgot password' },
          { to: paths.calls, label: 'Sign in' },
        ]}
      />
    </AuthSection>
  )
}
