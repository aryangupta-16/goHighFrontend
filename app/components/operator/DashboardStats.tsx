'use client'

import { useOperatorDashboardMetrics } from '@/app/lib/hooks/operators/useOperators'
import { AttachMoney, Hiking, PeopleAlt, TrendingUp } from '@mui/icons-material'
import { useRouter } from 'next/navigation'
import { StatCard } from './StatCard'

interface DashboardStatsProps {
  onUpcomingTreksClick?: () => void
}

// Format numbers in Indian numbering system (K, L, Cr)
function formatIndianNumber(num: number): string {
  const crore = 10000000 // 1 Cr = 1,00,00,000
  const lakh = 100000 // 1 L = 1,00,000
  const thousand = 1000 // 1 K = 1,000

  if (num >= crore) {
    const crores = num / crore
    return crores % 1 === 0
      ? `${crores.toFixed(0)}Cr`
      : `${crores.toFixed(2)}Cr`
  } else if (num >= lakh) {
    const lakhs = num / lakh
    return lakhs % 1 === 0 ? `${lakhs.toFixed(0)}L` : `${lakhs.toFixed(2)}L`
  } else if (num >= thousand) {
    const thousands = num / thousand
    return thousands % 1 === 0
      ? `${thousands.toFixed(0)}K`
      : `${thousands.toFixed(2)}K`
  }

  return num.toString()
}

export function DashboardStats({ onUpcomingTreksClick }: DashboardStatsProps) {
  const router = useRouter()
  const { data: metrics, isLoading, error } = useOperatorDashboardMetrics()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div
            key={i}
            className="rounded-2xl bg-white border border-[#E5E7EB] p-6 h-40 animate-pulse"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gray-200 w-12 h-12" />
              <div className="px-2 py-1 rounded-full bg-gray-200 w-16 h-6" />
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-24" />
              <div className="h-8 bg-gray-200 rounded w-20" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-white border border-[#E5E7EB] p-8 text-center">
        <p className="text-[#DC2626] mb-2">Failed to load dashboard metrics</p>
        <p className="text-sm text-[#6B7280]">
          {error instanceof Error ? error.message : 'Unknown error occurred'}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Bookings"
        value={metrics?.totalBookings ?? 0}
        icon={<TrendingUp className="w-6 h-6" />}
        color="#2F6F4E"
        onClick={() => router.push('/operator/bookings')}
      />
      <StatCard
        title="Upcoming Treks"
        value={metrics?.upcomingTreksCount ?? 0}
        icon={<Hiking className="w-6 h-6" />}
        color="#0EA5E9"
        onClick={onUpcomingTreksClick}
      />
      <StatCard
        title="Revenue This Month"
        value={`₹${formatIndianNumber(metrics?.revenueThisMonth ?? 0)}`}
        icon={<AttachMoney className="w-6 h-6" />}
        color="#10B981"
        onClick={() => {}}
      />
      <StatCard
        title="Total Trekkers"
        value={metrics?.totalTrekkers ?? 0}
        icon={<PeopleAlt className="w-6 h-6" />}
        color="#F59E0B"
        onClick={() => router.push('/operator/bookings')}
      />
    </div>
  )
}
