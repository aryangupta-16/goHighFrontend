'use client'

import dynamic from 'next/dynamic'
import { OperatorOnboardingGuard } from '@/app/lib/guards'

const OperatorDashboard = dynamic(
  () => import('@/app/components/operator/OperatorDashboard'),
  { ssr: false },
)

export default function OperatorDashboardPage() {
  return (
    <OperatorOnboardingGuard>
      <main className="min-h-screen">
        <OperatorDashboard />
      </main>
    </OperatorOnboardingGuard>
  )
}
