import { useLocation } from 'react-router'

/** Passed between the auth screens in router state, so it never appears in the URL. */
export type AuthState = { email?: string; phone?: string }

export function useAuthState(): AuthState {
  return (useLocation().state as AuthState | null) ?? {}
}

// There is no backend, so this stands in for the "is this email registered?" check.
const registeredEmails = ['aanya@example.com']

export function isRegistered(email: string) {
  return registeredEmails.includes(email.toLowerCase())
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
