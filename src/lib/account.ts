import type { AuthState } from '@/lib/auth'

type Account = { name: string; contact: string; username: string; websiteName: string; photo?: string }

const storageKey = 'account'

// Sample names from the design, shown until someone signs up.
const sampleAccount: Account = {
  name: 'Karina Dang',
  contact: 'karinadang.design@gmail.com',
  username: 'aanya',
  websiteName: 'Aanya Kapoor',
}

/** Remembers who signed up until the tab closes. There is no backend. */
export function saveAccount({ email, phone, profile }: AuthState) {
  if (!profile) return
  const name = `${profile.firstName} ${profile.lastName}`
  const account: Account = {
    name,
    contact: email ?? phone ?? `@${profile.username}`,
    username: profile.username,
    websiteName: name,
    photo: profile.photo,
  }
  sessionStorage.setItem(storageKey, JSON.stringify(account))
}

export function getAccount(): Account {
  const saved = sessionStorage.getItem(storageKey)
  return saved ? (JSON.parse(saved) as Account) : sampleAccount
}
