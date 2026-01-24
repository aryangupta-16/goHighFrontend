"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateBooking } from "@/app/lib/hooks/bookings/useBookings";
import { useOfferingDates } from "@/app/lib/hooks/offerings/useOfferings";
import { useMe } from "@/app/lib/hooks/auth/useAuth";
import { useUIStore } from "@/app/lib/store";
import { Input } from "@/app/components/ui/Input";
import { Button } from "@/app/components/ui/Button";
import type { OfferingDateResponseDto } from "@/app/lib/api/types";

const bookingSchema = z.object({
  travellerName: z.string().min(1, "Name is required"),
  travellerEmail: z.string().email("Invalid email address"),
  travellerContact: z.string().min(10, "Valid contact number required"),
  emergencyContactName: z.string().optional(),
  emergencyContactNumber: z.string().optional(),
  headcount: z.number().min(1, "At least 1 traveller required"),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  offeringId: string;
  offeringPrice: number;
  trekTitle: string;
  operatorName: string;
  selectedDate?: string; // departureDate from the card
}

export function BookingModal({
  open,
  onClose,
  offeringId,
  offeringPrice,
  trekTitle,
  operatorName,
  selectedDate,
}: BookingModalProps) {
  const router = useRouter();
  const [selectedDateId, setSelectedDateId] = useState<string>("");
  const { data: offeringDates, isLoading: datesLoading } =
    useOfferingDates(offeringId);
  const { data: currentUser, isLoading: userLoading } = useMe();
  const availableDates = offeringDates || [];

  // Auto-select the date if passed from card
  useEffect(() => {
    if (selectedDate && availableDates.length > 0) {
      const matchingDate = availableDates.find(
        d => d.departureDate === selectedDate,
      );
      if (matchingDate) {
        setSelectedDateId(matchingDate.id);
      }
    }
  }, [selectedDate, availableDates]);

  const [headcount, setHeadcount] = useState(1);
  const createBooking = useCreateBooking();
  const addToast = useUIStore(state => state.addToast);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      headcount: 1,
      travellerName: "",
      travellerEmail: "",
      travellerContact: "",
    },
  });

  // Prefill form with user data when loaded
  useEffect(() => {
    if (currentUser && !userLoading) {
      if (currentUser.name) {
        setValue("travellerName", currentUser.name);
      }
      if (currentUser.email) {
        setValue("travellerEmail", currentUser.email);
      }
    }
  }, [currentUser, userLoading, setValue]);

  const watchedHeadcount = watch("headcount", 1);

  const onSubmit = async (data: BookingFormData) => {
    try {
      const booking = await createBooking.mutateAsync({
        offeringId,
        offeringDateId: selectedDateId || undefined,
        ...data,
      });

      addToast({
        message: "Booking created successfully!",
        variant: "success",
      });

      reset();
      onClose();

      // Route to the booking details page
      if (booking?.bookingId) {
        setTimeout(() => {
          router.push(`/traveller/bookings/${booking.bookingId}`);
        }, 100);
      }
    } catch (error: any) {
      addToast({
        message: error.response?.data?.message || "Failed to create booking",
        variant: "error",
      });
    }
  };

  if (!open) return null;

  const totalPrice = offeringPrice * watchedHeadcount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#1C1E1A]">
                Book Your Trek
              </h2>
              <p className="text-gray-600 mt-1">
                {trekTitle} - {operatorName}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Date Selection */}
          {availableDates.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-[#1C1E1A] mb-3">
                Select Departure Date (Optional)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {availableDates.map(date => (
                  <button
                    key={date.id}
                    type="button"
                    onClick={() => setSelectedDateId(date.id)}
                    disabled={!date.isAvailable}
                    className={`p-3 rounded-lg border-2 text-sm transition-all ${
                      selectedDateId === date.id
                        ? "border-[#2F6F4E] bg-[#2F6F4E]/5"
                        : date.isAvailable
                          ? "border-gray-200 hover:border-[#2F6F4E]"
                          : "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed"
                    }`}
                  >
                    <div className="font-semibold text-[#1C1E1A]">
                      {new Date(date.departureDate).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                        },
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {date.availableSeats} seats left
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Traveller Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-[#1C1E1A]">Traveller Details</h3>

            <Input
              label="Full Name"
              {...register("travellerName")}
              error={errors.travellerName?.message}
              placeholder="Enter your full name"
            />

            <Input
              label="Email"
              type="email"
              {...register("travellerEmail")}
              error={errors.travellerEmail?.message}
              placeholder="your@email.com"
            />

            <Input
              label="Contact Number"
              {...register("travellerContact")}
              error={errors.travellerContact?.message}
              placeholder="+91 XXXXXXXXXX"
            />

            <Input
              label="Number of Travellers"
              type="number"
              min="1"
              {...register("headcount", { valueAsNumber: true })}
              error={errors.headcount?.message}
            />
          </div>

          {/* Emergency Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-[#1C1E1A]">
              Emergency Contact (Optional)
            </h3>

            <Input
              label="Emergency Contact Name"
              {...register("emergencyContactName")}
              error={errors.emergencyContactName?.message}
              placeholder="Name of emergency contact"
            />

            <Input
              label="Emergency Contact Number"
              {...register("emergencyContactNumber")}
              error={errors.emergencyContactNumber?.message}
              placeholder="+91 XXXXXXXXXX"
            />
          </div>

          {/* Price Summary */}
          <div className="bg-[#F7F8F5] rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Price per person</span>
              <span className="font-semibold">
                ₹{offeringPrice.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Number of travellers</span>
              <span className="font-semibold">{watchedHeadcount}</span>
            </div>
            <div className="border-t border-gray-300 mt-2 pt-2 flex justify-between items-center">
              <span className="font-bold text-[#1C1E1A]">Total Amount</span>
              <span className="text-2xl font-bold text-[#2F6F4E]">
                ₹{totalPrice.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              disabled={createBooking.isPending}
            >
              {createBooking.isPending ? "Creating..." : "Confirm Booking"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
