'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/lib/hooks'

interface GuestGuardProps {
  children: React.ReactNode
  redirectUrl?: string
}

/**
 * GuestGuard - Protects routes that should only be accessible to guests (non-authenticated users)
 * Redirects authenticated users to home or dashboard based on their role
 */
export function GuestGuard({ children, redirectUrl }: GuestGuardProps) {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated && user) {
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
  }, [isAuthenticated, user, router, redirectUrl])

  // Don't render children if authenticated
  if (isAuthenticated) {
    return null
  }

  return <>{children}</>
}
