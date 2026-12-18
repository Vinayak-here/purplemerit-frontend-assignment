import { useEffect, useState } from 'react'

const waitSeconds = 30

/** Countdown that turns into a resend button. */
export function ResendCode({ onResend }: { onResend: () => void }) {
  const [secondsLeft, setSecondsLeft] = useState(waitSeconds)
  const waiting = secondsLeft > 0

  useEffect(() => {
    if (!waiting) return
    const timer = setInterval(() => setSecondsLeft((seconds) => seconds - 1), 1000)
    return () => clearInterval(timer)
  }, [waiting])

  return (
    <p className="type-caption flex justify-center gap-1 text-muted-foreground">
      Didn't get a code?
      {waiting ? (
        <span className="text-foreground tabular-nums">
          Resend in 00:{String(secondsLeft).padStart(2, '0')}
        </span>
      ) : (
        <button
          type="button"
          className="rounded-sm text-foreground underline underline-offset-2"
          onClick={() => {
            setSecondsLeft(waitSeconds)
            onResend()
          }}
        >
          Resend code
        </button>
      )}
    </p>
  )
}
