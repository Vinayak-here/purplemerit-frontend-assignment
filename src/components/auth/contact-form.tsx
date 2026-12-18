import type { LucideIcon } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { Link } from 'react-router'
import { FieldError } from '@/components/auth/field-error'
import { BrandMark } from '@/components/brand-mark'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AuthSection } from '@/layouts/auth-layout'

type ContactFormProps = {
  label: string
  switchTo: { to: string; label: string; icon: LucideIcon }
  inputProps: ComponentProps<typeof Input>
  submitLabel: string
  initialValue?: string
  errorMessage: string
  className?: string
  isValid: (value: string) => boolean
  onSubmit: (value: string) => void
}

/** First auth screen. The email and mobile number versions differ only in these props. */
export function ContactForm({
  label,
  switchTo: { icon: Icon, ...switchTo },
  inputProps,
  submitLabel,
  initialValue = '',
  errorMessage,
  className,
  isValid,
  onSubmit,
}: ContactFormProps) {
  const [value, setValue] = useState(initialValue)
  const [showError, setShowError] = useState(false)

  return (
    <AuthSection className={className}>
      <BrandMark className="self-center" />
      <div className="flex flex-col gap-1 text-center">
        <h1 className="type-subheading-lg">Welcome to Creators.app</h1>
        <p className="text-muted-foreground">Please sign in or sign up below.</p>
      </div>
      <form
        noValidate
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          if (isValid(value)) onSubmit(value.trim())
          else setShowError(true)
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Label htmlFor="contact">{label}</Label>
          <Link
            to={switchTo.to}
            replace
            className="type-label flex items-center gap-1.5 rounded-sm text-muted-foreground hover:text-foreground"
          >
            <Icon aria-hidden className="size-4" />
            {switchTo.label}
          </Link>
        </div>
        <Input
          id="contact"
          autoFocus
          value={value}
          aria-invalid={showError}
          aria-describedby={showError ? 'contact-error' : undefined}
          onChange={(event) => {
            setValue(event.target.value)
            setShowError(false)
          }}
          {...inputProps}
        />
        {showError && <FieldError id="contact-error">{errorMessage}</FieldError>}
        <Button type="submit" size="xl" disabled={!value.trim()}>
          {submitLabel}
        </Button>
      </form>
    </AuthSection>
  )
}
