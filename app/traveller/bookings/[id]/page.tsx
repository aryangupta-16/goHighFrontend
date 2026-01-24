"use client";

import { useParams } from "next/navigation";
import { useBookingById } from "@/app/lib/hooks/bookings/useBookings";
import { BookingDetails } from "@/app/components/common/BookingDetails";
import { Button } from "@/app/components/ui/Button";

export default function TravellerBookingDetailsPage() {
  const params = useParams();
  const bookingId = params.id as string;
  const { data: booking, isLoading, error } = useBookingById(bookingId);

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
            {error instanceof Error ? error.message : "Please try again later"}
          </p>
          <div className="flex gap-2 justify-center">
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </div>
      </div>
    );
  }

  return <BookingDetails booking={booking} />;
}
