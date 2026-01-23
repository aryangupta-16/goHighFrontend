"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ArrowBackRounded,
  PersonRounded,
  PhoneRounded,
  EmailRounded,
  GroupRounded,
  EventRounded,
  TerrainRounded,
  BusinessRounded,
} from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { useBooking } from "@/app/lib/hooks/bookings/useBookings";

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.id as string;

  const { data: booking, isLoading, error } = useBooking(bookingId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md px-4">
          <p className="text-lg text-[#DC2626]">Failed to load booking</p>
          <p className="text-sm text-[#6B7280]">
            {error instanceof Error
              ? error.message
              : "Booking not found or you don't have access"}
          </p>
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            className="px-4 py-2"
            onClick={() => router.back()}
          >
            <ArrowBackRounded className="mr-2" />
            Back
          </Button>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              Booking Details
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              {booking.bookingNumber}
            </h1>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trek Information */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E6F2EC]">
                  <TerrainRounded className="text-[#2F6F4E]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-[#1C1E1A]">
                    Trek Information
                  </h2>
                  <p className="text-sm text-[#6B7280] mt-1">
                    Details about the booked trek
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[#6B7280]">Trek Name</p>
                  <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                    {booking.trekTitle}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[#6B7280]">Departure Date</p>
                    <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                      {booking.departureDate
                        ? new Date(booking.departureDate).toLocaleDateString(
                            "en-US",
                            {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )
                        : "To be confirmed"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280]">Group Size</p>
                    <p className="text-base font-semibold text-[#1C1E1A] mt-1 flex items-center gap-2">
                      <GroupRounded
                        fontSize="small"
                        className="text-[#2F6F4E]"
                      />
                      {booking.headcount}{" "}
                      {booking.headcount === 1 ? "person" : "people"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Traveller Information */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E6F2EC]">
                  <PersonRounded className="text-[#2F6F4E]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-[#1C1E1A]">
                    Traveller Information
                  </h2>
                  <p className="text-sm text-[#6B7280] mt-1">Contact details</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[#6B7280]">Name</p>
                  <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                    {booking.travellerName}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[#6B7280] flex items-center gap-2">
                      <EmailRounded fontSize="small" />
                      Email
                    </p>
                    <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                      {booking.travellerEmail}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] flex items-center gap-2">
                      <PhoneRounded fontSize="small" />
                      Phone
                    </p>
                    <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                      {booking.travellerContact}
                    </p>
                  </div>
                </div>
                {(booking.emergencyContactName ||
                  booking.emergencyContactNumber) && (
                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <p className="text-sm font-semibold text-[#1C1E1A] mb-3">
                      Emergency Contact
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {booking.emergencyContactName && (
                        <div>
                          <p className="text-sm text-[#6B7280]">Name</p>
                          <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                            {booking.emergencyContactName}
                          </p>
                        </div>
                      )}
                      {booking.emergencyContactNumber && (
                        <div>
                          <p className="text-sm text-[#6B7280]">Phone</p>
                          <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                            {booking.emergencyContactNumber}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Operator Information */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E6F2EC]">
                  <BusinessRounded className="text-[#2F6F4E]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-[#1C1E1A]">
                    Operator Information
                  </h2>
                  <p className="text-sm text-[#6B7280] mt-1">
                    Trek operator details
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-[#6B7280]">Operator Name</p>
                <p className="text-base font-semibold text-[#1C1E1A] mt-1">
                  {booking.operatorName}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Booking Summary */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sticky top-8">
              <h2 className="text-lg font-bold text-[#1C1E1A] mb-4">
                Booking Summary
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#E5E7EB]">
                  <span className="text-sm text-[#6B7280]">Booking ID</span>
                  <span className="text-sm font-semibold text-[#2F6F4E]">
                    {booking.bookingNumber}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#E5E7EB]">
                  <span className="text-sm text-[#6B7280]">Created On</span>
                  <span className="text-sm font-semibold text-[#1C1E1A]">
                    {new Date(booking.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#E5E7EB]">
                  <span className="text-sm text-[#6B7280]">Last Updated</span>
                  <span className="text-sm font-semibold text-[#1C1E1A]">
                    {new Date(booking.updatedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                {booking.offeringDateId && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#6B7280]">
                      Offering Date ID
                    </span>
                    <span className="text-xs font-mono text-[#1C1E1A] bg-[#F7F8F5] px-2 py-1 rounded">
                      {booking.offeringDateId.slice(0, 8)}...
                    </span>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => router.push(`/treks/${booking.trekId}`)}
                >
                  <TerrainRounded className="mr-2" fontSize="small" />
                  View Trek Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
