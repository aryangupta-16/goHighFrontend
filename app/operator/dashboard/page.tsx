'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { trackDashboardViewed } from '@/app/lib/utils/analytics'

const OperatorDashboard = dynamic(
  () => import('@/app/components/operator/OperatorDashboard'),
  { ssr: false },
)

export default function OperatorDashboardPage() {
  useEffect(() => {
    trackDashboardViewed()
  }, [])

  return (
    <OperatorOnboardingGuard>
      <main className="min-h-screen">        <OperatorDashboard />
      </main>
    </OperatorOnboardingGuard>
  )
}