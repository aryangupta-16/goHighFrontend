'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/lib/hooks';
import type { UserRole } from '@/app/lib/api/types';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  fallbackUrl?: string;
}

/**
 * RoleGuard - Protects routes based on user role
 * Redirects to unauthorized page if user doesn't have required role
 */
export function RoleGuard({ 
  children, 
  allowedRoles, 
  fallbackUrl = '/auth/unauthorized' 
}: RoleGuardProps) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    // Wait for hydration to complete
    if (isLoading) return;
    
    // First check if authenticated
    if (!isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    // Then check if user has required role
    if (user && !allowedRoles.includes(user.role)) {
      router.push(fallbackUrl);
    }
  }, [isAuthenticated, isLoading, user, allowedRoles, router, fallbackUrl]);

  // Show loading state while hydrating
  if (isLoading) {
    return null;
  }

  // Don't render if not authenticated or wrong role
  if (!isAuthenticated || (user && !allowedRoles.includes(user.role))) {
    return null;
  }

  return <>{children}</>;
}
