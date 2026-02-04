'use client'

import { useAuth } from '@/app/lib/hooks'
import { useAuthStore } from '@/app/lib/store'
import { isTokenValid } from '@/app/lib/utils/token'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

interface AuthGuardProps {
  children: React.ReactNode
  fallbackUrl?: string
}

/**
 * AuthGuard - Protects routes that require authentication
 * Redirects to login if user is not authenticated
 * Attempts token refresh if token is expired before redirecting
 */
export function AuthGuard({
  children,
  fallbackUrl = '/auth/login',
}: AuthGuardProps) {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuth()
  const token = useAuthStore(state => state.token)
  const clearAuth = useAuthStore(state => state.clearAuth)
  const setToken = useAuthStore(state => state.setToken)
  const [isValidating, setIsValidating] = useState(true)
  const [isValid, setIsValid] = useState(false)

  useEffect(() => {
    // Wait for hydration to complete
    if (isLoading) return

    const validateAuth = async () => {
      setIsValidating(true)

      // Not authenticated at all - redirect to login
      if (!isAuthenticated || !token) {
        router.push(fallbackUrl)
        return
      }

      // Check if token is valid
      if (!isTokenValid(token)) {
        // Token is invalid/expired - try to refresh
        try {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/auth/refresh`,
            {
              method: 'POST',
              credentials: 'include',
            },
          )

          if (response.ok) {
            const data = await response.json()
            if (data.access_token) {
              // Token refreshed successfully
              setToken(data.access_token)
              if (typeof window !== 'undefined') {
                localStorage.setItem('auth_token', data.access_token)
              }
              setIsValid(true)
              setIsValidating(false)
              return
            }
          }

          // Refresh failed - clear auth and redirect to login
          clearAuth()
          router.push(fallbackUrl)
        } catch {
          // Network error - clear auth and redirect
          clearAuth()
          router.push(fallbackUrl)
        }
      } else {
        // Token is valid
        setIsValid(true)
        setIsValidating(false)
      }
    }

    validateAuth()
  }, [
    isAuthenticated,
    isLoading,
    router,
    fallbackUrl,
    token,
    clearAuth,
    setToken,
  ])

  // Show loading state while hydrating or validating
  if (isLoading || isValidating) {
    return null
  }

  // Don't render children if not valid
  if (!isValid) {
    return null
  }

  return <>{children}</>
}
