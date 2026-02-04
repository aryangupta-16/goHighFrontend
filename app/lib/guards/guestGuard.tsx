'use client'

import { useAuth } from '@/app/lib/hooks'
import { useAuthStore } from '@/app/lib/store'
import { isTokenValid } from '@/app/lib/utils/token'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

interface GuestGuardProps {
  children: React.ReactNode
  redirectUrl?: string
}

/**
 * GuestGuard - Protects routes that should only be accessible to guests (non-authenticated users)
 * IMPORTANT: Allows access to /auth/verify-email even if authenticated but not verified
 * Redirects authenticated + verified users to home or dashboard based on their role
 *
 * FIXES: Token validation to prevent redirect loops when token is invalid/expired
 */
export function GuestGuard({ children, redirectUrl }: GuestGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isAuthenticated } = useAuth()
  const clearAuth = useAuthStore(state => state.clearAuth)
  const token = useAuthStore(state => state.token)
  const [isValidating, setIsValidating] = useState(true)

  useEffect(() => {
    // Validate token on mount
    const validateAndRedirect = async () => {
      setIsValidating(true)

      // Allow access to verify-email page even if authenticated (but not verified)
      if (pathname === '/auth/verify-email') {
        setIsValidating(false)
        return
      }

      // If authenticated but token is invalid/expired, clear auth and stay on page
      if (isAuthenticated && token) {
        if (!isTokenValid(token)) {
          // Token is invalid or expired - try to refresh first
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
                // Token refreshed successfully, update store
                const { useAuthStore } =
                  await import('@/app/lib/store/auth.store')
                useAuthStore.getState().setToken(data.access_token)
                // Continue with redirect logic after successful refresh
              } else {
                // No token in response, clear auth
                clearAuth()
                setIsValidating(false)
                return
              }
            } else {
              // Refresh failed, clear auth and stay on login page
              clearAuth()
              setIsValidating(false)
              return
            }
          } catch {
            // Refresh request failed, clear auth
            clearAuth()
            setIsValidating(false)
            return
          }
        }
      }

      // If user is authenticated AND email is verified, redirect to appropriate page
      if (isAuthenticated && user && user.emailVerified) {
        // Use custom redirect URL or redirect based on role
        if (redirectUrl) {
          router.push(redirectUrl)
        } else if (user.role === 'admin') {
          router.push('/admin')
        } else if (user.role === 'operator') {
          // Check if operator has completed onboarding
          try {
            const { operatorService } = await import('@/app/lib/api/services')
            const profile = await operatorService.getProfile()

            if (!profile.operatorId) {
              router.push('/operator/onboarding')
            } else {
              router.push('/operator/dashboard')
            }
          } catch {
            router.push('/operator/onboarding')
          }
        } else {
          router.push('/')
        }
      } else {
        setIsValidating(false)
      }
    }

    validateAndRedirect()
  }, [isAuthenticated, user, router, redirectUrl, pathname, token, clearAuth])

  // Show nothing while validating to prevent flash
  if (isValidating) {
    return null
  }

  // Allow rendering if:
  // 1. Not authenticated at all, OR
  // 2. Authenticated but not verified (accessing verify-email page), OR
  // 3. Authenticated but still loading operator profile check

  // Don't render if authenticated AND verified (they will be redirected)
  if (isAuthenticated && user && user.emailVerified) {
    return null
  }

  return <>{children}</>
}
