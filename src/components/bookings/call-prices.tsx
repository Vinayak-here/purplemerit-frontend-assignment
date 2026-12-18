import { Phone, Video } from 'lucide-react'
import { FieldError } from '@/components/auth/field-error'
import type { Prices } from '@/lib/availability'

const callTypes = [
  { key: 'video', label: 'Video call', minutes: 30, icon: Video },
  { key: 'voice', label: 'Voice call', minutes: 15, icon: Phone },
] as const

type CallPricesProps = { prices: Prices; onChange: (prices: Prices) => void }

// Figma names this tab but has no design for it, so it follows the other cards.
export function CallPrices({ prices, onChange }: CallPricesProps) {
  return (
    <section
      aria-labelledby="call-prices-heading"
      className="flex max-w-[716px] flex-col gap-[18px] rounded-[14px] border p-4 sm:p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 id="call-prices-heading" className="text-base/[21px] font-semibold text-primary">
          Call prices
        </h2>
        <p className="text-[13px]/[18px] text-muted-foreground">
          Fans pay this when they request a call. It’s refunded automatically if you decline.
        </p>
      </div>
      <ul className="divide-y">
        {callTypes.map(({ key, label, minutes, icon: Icon }) => {
          const invalid = Number(prices[key]) === 0
          return (
            <li key={key} className="flex flex-col gap-2 py-3">
              <div className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-subtle">
                  <Icon aria-hidden className="size-[15px]" />
                </span>
                <label htmlFor={`price-${key}`} className="flex flex-1 flex-col gap-0.5">
                  <span className="text-sm/[18px] font-semibold text-primary">{label}</span>
                  <span className="text-xs/4 text-muted-foreground">{minutes} min</span>
                </label>
                <div className="flex h-[42px] w-[130px] items-center gap-1 rounded-[10px] border px-3.5 text-primary focus-within:border-primary focus-within:ring-1 focus-within:ring-primary has-aria-invalid:border-destructive has-aria-invalid:ring-destructive">
                  <span aria-hidden className="text-sm">
                    ₹
                  </span>
                  <input
                    id={`price-${key}`}
                    inputMode="numeric"
                    autoComplete="off"
                    aria-invalid={invalid || undefined}
                    aria-describedby={invalid ? `price-${key}-error` : undefined}
                    value={prices[key] && Number(prices[key]).toLocaleString('en-IN')}
                    onChange={(event) =>
                      onChange({
                        ...prices,
                        [key]: event.target.value.replace(/\D/g, '').slice(0, 6),
                      })
                    }
                    className="w-full min-w-0 bg-transparent text-right text-base font-semibold outline-none sm:text-sm"
                  />
                </div>
              </div>
              {invalid && (
                <FieldError id={`price-${key}-error`} className="justify-end">
                  Enter a price above ₹0.
                </FieldError>
              )}
            </li>
          )
        })}
      </ul>
      <p className="rounded-[10px] bg-subtle px-3.5 py-3 text-xs/[18px]">
        New prices only apply to new bookings — calls already booked won’t change.
      </p>
    </section>
  )
}
