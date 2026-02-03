'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/app/lib/hooks'

interface GuestGuardProps {
  children: React.ReactNode
  redirectUrl?: string
}

/**
 * GuestGuard - Protects routes that should only be accessible to guests (non-authenticated users)
 * IMPORTANT: Allows access to /auth/verify-email even if authenticated but not verified
 * Redirects authenticated + verified users to home or dashboard based on their role
 */
export function GuestGuard({ children, redirectUrl }: GuestGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    // Allow access to verify-email page even if authenticated (but not verified)
    if (pathname === '/auth/verify-email') {
      return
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
        const checkOperatorStatus = async () => {
          try {
            const { operatorService } = await import('@/app/lib/api/services')
            const profile = await operatorService.getProfile()
            
            if (!profile.operatorId) {
              router.push('/operator/onboarding')
            } else {
              router.push('/operator/dashboard')
            }
          } catch (error) {
            router.push('/operator/onboarding')
          }
        }
        checkOperatorStatus()
      } else {
        router.push('/')
      }
    }
  }, [isAuthenticated, user, router, redirectUrl, pathname])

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
