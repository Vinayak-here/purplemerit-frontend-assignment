import { BrandMark } from '@/components/brand-mark'
import { Placeholder } from '@/components/placeholder'
import { AuthSection } from '@/layouts/auth-layout'
import { paths } from '@/lib/paths'

export function SignInPage() {
  return (
    <AuthSection>
      <BrandMark className="self-center" />
      <Placeholder
        title="Sign in or sign up"
        description="Placeholder for the email and social sign-in screen."
        links={[
          { to: paths.emailExisting, label: 'Email with an account' },
          { to: paths.emailNew, label: 'Email without an account' },
          { to: paths.phone, label: 'Use mobile number' },
        ]}
      />
    </AuthSection>
  )
}
