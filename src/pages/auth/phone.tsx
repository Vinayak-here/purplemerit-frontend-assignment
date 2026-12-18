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
        errorMessage="Please enter a valid mobile number."
        className="last-of-type:pb-8"
        onSubmit={(value) => {
          const state: AuthState = { phone: value }
          navigate(paths.otp, { state })
        }}
      />
    </>
  )
}
