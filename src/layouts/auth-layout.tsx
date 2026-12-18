import { Dialog as DialogPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { Dialog, DialogPortal, DialogTitle } from '@/components/ui/dialog'
import { paths } from '@/lib/paths'
import { cn } from '@/lib/utils'

/** Pop-up card over the blurred landing page. Shared by every login and signup screen. */
export function AuthLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const isFirstStep = pathname === paths.signIn || pathname === paths.phone

  // Only the first step closes on Escape or an outside click, so a stray
  // click can't throw away a half-finished signup.
  const keepOpen = (event: Event) => {
    if (!isFirstStep) event.preventDefault()
  }

  return (
    <Dialog open onOpenChange={() => navigate(paths.landing)}>
      <DialogPortal>
        <DialogPrimitive.Overlay
          className={cn(
            'fixed inset-0 z-50 overflow-y-auto',
            isFirstStep ? 'bg-white/80 backdrop-blur-[2px]' : 'bg-white/50 backdrop-blur-[9.3px]',
          )}
        >
          <div className="flex min-h-full items-center justify-center px-4 py-10">
            <DialogPrimitive.Content
              aria-describedby={undefined}
              onEscapeKeyDown={keepOpen}
              onInteractOutside={keepOpen}
              className={cn(
                'w-full border bg-card shadow-md outline-none',
                // The profile card is narrower than the others in Figma.
                pathname === paths.profile ? 'max-w-[440px] rounded-2xl' : 'max-w-[560px] rounded-3xl',
              )}
            >
              <DialogTitle className="sr-only">Your Creators.app account</DialogTitle>
              <Outlet />
            </DialogPrimitive.Content>
          </div>
        </DialogPrimitive.Overlay>
      </DialogPortal>
    </Dialog>
  )
}

/** A padded block of the auth card. Stack two to get the divider between them. */
export function AuthSection({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={cn(
        'flex flex-col gap-6 border-border-subtle px-6 py-8 first-of-type:pt-12 last-of-type:pb-12 sm:px-12 [&+&]:border-t',
        className,
      )}
      {...props}
    />
  )
}
