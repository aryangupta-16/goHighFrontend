'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/lib/hooks'
import type { UserRole } from '@/app/lib/api/types'

interface RoleGuardProps {
  children: React.ReactNode
  allowedRoles: UserRole[]
  fallbackUrl?: string
}

/**
 * RoleGuard - Protects routes based on user role
 * Also ensures operators have verified their email
 * Redirects to unauthorized page if user doesn't have required role
 */
export function RoleGuard({
  children,
  allowedRoles,
  fallbackUrl = '/auth/unauthorized',
}: RoleGuardProps) {
  const router = useRouter()
  const { user, isAuthenticated, isLoading } = useAuth()

  useEffect(() => {
    // Wait for hydration to complete
    if (isLoading) return

    // First check if authenticated
    if (!isAuthenticated) {
      router.push('/auth/login')
      return
    }

    // Then check if user has required role
    if (user && !allowedRoles.includes(user.role)) {
      router.push(fallbackUrl)
      return
    }

    // For operators, require email verification
    if (user && user.role === 'operator' && !user.emailVerified) {
      router.push(`/auth/verify-email?email=${encodeURIComponent(user.email)}`)
    }
  }, [isAuthenticated, isLoading, user, allowedRoles, router, fallbackUrl])

  // Show loading state while hydrating
  if (isLoading) {
    return null
  }

  // Don't render if not authenticated or wrong role
  if (!isAuthenticated || (user && !allowedRoles.includes(user.role))) {
    return null
  }

  // Don't render if operator and not email verified
  if (user && user.role === 'operator' && !user.emailVerified) {
    return null
  }

  return <>{children}</>
}
