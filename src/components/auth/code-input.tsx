import { OTPInput, REGEXP_ONLY_DIGITS } from 'input-otp'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type CodeInputProps = Pick<
  ComponentProps<typeof OTPInput>,
  'value' | 'onChange' | 'maxLength' | 'aria-describedby'
> & { invalid: boolean }

/** One real input drawn as separate boxes, so pasting and SMS autofill work. */
export function CodeInput({ invalid, ...props }: CodeInputProps) {
  return (
    <OTPInput
      autoFocus
      pushPasswordManagerStrategy="none"
      aria-label="Verification code"
      aria-invalid={invalid}
      pattern={REGEXP_ONLY_DIGITS}
      pasteTransformer={(text) => text.replace(/\D/g, '')}
      containerClassName="flex justify-between gap-2"
      render={({ slots }) =>
        slots.map(({ char, isActive, hasFakeCaret }, index) => (
          <div
            key={index}
            className={cn(
              'flex aspect-square w-full max-w-14 items-center justify-center rounded-lg border bg-card font-inter text-xl font-medium text-primary transition-colors',
              isActive && 'border-ring ring-3 ring-ring/50',
              invalid && 'border-[1.5px] border-destructive text-destructive',
              invalid && isActive && 'ring-destructive/20',
            )}
          >
            {char}
            {hasFakeCaret && <div className="h-6 w-px animate-caret-blink bg-foreground" />}
          </div>
        ))
      }
      {...props}
    />
  )
}
