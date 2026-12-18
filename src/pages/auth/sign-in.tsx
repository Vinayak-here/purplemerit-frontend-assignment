import { Smartphone } from 'lucide-react'
import { useNavigate } from 'react-router'
import { ContactForm } from '@/components/auth/contact-form'
import { AppleIcon, GoogleIcon } from '@/components/auth/social-icons'
import { Button } from '@/components/ui/button'
import { AuthSection } from '@/layouts/auth-layout'
import { isRegistered, isValidEmail, useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

const socialLogins = [
  { label: 'Sign in with Google', icon: GoogleIcon },
  { label: 'Sign in with Apple', icon: AppleIcon },
]

export function SignInPage() {
  const navigate = useNavigate()
  const { email } = useAuthState()

  return (
    <>
      <title>Sign in or sign up | Creators.app</title>
      <ContactForm
        label="Email"
        switchTo={{ to: paths.phone, label: 'Use Mobile Number', icon: Smartphone }}
        inputProps={{ type: 'email', autoComplete: 'email', placeholder: 'you@email.com' }}
        submitLabel="Continue with Email"
        initialValue={email}
        isValid={isValidEmail}
        errorMessage="Please enter a valid email address."
        onSubmit={(value) => {
          const state: AuthState = { email: value }
          navigate(isRegistered(value) ? paths.emailExisting : paths.emailNew, { state })
        }}
      />
      <AuthSection className="gap-3">
        {socialLogins.map(({ label, icon: Icon }) => (
          // Mocked: a social sign-in is treated as a new account.
          <Button
            key={label}
            variant="secondary"
            size="xl"
            className="h-10.5 rounded-xl border-border"
            onClick={() => navigate(paths.profile)}
          >
            <Icon />
            {label}
          </Button>
        ))}
      </AuthSection>
    </>
  )
}
