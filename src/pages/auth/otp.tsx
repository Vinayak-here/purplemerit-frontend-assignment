import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { CodeInput } from '@/components/auth/code-input'
import { FieldError } from '@/components/auth/field-error'
import { ResendCode } from '@/components/auth/resend-code'
import { StepHeader } from '@/components/auth/step-header'
import { Button } from '@/components/ui/button'
import { AuthSection } from '@/layouts/auth-layout'
import { codeLength, isCorrectCode, useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

export function OtpPage() {
  const navigate = useNavigate()
  const { phone } = useAuthState()
  const [code, setCode] = useState('')
  const [showError, setShowError] = useState(false)

  if (!phone) return <Navigate to={paths.phone} replace />

  const state: AuthState = { phone }
  const changeCode = (value: string) => {
    setCode(value)
    setShowError(false)
  }

  return (
    <AuthSection>
      <StepHeader
        backTo={paths.phone}
        state={state}
        title="Enter verification code"
        description={`We sent a 6-digit code to ${phone}.`}
      />
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          if (code.length < codeLength) return
          if (isCorrectCode(code)) navigate(paths.profile, { state })
          else setShowError(true)
        }}
      >
        <CodeInput
          value={code}
          onChange={changeCode}
          maxLength={codeLength}
          invalid={showError}
          aria-describedby={showError ? 'code-error' : undefined}
        />
        {showError && (
          <FieldError id="code-error">That code didn't match. Try again.</FieldError>
        )}
        <ResendCode onResend={() => changeCode('')} />
        <Button type="submit" size="xl" disabled={code.length < codeLength}>
          Verify
        </Button>
      </form>
    </AuthSection>
  )
}
