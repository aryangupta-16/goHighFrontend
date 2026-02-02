'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useOperatorProfile } from '@/app/lib/hooks/operators/useOperators'
import { useAuth } from '@/app/lib/hooks'

interface OperatorGuardProps {
  children: React.ReactNode
}

/**
 * OperatorGuard - Ensures operator has completed onboarding before accessing operator pages
 * Redirects to onboarding if:
 * 1. Email not verified
 * 2. Onboarding not completed (no operatorId)
 * 
 * This applies to all /operator/* routes except /operator/onboarding
 */
export function OperatorGuard({ children }: OperatorGuardProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth()
  const { data: profile, isLoading: isProfileLoading } = useOperatorProfile()

  useEffect(() => {
    // Wait for hydration
    if (isAuthLoading || isProfileLoading) return

    // Allow onboarding page
    if (pathname === '/operator/onboarding' || pathname === '/operator/onboarding/pending') {
      return
    }

    // Must be authenticated
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }

    // Must be operator role
    if (user && user.role !== 'operator') {
      router.push('/')
      return
    }

    // Must have verified email
    if (user && !user.emailVerified) {
      router.push(`/auth/verify-email?email=${encodeURIComponent(user.email)}`)
      return
    }

    // Must have completed onboarding (must have operatorId)
    if (profile && !profile.operatorId) {
      router.push('/operator/onboarding')
      return
    }
  }, [
    isAuthLoading,
    isProfileLoading,
    isAuthenticated,
    user,
    profile,
    router,
    pathname,
  ])

  // Show loading while checking auth and profile
  if (isAuthLoading || isProfileLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't render if not authenticated, wrong role, not verified, or not onboarded
  if (
    !isAuthenticated ||
    (user && user.role !== 'operator') ||
    (user && !user.emailVerified) ||
    (profile && !profile.operatorId)
  ) {
    return null
  }

  return <>{children}</>
}
