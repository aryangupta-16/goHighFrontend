'use client'

import { Button } from '@/app/components/ui/Button'
import { useOperatorUpcomingTreks } from '@/app/lib/hooks/operators/useOperators'
import { CalendarMonth } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { DepartureCard } from './DepartureCard'

export function UpcomingDeparturesSection() {
  const router = useRouter()
  const {
    data: upcomingTreksData,
    isLoading: treksLoading,
    error: treksError,
  } = useOperatorUpcomingTreks(6)

  const upcomingDepartures = upcomingTreksData?.upcomingTreks || []

  return (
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
              : `${upcomingDepartures.length} scheduled departures in the upcoming month`}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => router.push('/operator/upcoming-departures')}
        >
          View All
        </Button>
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
          <p className="text-[#DC2626] mb-2">Failed to load upcoming treks</p>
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
            You don't have any scheduled departures in the upcoming month at the
            moment.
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
  )
}
