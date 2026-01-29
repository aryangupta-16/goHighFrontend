'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/app/components/ui/Button'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { SkeletonTable } from '@/app/components/ui/SkeletonCard'
import { useOperatorBookings } from '@/app/lib/hooks/bookings/useBookings'
import type { BookingResponseDto } from '@/app/lib/api/types'

export default function BookingsPage() {
  const router = useRouter()
  const { data: bookings = [], isLoading, error } = useOperatorBookings()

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

        {/* Bookings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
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
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#1C1E1A]">
                  All Bookings
                </h3>
                <span className="text-sm text-[#6B7280]">
                  {bookings.length}{' '}
                  {bookings.length === 1 ? 'booking' : 'bookings'}
                </span>
              </div>
              <DataTable
                columns={bookingColumns}
                rows={bookings}
                paginated
                rowsPerPageOptions={[5, 10, 25]}
                initialRowsPerPage={10}
                emptyMessage="No bookings found"
                onRowClick={row => handleBookingClick(row.id)}
              />
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}
