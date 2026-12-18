import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { FieldError } from '@/components/auth/field-error'
import { PasswordInput } from '@/components/auth/password-input'
import { StepHeader } from '@/components/auth/step-header'
import { Button } from '@/components/ui/button'
import { AuthSection } from '@/layouts/auth-layout'
import { isCorrectPassword, useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

export function EmailExistingPage() {
  const navigate = useNavigate()
  const { email } = useAuthState()
  const [password, setPassword] = useState('')
  const [showError, setShowError] = useState(false)

  if (!email) return <Navigate to={paths.signIn} replace />

  const state: AuthState = { email }

  return (
    <AuthSection>
      <StepHeader
        backTo={paths.signIn}
        state={state}
        title="Enter your password"
        description="Welcome back! Enter your password to continue."
      />
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          if (isCorrectPassword(password)) navigate(paths.calls)
          else setShowError(true)
        }}
      >
        <div className="flex flex-col gap-2">
          <PasswordInput
            autoFocus
            aria-label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            aria-invalid={showError}
            aria-describedby={showError ? 'password-error' : undefined}
            onChange={(event) => {
              setPassword(event.target.value)
              setShowError(false)
            }}
          />
          {showError && (
            <FieldError id="password-error">Incorrect password. Try again or reset it.</FieldError>
          )}
          <Link
            to={paths.resetPassword}
            state={state}
            className="type-label self-end rounded-sm text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" size="xl" disabled={!password}>
          Log In
        </Button>
      </form>
    </AuthSection>
  )
}
