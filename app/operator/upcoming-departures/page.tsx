'use client'

import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { motion } from 'framer-motion'
import { CalendarMonth, ArrowBack } from '@mui/icons-material'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Button } from '@/app/components/ui/Button'
import { DepartureCard } from '@/app/components/operator/DepartureCard'
import { useOperatorUpcomingTreks } from '@/app/lib/hooks/operators/useOperators'
import { trackUpcomingDeparturesViewed } from '@/app/lib/utils/analytics'

export default function UpcomingTreksPage() {
  return (
    <OperatorOnboardingGuard>
      <UpcomingTreksContent />
    </OperatorOnboardingGuard>
  )
}

function UpcomingTreksContent() {
  const router = useRouter()
  const {
    data: upcomingTreksData,
    isLoading: treksLoading,
    error: treksError,
  } = useOperatorUpcomingTreks()

  // Track upcoming departures viewed
  useEffect(() => {
    trackUpcomingDeparturesViewed()
  }, [])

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
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowBack className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            <p className="text-sm font-semibold text-[#2F6F4E]">
              Upcoming Treks
            </p>
          </div>
          <h1 className="text-4xl font-bold text-[#1C1E1A]">
            All Upcoming Departures
          </h1>
          <p className="text-[#6B7280] mt-1">
            {treksLoading
              ? 'Loading...'
              : `${upcomingDepartures.length} scheduled departures`}
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {treksLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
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
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-12 text-center">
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
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-12 text-center">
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
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {upcomingDepartures.map((departure, index) => (
                <motion.div
                  key={departure.offeringDateId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <DepartureCard departure={departure} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
