import type { UserRole } from '@/app/lib/api/types'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  name: string
  role: UserRole
  emailVerified: boolean
  phoneNumber?: string
  avatar?: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  _hasHydrated: boolean

  // Actions
  setAuth: (user: User, token: string) => void
  setToken: (token: string) => void
  clearAuth: () => void
  updateUser: (user: Partial<User>) => void
  setHasHydrated: (state: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      token: null,
      isAuthenticated: false,
      _hasHydrated: false,

      setAuth: (user, token) => {
        // Store token in localStorage for API client
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token)
        }
        set({ user, token, isAuthenticated: true })
      },

      setToken: token => {
        // Update token in localStorage and store (used for refresh)
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token)
        }
        set({ token })
      },

      clearAuth: () => {
        // Clear token from localStorage
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token')
        }
        set({ user: null, token: null, isAuthenticated: false })
      },

      updateUser: userData => {
        set(state => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }))
      },

      setHasHydrated: state => {
        set({ _hasHydrated: state })
      },
    }),
    {
      name: 'auth-storage', // localStorage key
      partialize: state => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => state => {
        state?.setHasHydrated(true)
      },
    },
  ),
)
