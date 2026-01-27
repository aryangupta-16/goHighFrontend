'use client'

import { ReactNode } from 'react'
import { RoleGuard, OperatorOnboardingGuard } from '@/app/lib/guards'

export default function OperatorProtectedLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <RoleGuard allowedRoles={['operator']}>
      <OperatorOnboardingGuard>
        {children}
      </OperatorOnboardingGuard>
    </RoleGuard>
  )
}
