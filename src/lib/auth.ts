import { useLocation } from 'react-router'
import type { Profile } from '@/lib/profile'

/** Passed between the auth screens in router state, so it never appears in the URL. */
export type AuthState = { email?: string; phone?: string; profile?: Profile }

export function useAuthState(): AuthState {
  return (useLocation().state as AuthState | null) ?? {}
}

// There is no backend, so this stands in for the "is this email registered?" check.
const registeredEmails = ['aanya@example.com']

export function isRegistered(email: string) {
  return registeredEmails.includes(email.toLowerCase())
}

// Mocked: shorter passwords can't belong to an account, so they count as wrong.
export function isCorrectPassword(password: string) {
  return password.length >= 8
}

export const codeLength = 6

// Mocked: every code works except 000000, which shows the error.
export function isCorrectCode(code: string) {
  return code !== '000000'
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isValidPhone(value: string) {
  return /^\+?\d{10,15}$/.test(value.replace(/[\s()-]/g, ''))
}

export function isStrongPassword(value: string) {
  return (
    value.length >= 8 &&
    /\p{L}/u.test(value) &&
    /\d/.test(value) &&
    /[^\p{L}\d\s]/u.test(value)
  )
}
