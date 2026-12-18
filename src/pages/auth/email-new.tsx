import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { FieldError } from '@/components/auth/field-error'
import { PasswordInput } from '@/components/auth/password-input'
import { StepHeader } from '@/components/auth/step-header'
import { Button } from '@/components/ui/button'
import { AuthSection } from '@/layouts/auth-layout'
import { isStrongPassword, useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

export function EmailNewPage() {
  const navigate = useNavigate()
  const { email } = useAuthState()
  const [password, setPassword] = useState('')
  const [checked, setChecked] = useState(false)

  if (!email) return <Navigate to={paths.signIn} replace />

  const state: AuthState = { email }
  const strong = isStrongPassword(password)
  const showError = checked && password !== '' && !strong

  return (
    <AuthSection>
      <StepHeader
        backTo={paths.signIn}
        state={state}
        title="Create a password"
        description="You're creating a new Creators.app account."
      />
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          if (strong) navigate(paths.profile, { state })
        }}
      >
        <div className="flex flex-col gap-3">
          <PasswordInput
            autoFocus
            aria-label="New password"
            aria-describedby="password-help"
            aria-invalid={showError}
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            // Only call the password weak once the person leaves the field or presses Enter.
            onBlur={() => setChecked(true)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') setChecked(true)
            }}
          />
          {showError ? (
            <FieldError id="password-help" className="sm:-mr-2">
              Password must be 8+ characters and include a letter, a number, and a symbol.
            </FieldError>
          ) : (
            <p id="password-help" className="type-error text-tertiary-foreground">
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </p>
          )}
        </div>
        <Button type="submit" size="xl" disabled={!strong}>
          Create Account
        </Button>
      </form>
    </AuthSection>
  )
}
