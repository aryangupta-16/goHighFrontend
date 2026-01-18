'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/lib/hooks';

interface GuestGuardProps {
  children: React.ReactNode;
  redirectUrl?: string;
}

/**
 * GuestGuard - Protects routes that should only be accessible to guests (non-authenticated users)
 * Redirects authenticated users to home or dashboard based on their role
 */
export function GuestGuard({ children, redirectUrl }: GuestGuardProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      // Use custom redirect URL or redirect based on role
      if (redirectUrl) {
        router.push(redirectUrl);
      } else if (user.role === 'admin') {
        router.push('/admin');
      } else if (user.role === 'operator') {
        router.push('/operator/dashboard');
      } else {
        router.push('/');
      }
    }
  }, [isAuthenticated, user, router, redirectUrl]);

  // Don't render children if authenticated
  if (isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
