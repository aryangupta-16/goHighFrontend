'use client'

import { useMyBookings } from '@/app/lib/hooks/bookings/useBookings'
import { useCancelBooking } from '@/app/lib/hooks/bookings/useBookings'
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ConfirmModal } from '@/app/components/common/ConfirmModal'
import { useUIStore } from '@/app/lib/store'
import { SkeletonCard } from '@/app/components/ui/SkeletonCard'
import { EmptyState } from '@/app/components/ui/EmptyState'
import {
  CalendarMonth,
  People,
  ConfirmationNumber,
  Visibility,
  Cancel,
} from '@mui/icons-material'

type FilterType = 'all' | 'upcoming' | 'completed' | 'cancelled'

export default function TravellerBookingsPage() {
  const router = useRouter()
  const { data: bookings, isLoading } = useMyBookings()
  const cancelBooking = useCancelBooking()
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')
  const addToast = useUIStore(state => state.addToast)

  const filteredBookings = useMemo(() => {
    if (!bookings) return []
    // Add filter logic based on activeFilter
    // For now, return all bookings
    return bookings
  }, [bookings, activeFilter])

  const handleCancelBooking = async (id: string) => {
    try {
      await cancelBooking.mutateAsync(id)
      addToast({
        message: 'Booking cancelled successfully',
        variant: 'success',
      })
      setCancellingId(null)
    } catch (error) {
      addToast({ message: 'Failed to cancel booking', variant: 'error' })
    }
  }

  const handleBookingClick = (bookingId: string, e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) {
      e.stopPropagation()
      return
    }
    router.push(`/traveller/bookings/${bookingId}`)
  }

  const filters: { type: FilterType; label: string; count?: number }[] = [
    { type: 'all', label: 'All Bookings', count: bookings?.length },
    { type: 'upcoming', label: 'Upcoming' },
    { type: 'completed', label: 'Completed' },
    { type: 'cancelled', label: 'Cancelled' },
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-8">
            <div className="h-10 w-48 bg-gray-200 rounded-lg mb-3 animate-pulse" />
            <div className="h-6 w-64 bg-gray-200 rounded-lg animate-pulse" />
          </div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <SkeletonCard key={i} variant="wide" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5] py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E] animate-pulse" />
            <span className="text-sm font-semibold text-[#2F6F4E]">
              My Bookings
            </span>
          </div>
          <h1 className="text-5xl font-bold text-[#1C1E1A] mb-3">
            Your Adventures
          </h1>
          <p className="text-lg text-gray-600">
            View and manage your trek bookings
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 flex gap-2 overflow-x-auto pb-2"
        >
          {filters.map(filter => (
            <motion.button
              key={filter.type}
              onClick={() => setActiveFilter(filter.type)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`px-6 py-3 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 ${
                activeFilter === filter.type
                  ? 'bg-gradient-to-r from-[#2F6F4E] to-[#265940] text-white shadow-lg shadow-[#2F6F4E]/30'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              {filter.label}
              {filter.count !== undefined && (
                <span
                  className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeFilter === filter.type ? 'bg-white/20' : 'bg-gray-100'
                  }`}
                >
                  {filter.count}
                </span>
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Bookings List */}
        {filteredBookings && filteredBookings.length > 0 ? (
          <AnimatePresence mode="popLayout">
            <div className="space-y-5">
              {filteredBookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  onClick={e => handleBookingClick(booking.id, e)}
                  whileHover={{ y: -4 }}
                  className="group relative bg-white rounded-3xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#2F6F4E]/20 overflow-hidden"
                >
                  {/* Gradient Border Effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#2F6F4E]/10 via-transparent to-[#2F6F4E]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
                    <div className="flex-1 min-w-0 space-y-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[#1C1E1A] mb-2 group-hover:text-[#2F6F4E] transition-colors">
                          {booking.trekTitle}
                        </h3>
                        <p className="text-gray-600 font-medium">
                          {booking.operatorName}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-gradient-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5">
                            <CalendarMonth className="text-[#2F6F4E] w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs text-gray-500 block">
                              Departure
                            </span>
                            <span className="font-bold text-[#1C1E1A] text-sm">
                              {booking.departureDate
                                ? new Date(
                                    booking.departureDate,
                                  ).toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                  })
                                : 'TBD'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5">
                            <People className="text-blue-600 w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs text-gray-500 block">
                              Travellers
                            </span>
                            <span className="font-bold text-[#1C1E1A] text-sm">
                              {booking.headcount}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5">
                            <ConfirmationNumber className="text-purple-600 w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs text-gray-500 block">
                              Booking #
                            </span>
                            <span className="font-bold text-[#2F6F4E] text-sm">
                              {booking.bookingNumber}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-gradient-to-br from-orange-500/10 to-orange-500/5">
                            <CalendarMonth className="text-orange-600 w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs text-gray-500 block">
                              Booked On
                            </span>
                            <span className="font-bold text-[#1C1E1A] text-sm">
                              {new Date(booking.createdAt).toLocaleDateString(
                                'en-IN',
                                {
                                  day: 'numeric',
                                  month: 'short',
                                },
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      {booking.amount && (
                        <div className="pt-4 border-t border-gray-100">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                              Total Amount
                            </span>
                            <span className="text-2xl font-bold text-[#2F6F4E]">
                              ₹{booking.amount.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Remove the extra closing div that was here */}
                    <div className="hidden">
                      {/* Actions */}
                      <div className="flex flex-col gap-2 min-w-[140px]">
                        <Link href={`/treks/${booking.trekId}`}>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full px-5 py-2.5 bg-gradient-to-r from-[#2F6F4E] to-[#265940] text-white rounded-xl hover:shadow-lg transition-all font-semibold text-sm flex items-center justify-center gap-2"
                          >
                            <Visibility className="w-4 h-4" />
                            View Trek
                          </motion.button>
                        </Link>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setCancellingId(booking.id)}
                          className="w-full px-5 py-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-semibold text-sm flex items-center justify-center gap-2"
                        >
                          <Cancel className="w-4 h-4" />
                          Cancel
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-xl p-12"
          >
            <EmptyState
              icon={
                <svg
                  className="w-24 h-24"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              }
              title="No bookings yet"
              description="Start your adventure by booking a trek! Explore our collection of amazing treks and find your next journey."
              actionLabel="Browse Treks"
              onAction={() => router.push('/treks')}
            />
          </motion.div>
        )}
      </div>

      {/* Cancel Confirmation Modal */}
      <ConfirmModal
        open={!!cancellingId}
        onClose={() => setCancellingId(null)}
        onConfirm={() => cancellingId && handleCancelBooking(cancellingId)}
        title="Cancel Booking"
        description="Are you sure you want to cancel this booking? This action cannot be undone."
        confirmLabel="Cancel Booking"
        cancelLabel="Keep Booking"
      />
    </div>
  )
}
