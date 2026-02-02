'use client'

import { OperatorOnboardingGuard } from '@/app/lib/guards'
import {
  BookingsFilters,
  type BookingsFilterState,
} from '@/app/components/operator/bookings/BookingsFilters'
import { Button } from '@/app/components/ui/Button'
import { SkeletonTable } from '@/app/components/ui/SkeletonCard'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import type { BookingResponseDto } from '@/app/lib/api/types'
import { useOperatorBookings } from '@/app/lib/hooks/bookings/useBookings'
import { useMyOfferings } from '@/app/lib/hooks/offerings/useOfferings'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useCallback, useMemo, useState, useEffect } from 'react'
import { trackBookingsViewed } from '@/app/lib/utils/analytics'

export default function BookingsPage() {
  return (
    <OperatorOnboardingGuard>
      <BookingsContent />
    </OperatorOnboardingGuard>
  )
}

function BookingsContent() {
  const router = useRouter()
  const [filters, setFilters] = useState<BookingsFilterState>({
    search: '',
    trekId: '',
    startDate: '',
    endDate: '',
  })

  // Track bookings viewed
  useEffect(() => {
    trackBookingsViewed()
  }, [])

  // Stabilize the setFilters callback
  const handleFiltersChange = useCallback((newFilters: BookingsFilterState) => {
    setFilters(newFilters)
  }, [])

  // Fetch bookings with filters
  const {
    data: bookings = [],
    isLoading,
    error,
  } = useOperatorBookings({
    travellerName: filters.search,
    trekName: filters.search,
    trekId: filters.trekId || undefined,
    startDate: filters.startDate || undefined,
    endDate: filters.endDate || undefined,
  })

  // Fetch operator's offerings to get trek list for filter
  const { data: offeringsResponse, isLoading: isLoadingOfferings } =
    useMyOfferings()

  // Memoize offerings to keep reference stable
  const offerings = useMemo(() => {
    // Keep previous value if loading, to prevent filter re-renders
    return offeringsResponse ? offeringsResponse : []
  }, [offeringsResponse])

  const memoizedFilters = useMemo(
    () => (
      <BookingsFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        offerings={offerings}
        isLoadingOfferings={isLoadingOfferings}
      />
    ),
    [filters, offerings, handleFiltersChange],
  )

  const handleBookingClick = (bookingId: string) => {
    router.push(`/operator/bookings/${bookingId}`)
  }

  const bookingColumns: DataTableColumn<BookingResponseDto>[] = useMemo(
    () => [
      {
        id: 'bookingNumber',
        label: 'Booking ID',
        render: row => (
          <span className="text-sm font-semibold text-[#2F6F4E]">
            #{row.bookingNumber}
          </span>
        ),
      },
      {
        id: 'trekTitle',
        label: 'Trek Name',
        render: row => <span className="font-medium">{row.trekTitle}</span>,
      },
      {
        id: 'travellerName',
        label: 'Traveller Name',
        render: row => <span>{row.travellerName}</span>,
      },
      {
        id: 'departureDate',
        label: 'Departure Date',
        render: row =>
          row.departureDate
            ? new Date(row.departureDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
            : 'N/A',
      },
      {
        id: 'headcount',
        label: 'Travelers',
        render: row => (
          <span className="font-semibold text-[#2F6F4E]">{row.headcount}</span>
        ),
      },
      {
        id: 'amount',
        label: 'Amount',
        render: row => (
          <span className="font-semibold text-[#1C1E1A]">
            ₹{row.amount ? row.amount.toLocaleString('en-IN') : '0'}
          </span>
        ),
      },
      {
        id: 'createdAt',
        label: 'Booked On',
        render: row =>
          new Date(row.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
      },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E] animate-pulse" />
              <p className="text-sm font-semibold text-[#2F6F4E]">
                Bookings Management
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#1C1E1A]">
              Your Bookings
            </h1>
            <p className="text-[#6B7280] mt-2 text-lg">
              Track and manage all your trek bookings.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              onClick={() => router.push('/operator/bookings/manual')}
              variant="gradient"
              className="whitespace-nowrap"
            >
              Create Manual Booking
            </Button>
          </motion.div>
        </motion.div>

        {/* Filters and Table Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#1C1E1A]">All Bookings</h3>
            <span className="text-sm text-[#6B7280]">
              {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}
            </span>
          </div>

          <div className="mb-4 pb-4 border-b border-[#E5E7EB]">
            {memoizedFilters}
          </div>

          {isLoading ? (
            <SkeletonTable rows={5} />
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-lg text-[#DC2626]">Failed to load bookings</p>
              <p className="text-sm text-[#6B7280] mt-2">
                {error instanceof Error
                  ? error.message
                  : 'Please try again later'}
              </p>
              <Button className="mt-4" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          ) : (
            <DataTable
              columns={bookingColumns}
              rows={bookings}
              paginated
              rowsPerPageOptions={[5, 10, 25]}
              initialRowsPerPage={10}
              emptyMessage="No bookings found"
              onRowClick={row => handleBookingClick(row.id)}
            />
          )}
        </motion.div>
      </div>
    </div>
  )
}
