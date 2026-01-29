'use client'

import dynamic from 'next/dynamic'

const OperatorDashboardV2 = dynamic(
  () => import('@/app/components/operator/OperatorDashboardV2'),
  { ssr: false },
)

export default function OperatorDashboardPage() {
  return (
    <main className="min-h-screen">
      <OperatorDashboardV2 />
    </main>
  )
}
