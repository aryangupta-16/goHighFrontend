'use client'

import { useMemo, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  TrendingUp,
  AttachMoney,
  PeopleAlt,
  RateReview,
  ArrowForward,
  AccessTime,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import { Button } from '@/app/components/ui/Button'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import {
  useOperatorDashboard,
  useOperatorDashboardMetrics,
  useOperatorUpcomingTreks,
} from '@/app/lib/hooks/operators/useOperators'

type TopTrekRow = {
  trekTitle: string
  bookingCount: number
  revenue: number
}

type UpcomingDeparture = {
  offeringDateId: string
  trekName: string
  location: string
  departureDate: string
  duration: string
  seatsFilled: number
  maxCapacity: number
}

function AnimatedCounter({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''))
    if (isNaN(numericValue)) {
      setDisplayValue(value)
      return
    }

    let start = 0
    const duration = 1500
    const increment = numericValue / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= numericValue) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        const formatted = value.includes('₹')
          ? `₹${Math.floor(start).toLocaleString()}`
          : Math.floor(start).toString()
        setDisplayValue(formatted)
      }
    }, 16)

    return () => clearInterval(timer)
  }, [value])

  return <span>{displayValue}</span>
}

function Sparkline() {
  const path = useMemo(() => {
    // Placeholder points for sparkline - can be enhanced with actual data later
    const sparklinePoints = [40, 52, 48, 60, 72, 68, 80, 75, 90]
    const max = Math.max(...sparklinePoints)
    const min = Math.min(...sparklinePoints)
    const range = max - min || 1
    const width = 200
    const height = 60
    return sparklinePoints
      .map((v, i) => {
        const x = (i / (sparklinePoints.length - 1)) * width
        const y = height - ((v - min) / range) * height
        return `${i === 0 ? 'M' : 'L'}${x},${y}`
      })
      .join(' ')
  }, [])

  return (
    <svg viewBox="0 0 200 60" className="w-full h-16" role="presentation">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2F6F4E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2F6F4E" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L200,60 L0,60 Z`} fill="url(#spark)" stroke="none" />
      <path
        d={path}
        fill="none"
        stroke="#2F6F4E"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </svg>
  )
}

function RevenueBars({ topTreks }: { topTreks: TopTrekRow[] }) {
  if (!topTreks || topTreks.length === 0) {
    return (
      <div className="text-sm text-[#6B7280] text-center py-4">
        No revenue data available
      </div>
    )
  }

  const totalRevenue = topTreks.reduce((sum, t) => sum + t.revenue, 0)

  return (
    <div className="space-y-3">
      {topTreks.slice(0, 5).map(trek => {
        const percentage =
          totalRevenue > 0
            ? ((trek.revenue / totalRevenue) * 100).toFixed(1)
            : 0
        return (
          <div key={trek.trekTitle} className="space-y-1">
            <div className="flex justify-between text-sm text-[#4B5563]">
              <span className="truncate">{trek.trekTitle}</span>
              <span>{percentage}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2F6F4E] to-[#1f533a]"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function OperatorDashboard() {
  const router = useRouter()
  const { data: dashboard, isLoading, error } = useOperatorDashboard()
  const { data: metrics, isLoading: metricsLoading } =
    useOperatorDashboardMetrics()
  const { data: upcomingTreksData, isLoading: treksLoading } =
    useOperatorUpcomingTreks()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-[#2F6F4E] border-t-transparent rounded-full mx-auto"
          />
          <p className="text-[#6B7280] font-medium">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error || !dashboard) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md px-4">
          <p className="text-lg text-[#DC2626]">Failed to load dashboard</p>
          <p className="text-sm text-[#6B7280]">
            {error instanceof Error ? error.message : 'Please try again later'}
          </p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    )
  }

  const totalBookings = metrics?.totalBookings ?? 0
  const totalTrekkers = metrics?.totalTrekkers ?? 0
  const revenueThisMonth = metrics?.revenueThisMonth ?? 0
  const upcomingTreksCount = metrics?.upcomingTreksCount ?? 0
  const activeOfferings = dashboard.activeOfferings ?? 0
  const totalOfferings = dashboard.totalOfferings ?? 0
  const totalReviews = dashboard.totalReviews ?? 0
  const averageRating = dashboard.averageRating ?? 0
  const topTreks = dashboard.topTreks || []
  const upcomingDepartures = upcomingTreksData?.upcomingTreks || []

  const kpiCards = [
    {
      label: 'Total Bookings',
      value: metricsLoading ? '...' : totalBookings.toString(),
      trend: metricsLoading
        ? 'Loading...'
        : `${upcomingTreksCount} upcoming treks`,
      icon: PeopleAlt,
    },
    {
      label: 'Total Trekkers',
      value: metricsLoading ? '...' : totalTrekkers.toString(),
      trend: 'All-time trekkers',
      icon: PeopleAlt,
    },
    {
      label: 'Revenue This Month',
      value: metricsLoading ? '...' : `₹${revenueThisMonth.toLocaleString()}`,
      trend: 'Current month',
      icon: AttachMoney,
    },
    {
      label: 'Active Offerings',
      value: `${activeOfferings}/${totalOfferings}`,
      trend: `${totalOfferings} total offerings`,
      icon: TrendingUp,
    },
  ]

  const trekColumns: DataTableColumn<TopTrekRow>[] = [
    { id: 'trekTitle', label: 'Trek' },
    {
      id: 'bookingCount',
      label: 'Bookings',
      render: row => <span>{row.bookingCount}</span>,
    },
    {
      id: 'revenue',
      label: 'Revenue',
      render: row => (
        <span className="font-semibold text-[#2F6F4E]">
          ₹{row.revenue.toLocaleString()}
        </span>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              Operator Dashboard
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              Welcome back
            </h1>
            <p className="text-[#6B7280] mt-1">
              Track bookings, revenue, and keep your treks healthy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              className="px-6 py-3"
              onClick={() => router.push('/operator/treks/add')}
            >
              Add a Trek
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(47,111,78,0.12)] p-6 hover:shadow-[0_8px_48px_0_rgba(47,111,78,0.18)] transition-all duration-300"
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2F6F4E]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-medium text-[#6B7280]">
                    {card.label}
                  </p>
                  <div className="p-2 rounded-xl bg-gradient-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5 group-hover:scale-110 transition-transform duration-300">
                    <card.icon className="text-[#2F6F4E] w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-[#1C1E1A] mb-2">
                  <AnimatedCounter value={card.value} />
                </div>
                <p className="text-sm text-[#2F6F4E] font-medium flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {card.trend}
                </p>
              </div>

              {/* Decorative corner */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-gradient-to-br from-[#2F6F4E]/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-[#6B7280] font-medium">
                  Bookings trend
                </p>
                <h3 className="text-xl font-bold text-[#1C1E1A]">
                  Last 9 weeks
                </h3>
              </div>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
                className="inline-flex items-center gap-2 text-sm text-[#2F6F4E] bg-gradient-to-r from-[#E6F2EC] to-[#d4e8dd] px-4 py-2 rounded-full font-semibold shadow-sm"
              >
                <TrendingUp className="w-4 h-4" />
                +18%
              </motion.span>
            </div>
            <Sparkline />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-[#6B7280] font-medium">
                  Revenue split
                </p>
                <h3 className="text-xl font-bold text-[#1C1E1A]">Top treks</h3>
              </div>
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5">
                <AttachMoney className="text-[#2F6F4E]" />
              </div>
            </div>
            <RevenueBars topTreks={topTreks} />
          </motion.div>
        </div>

        {/* Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Top performing treks
              </h3>
              <Button
                variant="outline"
                className="px-4 py-2"
                onClick={() => router.push('/operator/treks-inventory')}
              >
                View all
              </Button>
            </div>
            {topTreks.length > 0 ? (
              <DataTable columns={trekColumns} rows={topTreks} dense />
            ) : (
              <div className="text-center py-8 text-[#6B7280]">
                <p>No trek data available</p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Upcoming departures
              </h3>
              <ArrowForward className="text-[#6B7280]" />
            </div>
            {treksLoading ? (
              <div className="text-center py-8">
                <div className="w-8 h-8 border-4 border-[#2F6F4E] border-t-transparent rounded-full mx-auto animate-spin" />
                <p className="text-sm text-[#6B7280] mt-2">Loading treks...</p>
              </div>
            ) : upcomingDepartures.length > 0 ? (
              <div className="space-y-3">
                {upcomingDepartures.map(dep => (
                  <div
                    key={dep.offeringDateId}
                    className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#1C1E1A] font-semibold truncate">
                          {dep.trekName}
                        </p>
                        <p className="text-xs text-[#6B7280]">{dep.location}</p>
                      </div>
                      <span className="text-sm font-semibold text-[#2F6F4E] whitespace-nowrap ml-2">
                        {dep.seatsFilled}/{dep.maxCapacity}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#6B7280]">
                      <p className="flex items-center gap-1">
                        <AccessTime fontSize="small" />
                        {new Date(dep.departureDate).toLocaleDateString(
                          'en-US',
                          {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          },
                        )}
                      </p>
                      <p>{dep.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#6B7280]">
                <p>No upcoming departures</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
