import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { AccountHeader } from '@/components/auth/account-header'
import { PasswordInput } from '@/components/auth/password-input'
import { Button } from '@/components/ui/button'
import { AuthSection } from '@/layouts/auth-layout'
import { useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

export function EmailExistingPage() {
  const navigate = useNavigate()
  const { email } = useAuthState()
  const [password, setPassword] = useState('')

  if (!email) return <Navigate to={paths.signIn} replace />

  const state: AuthState = { email }

  return (
    <AuthSection>
      <AccountHeader
        email={email}
        title="Enter your password"
        description="Welcome back! Enter your password to continue."
      />
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          // Mocked: any password signs in.
          if (password) navigate(paths.calls)
        }}
      >
        <div className="flex flex-col gap-2">
          <PasswordInput
            autoFocus
            aria-label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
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
