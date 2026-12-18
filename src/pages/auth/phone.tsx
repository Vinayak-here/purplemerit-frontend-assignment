import { Mail } from 'lucide-react'
import { useNavigate } from 'react-router'
import { ContactForm } from '@/components/auth/contact-form'
import { isValidPhone, useAuthState, type AuthState } from '@/lib/auth'
import { paths } from '@/lib/paths'

export function PhonePage() {
  const navigate = useNavigate()
  const { phone } = useAuthState()

  return (
    <>
      <title>Use your mobile number | Creators.app</title>
      <ContactForm
        label="Mobile number"
        switchTo={{ to: paths.signIn, label: 'Use Email', icon: Mail }}
        inputProps={{ type: 'tel', autoComplete: 'tel', placeholder: '+91 00000 00000' }}
        submitLabel="Send Code"
        initialValue={phone}
        isValid={isValidPhone}
        onSubmit={(value) => {
          const state: AuthState = { phone: value }
          navigate(paths.otp, { state })
        }}
      />
      {/* The Figma keeps the divider here, with nothing below it. */}
      <div aria-hidden className="h-12 border-t border-border-subtle" />
    </>
  )
}
