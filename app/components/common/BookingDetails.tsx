'use client'

import { Button } from '@/app/components/ui/Button'
import type { BookingResponseDto } from '@/app/lib/api/types/booking'
import {
  ArrowBack,
  CalendarMonth,
  Mail,
  People,
  Phone,
} from '@mui/icons-material'
import { useRouter } from 'next/navigation'

interface BookingDetailsProps {
  booking: BookingResponseDto
}

export function BookingDetails({ booking }: BookingDetailsProps) {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Back Button */}
        <div className="mb-8">
          <Button
            variant="outline"
            className="mb-6 flex items-center gap-2"
            onClick={() => router.back()}
          >
            <ArrowBack className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-[#1C1E1A]">Booking Details</h1>
          <p className="text-[#6B7280] mt-2">
            Booking #{booking.bookingNumber}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Booking Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trek Information Card */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-[#1C1E1A]">
                {booking.trekTitle}
              </h2>
            </div>

            {/* Traveller Information Card */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-4">
                Traveller Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-[#6B7280] block">Name</label>
                  <p className="text-lg font-semibold text-[#1C1E1A]">
                    {booking.travellerName}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-[#6B7280] flex items-center gap-2 mb-2">
                      <Mail className="w-4 h-4" /> Email
                    </label>
                    <p className="text-[#1C1E1A]">{booking.travellerEmail}</p>
                  </div>
                  <div>
                    <label className="text-sm text-[#6B7280] flex items-center gap-2 mb-2">
                      <Phone className="w-4 h-4" /> Contact
                    </label>
                    <p className="text-[#1C1E1A]">{booking.travellerContact}</p>
                  </div>
                </div>
                {booking.emergencyContactName && (
                  <div className="border-t border-[#E5E7EB] pt-4 mt-4">
                    <label className="text-sm font-medium text-[#6B7280] block mb-3">
                      Emergency Contact
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-[#6B7280]">Name</label>
                        <p className="text-[#1C1E1A]">
                          {booking.emergencyContactName}
                        </p>
                      </div>
                      <div>
                        <label className="text-xs text-[#6B7280]">Number</label>
                        <p className="text-[#1C1E1A]">
                          {booking.emergencyContactNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Booking Details Card */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-4">
                Booking Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-[#6B7280] flex items-center gap-2 mb-2">
                    <People className="w-4 h-4" /> Group Size
                  </label>
                  <p className="text-2xl font-bold text-[#2F6F4E]">
                    {booking.headcount} person
                    {booking.headcount !== 1 ? 's' : ''}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-[#6B7280] flex items-center gap-2 mb-2">
                    <CalendarMonth className="w-4 h-4" /> Departure Date
                  </label>
                  <p className="text-2xl font-bold text-[#1C1E1A]">
                    {booking.departureDate
                      ? new Date(booking.departureDate).toLocaleDateString(
                          'en-IN',
                          {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          },
                        )
                      : 'TBD'}
                  </p>
                </div>
              </div>
              {booking.amount && (
                <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-[#6B7280]">
                      Total Amount
                    </label>
                    <p className="text-3xl font-bold text-[#2F6F4E]">
                      ₹{booking.amount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Operator & Summary */}
          <div className="space-y-6">
            {/* Operator Card */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#1C1E1A] mb-4">
                Operator
              </h3>
              <div className="space-y-3">
                <p className="text-lg font-semibold text-[#1C1E1A]">
                  {booking.operatorName}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                className="w-full"
                onClick={() => router.push(`/treks/${booking.trekId}`)}
              >
                View Trek
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => router.back()}
              >
                Back to Bookings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
