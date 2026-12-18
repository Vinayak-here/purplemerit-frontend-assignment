import type { LucideIcon } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { Link } from 'react-router'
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
  isValid,
  onSubmit,
}: ContactFormProps) {
  const [value, setValue] = useState(initialValue)

  return (
    <AuthSection>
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
        }}
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <Label htmlFor="contact">{label}</Label>
            <Link
              to={switchTo.to}
              replace
              className="type-label flex items-center gap-1.5 rounded-sm hover:underline"
            >
              <Icon aria-hidden className="size-4" />
              {switchTo.label}
            </Link>
          </div>
          <Input
            id="contact"
            autoFocus
            value={value}
            onChange={(event) => setValue(event.target.value)}
            {...inputProps}
          />
        </div>
        <Button type="submit" size="xl" disabled={!isValid(value)}>
          {submitLabel}
        </Button>
      </form>
    </AuthSection>
  )
}
