import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function PhonePage() {
  return (
    <AuthSection>
      <Placeholder
        title="Use your mobile number"
        description="Placeholder for the phone sign-in screen."
        links={[
          { to: paths.otp, label: 'Send code' },
          { to: paths.signIn, label: 'Use email instead' },
        ]}
      />
    </AuthSection>
  )
}
