'use client'

import { Button } from '@/app/components/ui/Button'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { getErrorMessage } from '@/app/lib/api/client'
import {
  useDepartureDetails,
  useDownloadDepartureExcel,
  useDownloadDeparturePdf,
} from '@/app/lib/hooks/offerings/useOfferings'
import { useUIStore } from '@/app/lib/store/ui.store'
import {
  ArrowBack,
  AttachMoney,
  CalendarMonth,
  CheckCircle,
  Download,
  EventSeat,
  Info,
  LocationOn,
  People,
  Schedule,
  Terrain,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'

export default function DepartureDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const offeringDateId = params.offeringDateId as string

  const [showFullDescription, setShowFullDescription] = useState(false)
  const [showAllHighlights, setShowAllHighlights] = useState(false)

  const {
    data: response,
    isLoading,
    error,
  } = useDepartureDetails(offeringDateId)

  const { mutateAsync: downloadDeparturePdf, isPending: isDownloadingPdf } =
    useDownloadDeparturePdf()
  const { mutateAsync: downloadDepartureExcel, isPending: isDownloadingExcel } =
    useDownloadDepartureExcel()
  const addToast = useUIStore(state => state.addToast)

  const departure = response?.data

  // Limit description to 70 words
  const truncateDescription = (text: string, wordLimit: number) => {
    const words = text.split(' ')
    if (words.length <= wordLimit) return text
    return words.slice(0, wordLimit).join(' ') + '...'
  }

  const descriptionWordCount =
    departure?.trekDescription?.split(' ').length || 0
  const displayDescription = showFullDescription
    ? departure?.trekDescription
    : truncateDescription(departure?.trekDescription || '', 70)

  const displayHighlights = showAllHighlights
    ? departure?.trekHighlights || []
    : (departure?.trekHighlights || []).slice(0, 3)

  const handleDownloadPDF = async () => {
    try {
      const { blob, filename } = await downloadDeparturePdf(offeringDateId)
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (downloadError) {
      addToast({
        message: getErrorMessage(downloadError),
        variant: 'error',
      })
    }
  }

  const handleDownloadExcel = async () => {
    try {
      const { blob, filename } = await downloadDepartureExcel(offeringDateId)
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (downloadError) {
      addToast({
        message: getErrorMessage(downloadError),
        variant: 'error',
      })
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] via-white to-[#E6F2EC] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4" />
            <div className="h-12 bg-gray-200 rounded w-1/2" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-64 bg-gray-200 rounded-2xl" />
                <div className="h-96 bg-gray-200 rounded-2xl" />
              </div>
              <div className="space-y-6">
                <div className="h-48 bg-gray-200 rounded-2xl" />
                <div className="h-32 bg-gray-200 rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !departure) {
    return (
      <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] via-white to-[#E6F2EC] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="mb-6"
          >
            <ArrowBack className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="rounded-2xl bg-white border border-[#E5E7EB] p-12 text-center">
            <p className="text-[#DC2626] mb-2">
              Failed to load departure details
            </p>
            <p className="text-sm text-[#6B7280]">
              {error instanceof Error
                ? error.message
                : 'Unknown error occurred'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  const occupancyPercentage =
    (departure.bookedSeats / departure.totalSeats) * 100
  const departureDate = new Date(departure.departureDate)

  // Table columns for bookings
  const bookingColumns: DataTableColumn<(typeof departure.bookings)[0]>[] = [
    {
      id: 'travellerName',
      label: 'Traveller',
      render: booking => (
        <div>
          <p className="font-semibold text-[#1C1E1A]">
            {booking.travellerName}
          </p>
          <p className="text-xs text-[#6B7280]">{booking.travellerEmail}</p>
        </div>
      ),
    },
    {
      id: 'travellerContact',
      label: 'Contact',
      render: booking => (
        <span className="text-sm text-[#6B7280]">
          {booking.travellerContact}
        </span>
      ),
    },
    {
      id: 'headcount',
      label: 'Group Size',
      render: booking => (
        <div className="flex items-center gap-1.5">
          <People className="w-4 h-4 text-[#6B7280]" />
          <span className="font-semibold text-[#1C1E1A]">
            {booking.headcount}
          </span>
        </div>
      ),
    },
    {
      id: 'amount',
      label: 'Amount',
      render: booking => (
        <span className="font-semibold text-[#2F6F4E]">
          ₹{booking.amount.toLocaleString('en-IN')}
        </span>
      ),
    },
    {
      id: 'createdAt',
      label: 'Booked On',
      render: booking => (
        <span className="text-sm text-[#6B7280]">
          {new Date(booking.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] via-white to-[#E6F2EC] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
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
            Back to Upcoming Treks
          </Button>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
                <p className="text-sm font-semibold text-[#2F6F4E]">
                  Departure Details
                </p>
              </div>
              <h1 className="text-4xl font-bold text-[#1C1E1A] mb-2">
                {departure.trekTitle}
              </h1>
              <div className="flex items-center gap-2 text-[#6B7280]">
                <LocationOn className="w-5 h-5" />
                <span className="text-lg">{departure.trekLocation}</span>
              </div>
            </div>

            <div className="flex gap-2 shrink-0">
              <Button
                onClick={handleDownloadExcel}
                variant="outline"
                disabled={isDownloadingExcel}
              >
                <Download className="w-4 h-4 mr-2" />
                {isDownloadingExcel ? 'Downloading...' : 'Download Excel'}
              </Button>
              <Button onClick={handleDownloadPDF} disabled={isDownloadingPdf}>
                <Download className="w-4 h-4 mr-2" />
                {isDownloadingPdf ? 'Downloading...' : 'Download PDF'}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Departure Overview */}
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-6">
              <h2 className="text-xl font-bold text-[#1C1E1A]">
                Departure Overview
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <CalendarMonth className="w-4 h-4" />
                    Departure Date
                  </div>
                  <p className="text-xl font-bold text-[#1C1E1A]">
                    {departureDate.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Schedule className="w-4 h-4" />
                    Duration
                  </div>
                  <p className="text-xl font-bold text-[#1C1E1A]">
                    {departure.trekDuration}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <Terrain className="w-4 h-4" />
                    Difficulty
                  </div>
                  <p className="text-xl font-bold text-[#1C1E1A] capitalize">
                    {departure.trekDifficulty}
                  </p>
                </div>
              </div>

              {/* Capacity Bar */}
              <div className="space-y-3 pt-4 border-t border-[#E5E7EB]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#6B7280]">
                    Seat Occupancy
                  </span>
                  <span className="text-2xl font-bold text-[#2F6F4E]">
                    {departure.bookedSeats}/{departure.totalSeats}
                  </span>
                </div>
                <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${occupancyPercentage}%` }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className={`h-full rounded-full ${
                      occupancyPercentage >= 90
                        ? 'bg-linear-to-r from-[#DC2626] to-[#EF4444]'
                        : occupancyPercentage >= 70
                          ? 'bg-linear-to-r from-[#F59E0B] to-[#FBBF24]'
                          : 'bg-linear-to-r from-[#2F6F4E] to-[#4CAF50]'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-[#6B7280]">
                  <span>{Math.round(occupancyPercentage)}% filled</span>
                  <span>{departure.availableSeats} seats available</span>
                </div>
              </div>
            </div>

            {/* Trek Information */}
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-4">
              <h2 className="text-xl font-bold text-[#1C1E1A]">
                Trek Information
              </h2>

              <div>
                <p className="text-[#6B7280] leading-relaxed">
                  {displayDescription}
                </p>
                {descriptionWordCount > 70 && (
                  <button
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="mt-2 text-[#2F6F4E] font-medium text-sm hover:underline"
                  >
                    {showFullDescription ? 'Show less' : 'Show more'}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E7EB]">
                <div>
                  <p className="text-sm text-[#6B7280] mb-2">Altitude</p>
                  <p className="text-lg font-semibold text-[#1C1E1A]">
                    {departure.trekAltitude.toLocaleString()} meters
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280] mb-2">Best Seasons</p>
                  <div className="flex flex-wrap gap-2">
                    {departure.trekBestSeasons.map((season, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-green-50 text-[#2F6F4E] text-sm font-medium rounded-full border border-green-100"
                      >
                        {season}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {departure.trekHighlights.length > 0 && (
                <div className="pt-4 border-t border-[#E5E7EB]">
                  <p className="text-sm text-[#6B7280] mb-3">Highlights</p>
                  <ul className="space-y-2">
                    {displayHighlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-[#2F6F4E] shrink-0 mt-0.5" />
                        <span className="text-[#1C1E1A]">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  {departure.trekHighlights.length > 3 && (
                    <button
                      onClick={() => setShowAllHighlights(!showAllHighlights)}
                      className="mt-3 text-[#2F6F4E] font-medium text-sm hover:underline"
                    >
                      {showAllHighlights
                        ? 'Show less'
                        : `Show ${departure.trekHighlights.length - 3} more`}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Bookings Table */}
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#1C1E1A]">
                  Bookings ({departure.bookings.length})
                </h2>
                <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                  <People className="w-4 h-4" />
                  {departure.totalHeadcount} total trekkers
                </div>
              </div>

              {departure.bookings.length > 0 ? (
                <DataTable
                  columns={bookingColumns}
                  rows={departure.bookings}
                  paginated
                  initialRowsPerPage={10}
                  rowsPerPageOptions={[5, 10, 25]}
                  emptyMessage="No bookings found"
                  onRowClick={booking =>
                    router.push(`/operator/bookings/${booking.id}`)
                  }
                />
              ) : (
                <div className="text-center py-12 text-[#6B7280]">
                  <EventSeat className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No bookings yet for this departure</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column - Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Revenue Stats */}
            <div className="rounded-2xl bg-linear-to-br from-green-50 to-emerald-50 border border-green-100 p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm text-[#2F6F4E]">
                <AttachMoney className="w-4 h-4" />
                Revenue Summary
              </div>
              <div>
                <p className="text-sm text-[#6B7280] mb-1">Total Revenue</p>
                <p className="text-4xl font-bold text-[#2F6F4E]">
                  ₹{departure.totalRevenue.toLocaleString('en-IN')}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-green-200">
                <div>
                  <p className="text-xs text-[#6B7280] mb-1">Price/Person</p>
                  <p className="text-lg font-bold text-[#1C1E1A]">
                    ₹{departure.price.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280] mb-1">Bookings</p>
                  <p className="text-lg font-bold text-[#1C1E1A]">
                    {departure.bookings.length}
                  </p>
                </div>
              </div>
            </div>

            {/* Offering Details */}
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Offering Details
              </h3>

              <div className="space-y-3">
                <div>
                  <p className="text-sm text-[#6B7280] mb-1">Stay Type</p>
                  <p className="font-semibold text-[#1C1E1A]">
                    {departure.stayType || 'Not specified'}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[#6B7280] mb-1">Group Size</p>
                  <p className="font-semibold text-[#1C1E1A]">
                    {departure.groupSizeMin} - {departure.groupSizeMax} people
                  </p>
                </div>

                <div>
                  <p className="text-sm text-[#6B7280] mb-2">Inclusions</p>
                  <ul className="space-y-1.5">
                    {departure.inclusions.slice(0, 5).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-[#1C1E1A]"
                      >
                        <CheckCircle className="w-4 h-4 text-[#2F6F4E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                    {departure.inclusions.length > 5 && (
                      <li className="text-sm text-[#6B7280] pl-6">
                        +{departure.inclusions.length - 5} more
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                <Info className="w-4 h-4" />
                Status Information
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm text-[#6B7280] mb-2">Offering Status</p>
                  <span
                    className={`inline-flex px-3 py-1.5 rounded-full text-sm font-semibold ${
                      departure.offeringStatus === 'active'
                        ? 'bg-green-100 text-green-700'
                        : departure.offeringStatus === 'paused'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {departure.offeringStatus.charAt(0).toUpperCase() +
                      departure.offeringStatus.slice(1)}
                  </span>
                </div>

                <div>
                  <p className="text-sm text-[#6B7280] mb-2">Availability</p>
                  <span
                    className={`inline-flex px-3 py-1.5 rounded-full text-sm font-semibold ${
                      departure.isAvailable
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {departure.isAvailable ? 'Available' : 'Fully Booked'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
