import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { AuthState } from '@/lib/auth'

type Account = { name: string; contact: string; username: string; websiteName: string; photo?: string }

// Sample names from the design, shown until someone signs up.
const sampleAccount: Account = {
  name: 'Karina Dang',
  contact: 'karinadang.design@gmail.com',
  username: 'aanya',
  websiteName: 'Aanya Kapoor',
}

type AuthStore = {
  account: Account
  saveAccount: (state: AuthState) => void
}

/** Remembers who signed up, also after a refresh, until the tab closes. There is no backend. */
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      account: sampleAccount,

      saveAccount: ({ email, phone, profile }) => {
        if (!profile) return
        const name = `${profile.firstName} ${profile.lastName}`
        set({
          account: {
            name,
            contact: email ?? phone ?? `@${profile.username}`,
            username: profile.username,
            websiteName: name,
            photo: profile.photo,
          },
        })
      },
    }),
    {
      name: 'account',
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ account }) => ({ account }),
    },
  ),
)
