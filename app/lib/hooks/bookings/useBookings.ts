import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookingService } from '@/app/lib/api/services';
import type { CreateBookingDto } from '@/app/lib/api/types';

// Query keys
export const bookingKeys = {
  all: ['bookings'] as const,
  myBookings: () => [...bookingKeys.all, 'my'] as const,
  operatorBookings: () => [...bookingKeys.all, 'operator'] as const,
};

/**
 * Hook to fetch user's bookings (traveller)
 */
export function useMyBookings() {
  return useQuery({
    queryKey: bookingKeys.myBookings(),
    queryFn: bookingService.getMyBookings,
  });
}

/**
 * Hook to fetch operator's bookings
 */
export function useOperatorBookings(status?: string) {
  return useQuery({
    queryKey: bookingKeys.operatorBookings(),
    queryFn: () => bookingService.getOperatorBookings(status),
  });
}

/**
 * Hook to create a booking
 */
export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateBookingDto) => bookingService.createBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.myBookings() });
    },
  });
}

/**
 * Hook to confirm a booking (operator)
 */
export function useConfirmBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookingId: string) => bookingService.confirmBooking(bookingId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.operatorBookings() });
    },
  });
}

/**
 * Hook to cancel a booking
 */
export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookingId: string) => bookingService.cancelBooking(bookingId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.myBookings() });
      queryClient.invalidateQueries({ queryKey: bookingKeys.operatorBookings() });
    },
  });
}
