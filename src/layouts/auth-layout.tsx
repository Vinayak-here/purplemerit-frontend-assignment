import type { ComponentProps } from 'react'
import { Outlet } from 'react-router'
import { cn } from '@/lib/utils'

/** Centred card over a blurred, whitened backdrop. Shared by every login and signup screen. */
export function AuthLayout() {
  return (
    <div className="relative isolate flex min-h-svh items-center justify-center px-4 py-10">
      {/* The Figma shows a page screenshot here, behind the white overlay. */}
      <div aria-hidden className="fixed inset-0 -z-10 bg-background">
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
      </div>
      <main className="w-full max-w-[560px] rounded-3xl border bg-card shadow-md">
        <Outlet />
      </main>
    </div>
  )
}

/** A padded block of the auth card. Stack two to get the divider between them. */
export function AuthSection({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      className={cn(
        'flex flex-col gap-6 px-6 py-8 not-first:border-t not-first:border-border-subtle first:pt-12 last:pb-12 sm:px-12',
        className,
      )}
      {...props}
    />
  )
}
