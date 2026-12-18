import { Link, Navigate } from 'react-router'
import { StepHeader } from '@/components/auth/step-header'
import { Button } from '@/components/ui/button'
import { AuthSection } from '@/layouts/auth-layout'
import { useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

export function CheckInboxPage() {
  const { email } = useAuthState()

  if (!email) return <Navigate to={paths.signIn} replace />

  const state: AuthState = { email }

  return (
    <AuthSection>
      <StepHeader
        backTo={paths.resetPassword}
        state={state}
        title="Check your inbox"
        description={`We've sent a password reset link to ${email}.`}
      />
      <Button asChild size="xl">
        <Link to={paths.emailExisting} state={state}>
          Back to Log In
        </Link>
      </Button>
      <p className="font-inter text-[13px] leading-4 text-tertiary-foreground">
        Didn't get it?{' '}
        <Link to={paths.resetPassword} state={state} className="rounded-sm hover:underline">
          Resend link
        </Link>
      </p>
    </AuthSection>
  )
}
