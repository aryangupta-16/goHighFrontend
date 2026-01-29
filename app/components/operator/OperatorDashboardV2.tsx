'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  Hiking,
  AttachMoney,
  PeopleAlt,
  CalendarMonth,
  LocationOn,
  Analytics as AnalyticsIcon,
  Schedule,
} from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'
import {
  useOperatorDashboardMetrics,
  useOperatorUpcomingTreks,
} from '@/app/lib/hooks/operators/useOperators'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color: string
  onClick?: () => void
}

function StatCard({ title, value, icon, color, onClick }: StatCardProps) {
  const formattedValue =
    typeof value === 'number' && value > 999
      ? value.toLocaleString('en-IN')
      : value

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl bg-white border border-[#E5E7EB] p-6 hover:shadow-xl transition-all duration-300 ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${color} 0%, transparent 100%)`,
        }}
      />

      {/* Icon background */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
          }}
        >
          <div style={{ color }}>{icon}</div>
        </div>
      </div>

      {/* Value */}
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-[#6B7280]">{title}</h3>
        <p className="text-3xl font-bold text-[#1C1E1A]">{formattedValue}</p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  )
}

interface DepartureCardProps {
  departure: {
    offeringDateId: string
    trekName: string
    location: string
    departureDate: string
    duration: string
    seatsFilled: number
    maxCapacity: number
  }
}

function DepartureCard({ departure }: DepartureCardProps) {
  const {
    trekName,
    location,
    departureDate,
    duration,
    seatsFilled,
    maxCapacity,
  } = departure

  const fillPercentage = (seatsFilled / maxCapacity) * 100

  // Determine status based on fill percentage
  const statusConfig =
    fillPercentage === 100
      ? {
          label: 'Full',
          color: '#DC2626',
          bg: '#FEE2E2',
        }
      : fillPercentage >= 75
        ? {
            label: 'Almost Full',
            color: '#10B981',
            bg: '#D1FAE5',
          }
        : fillPercentage >= 50
          ? {
              label: 'Filling Fast',
              color: '#F59E0B',
              bg: '#FEF3C7',
            }
          : fillPercentage >= 25
            ? {
                label: 'Filling',
                color: '#3B82F6',
                bg: '#DBEAFE',
              }
            : {
                label: 'Available',
                color: '#6B7280',
                bg: '#F3F4F6',
              }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#2F6F4E] transition-all duration-300 hover:shadow-lg"
    >
      {/* Status badge */}
      <div className="absolute top-4 right-4 z-10">
        <div
          className="px-3 py-1 rounded-full text-xs font-semibold"
          style={{
            backgroundColor: statusConfig.bg,
            color: statusConfig.color,
          }}
        >
          {statusConfig.label}
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-[#1C1E1A] pr-24 group-hover:text-[#2F6F4E] transition-colors">
            {trekName}
          </h3>
          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
            <LocationOn className="w-4 h-4" />
            {location}
          </div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E5E7EB]">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <CalendarMonth className="w-3.5 h-3.5" />
              Departure
            </div>
            <p className="text-sm font-semibold text-[#1C1E1A]">
              {new Date(departureDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <Schedule className="w-3.5 h-3.5" />
              Duration
            </div>
            <p className="text-sm font-semibold text-[#1C1E1A]">{duration}</p>
          </div>
        </div>

        {/* Seats progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Seats Filled</span>
            <span className="font-semibold text-[#1C1E1A]">
              {seatsFilled}/{maxCapacity}
            </span>
          </div>
          <div className="relative h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPercentage}%` }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                background:
                  fillPercentage === 100
                    ? 'linear-gradient(to right, #DC2626, #B91C1C)'
                    : fillPercentage >= 75
                      ? 'linear-gradient(to right, #10B981, #059669)'
                      : fillPercentage >= 50
                        ? 'linear-gradient(to right, #F59E0B, #D97706)'
                        : fillPercentage >= 25
                          ? 'linear-gradient(to right, #3B82F6, #2563EB)'
                          : 'linear-gradient(to right, #6B7280, #4B5563)',
              }}
              className="absolute top-0 left-0 h-full rounded-full"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button variant="outline" className="flex-1 text-sm">
            View Details
          </Button>
          <Button className="flex-1 text-sm">Manage Batch</Button>
        </div>
      </div>
    </motion.div>
  )
}

export default function OperatorDashboardV2() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'analytics' | 'departures'>(
    'departures',
  )

  const { data: metrics, isLoading, error } = useOperatorDashboardMetrics()
  const {
    data: upcomingTreksData,
    isLoading: treksLoading,
    error: treksError,
  } = useOperatorUpcomingTreks()

  const upcomingDepartures = upcomingTreksData?.upcomingTreks || []

  return (
    <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] via-white to-[#E6F2EC] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            <p className="text-sm font-semibold text-[#2F6F4E]">
              Operator Dashboard
            </p>
          </div>
          <h1 className="text-4xl font-bold text-[#1C1E1A]">
            Welcome Back! 👋
          </h1>
          <p className="text-[#6B7280] mt-1">
            Here's what's happening with your treks today.
          </p>
        </motion.div>

        {/* Stats Cards */}
        {isLoading ? (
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
        ) : error ? (
          <div className="rounded-2xl bg-white border border-[#E5E7EB] p-8 text-center">
            <p className="text-[#DC2626] mb-2">
              Failed to load dashboard metrics
            </p>
            <p className="text-sm text-[#6B7280]">
              {error instanceof Error
                ? error.message
                : 'Unknown error occurred'}
            </p>
          </div>
        ) : (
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
            />
            <StatCard
              title="Revenue This Month"
              value={`₹${((metrics?.revenueThisMonth ?? 0) / 1000).toFixed(0)}K`}
              icon={<AttachMoney className="w-6 h-6" />}
              color="#10B981"
              onClick={() => router.push('/operator/payouts')}
            />
            <StatCard
              title="Total Trekkers"
              value={metrics?.totalTrekkers ?? 0}
              icon={<PeopleAlt className="w-6 h-6" />}
              color="#F59E0B"
            />
          </div>
        )}

        {/* Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-sm"
        >
          {/* Tab Headers */}
          <div className="border-b border-[#E5E7EB] bg-linear-to-r from-[#F9FAFB] to-white">
            <div className="flex gap-1 p-2">
              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeTab === 'analytics'
                    ? 'bg-[#2F6F4E] text-white shadow-lg'
                    : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
              >
                <AnalyticsIcon className="w-5 h-5" />
                Analytics
              </button>
              <button
                onClick={() => setActiveTab('departures')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeTab === 'departures'
                    ? 'bg-[#2F6F4E] text-white shadow-lg'
                    : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
              >
                <CalendarMonth className="w-5 h-5" />
                Upcoming Departures
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'analytics' ? (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="text-center py-20"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-linear-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5 mb-4">
                  <AnalyticsIcon className="w-10 h-10 text-[#2F6F4E]" />
                </div>
                <h3 className="text-xl font-bold text-[#1C1E1A] mb-2">
                  Analytics Coming Soon
                </h3>
                <p className="text-[#6B7280] max-w-md mx-auto">
                  We're working on comprehensive analytics charts and insights
                  to help you track your trek performance, revenue trends, and
                  customer engagement metrics.
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Section header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#1C1E1A]">
                      Upcoming Departures
                    </h3>
                    <p className="text-sm text-[#6B7280] mt-1">
                      {treksLoading
                        ? 'Loading...'
                        : `${upcomingDepartures.length} scheduled departures`}
                    </p>
                  </div>
                  <Button variant="outline">View All</Button>
                </div>

                {/* Departures grid */}
                {treksLoading ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map(i => (
                      <div
                        key={i}
                        className="rounded-2xl bg-white border border-[#E5E7EB] p-6 h-64 animate-pulse"
                      >
                        <div className="space-y-4">
                          <div className="h-6 bg-gray-200 rounded w-3/4" />
                          <div className="h-4 bg-gray-200 rounded w-1/2" />
                          <div className="h-20 bg-gray-200 rounded" />
                          <div className="h-2 bg-gray-200 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : treksError ? (
                  <div className="text-center py-12">
                    <p className="text-[#DC2626] mb-2">
                      Failed to load upcoming treks
                    </p>
                    <p className="text-sm text-[#6B7280]">
                      {treksError instanceof Error
                        ? treksError.message
                        : 'Unknown error occurred'}
                    </p>
                  </div>
                ) : upcomingDepartures.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5 mb-4">
                      <CalendarMonth className="w-8 h-8 text-[#2F6F4E]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1C1E1A] mb-2">
                      No Upcoming Departures
                    </h3>
                    <p className="text-[#6B7280] max-w-md mx-auto">
                      You don't have any scheduled departures at the moment.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {upcomingDepartures.map((departure, index) => (
                      <motion.div
                        key={departure.offeringDateId}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <DepartureCard departure={departure} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
