'use client'

import React from 'react'
import {
  TrendingUp,
  AttachMoney,
  PeopleAlt,
  Terrain,
  BookOnline,
  RateReview,
  Payment,
} from '@mui/icons-material'
import { useAdminDashboard } from '@/app/lib/hooks'

interface KPICardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ReactNode
  trend?: string
}

function KPICard({ title, value, subtitle, icon, trend }: KPICardProps) {
  return (
    <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#6B7280]">{title}</p>
          <p className="mt-2 text-3xl font-bold text-[#1C1E1A]">{value}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-[#6B7280]">{subtitle}</p>
          )}
          {trend && (
            <p className="mt-2 text-xs font-medium text-[#10B981]">↑ {trend}</p>
          )}
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F0FDF4]">
          <div className="text-[#2F6F4E]">{icon}</div>
        </div>
      </div>
    </div>
  )
}

export function DashboardMetrics() {
  const { data: dashboard, isLoading, error } = useAdminDashboard()

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-lg bg-[#E5E7EB]" />
        ))}
      </div>
    )
  }

  if (error || !dashboard) {
    return (
      <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
        Failed to load dashboard metrics
      </div>
    )
  }

  const cards = [
    {
      title: 'Total Users',
      value: dashboard.totalUsers,
      subtitle: `${dashboard.activeUsers} active`,
      icon: <PeopleAlt className="h-6 w-6" />,
    },
    {
      title: 'Total Operators',
      value: dashboard.totalOperators,
      subtitle: `${dashboard.approvedOperators} approved`,
      icon: <Terrain className="h-6 w-6" />,
    },
    {
      title: 'Total Treks',
      value: dashboard.totalTreks,
      subtitle: `${dashboard.approvedTreks} approved`,
      icon: <Terrain className="h-6 w-6" />,
    },
    {
      title: 'Total Bookings',
      value: dashboard.totalBookings,
      subtitle: `${dashboard.completedBookings} completed`,
      icon: <BookOnline className="h-6 w-6" />,
    },
    {
      title: 'Monthly Revenue',
      value: `₹${dashboard.monthlyRevenue.toLocaleString()}`,
      subtitle: 'This month',
      icon: <AttachMoney className="h-6 w-6" />,
    },
    {
      title: 'Total Reviews',
      value: dashboard.totalReviews,
      subtitle: `${dashboard.averageRating.toFixed(1)} avg rating`,
      icon: <RateReview className="h-6 w-6" />,
    },
    {
      title: 'Pending Payouts',
      value: dashboard.pendingPayouts,
      subtitle: `${dashboard.totalPayoutsProcessed} processed`,
      icon: <Payment className="h-6 w-6" />,
    },
    {
      title: 'Yearly Revenue',
      value: `₹${dashboard.yearlyRevenue.toLocaleString()}`,
      subtitle: 'This year',
      icon: <TrendingUp className="h-6 w-6" />,
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {cards.map(card => (
        <KPICard
          key={card.title}
          title={card.title}
          value={card.value}
          subtitle={card.subtitle}
          icon={card.icon}
        />
      ))}
    </div>
  )
}

export default DashboardMetrics
