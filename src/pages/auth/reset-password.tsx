import { Link, Navigate } from 'react-router'
import { StepHeader } from '@/components/auth/step-header'
import { Button } from '@/components/ui/button'
import { AuthSection } from '@/layouts/auth-layout'
import { useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

export function ResetPasswordPage() {
  const { email } = useAuthState()

  if (!email) return <Navigate to={paths.signIn} replace />

  const state: AuthState = { email }

  return (
    <AuthSection>
      <StepHeader
        backTo={paths.emailExisting}
        state={state}
        title="Reset your password"
        description="We'll send a reset link to the email above."
      />
      <Button asChild size="xl">
        <Link to={paths.checkInbox} state={state}>
          Send Reset Link
        </Link>
      </Button>
    </AuthSection>
  )
}
