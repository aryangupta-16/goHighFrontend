"use client";

import { useMyBookings } from "@/app/lib/hooks/bookings/useBookings";
import { useCancelBooking } from "@/app/lib/hooks/bookings/useBookings";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ConfirmModal } from "@/app/components/common/ConfirmModal";
import { useUIStore } from "@/app/lib/store";

export default function TravellerBookingsPage() {
  const router = useRouter();
  const { data: bookings, isLoading } = useMyBookings();
  const cancelBooking = useCancelBooking();
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const addToast = useUIStore(state => state.addToast);

  const handleCancelBooking = async (id: string) => {
    try {
      await cancelBooking.mutateAsync(id);
      addToast({
        message: "Booking cancelled successfully",
        variant: "success",
      });
      setCancellingId(null);
    } catch (error) {
      addToast({ message: "Failed to cancel booking", variant: "error" });
    }
  };

  const handleBookingClick = (bookingId: string, e: React.MouseEvent) => {
    // Prevent routing if clicking on action buttons
    if ((e.target as HTMLElement).closest("button")) {
      e.stopPropagation();
      return;
    }
    router.push(`/traveller/bookings/${bookingId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2F6F4E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5] py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#1C1E1A] mb-2">
            My Bookings
          </h1>
          <p className="text-gray-600">View and manage your trek bookings</p>
        </div>

        {/* Bookings List */}
        {bookings && bookings.length > 0 ? (
          <div className="space-y-4">
            {bookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={e => handleBookingClick(booking.id, e)}
                className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-[#1C1E1A] mb-2">
                      {booking.trekTitle}
                    </h3>

                    <p className="text-gray-600 mb-3">{booking.operatorName}</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500 block">Departure</span>
                        <span className="font-semibold text-[#1C1E1A]">
                          {booking.departureDate
                            ? new Date(
                                booking.departureDate,
                              ).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "TBD"}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Travellers</span>
                        <span className="font-semibold text-[#1C1E1A]">
                          {booking.headcount}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Booking #</span>
                        <span className="font-semibold text-[#2F6F4E]">
                          {booking.bookingNumber}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Booked On</span>
                        <span className="font-semibold text-[#1C1E1A]">
                          {new Date(booking.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                            },
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link href={`/treks/${booking.trekId}`}>
                      <button className="px-4 py-2 bg-[#F7F8F5] text-[#2F6F4E] rounded-lg hover:bg-[#2F6F4E] hover:text-white transition-colors font-medium">
                        View Trek
                      </button>
                    </Link>
                    <button
                      onClick={() => setCancellingId(booking.id)}
                      className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <svg
              className="w-20 h-20 mx-auto mb-4 text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No bookings yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start your adventure by booking a trek!
            </p>
            <Link href="/treks">
              <button className="px-6 py-3 bg-[#2F6F4E] text-white rounded-lg hover:bg-[#265940] transition-colors font-medium">
                Browse Treks
              </button>
            </Link>
          </div>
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

      {/* Review Form Modal */}
      {/* {reviewingBooking && (
        <ReviewFormModal
          open={!!reviewingBooking}
          onClose={() => setReviewingBooking(null)}
          bookingId={reviewingBooking.id}
          trekTitle={reviewingBooking.trekTitle}
          operatorName={reviewingBooking.operatorName}
        />
      )} */}
    </div>
  );
}
