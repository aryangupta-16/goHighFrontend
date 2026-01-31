import { bookingService } from '@/app/lib/api/services'
import type { CreateBookingDto } from '@/app/lib/api/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// Query keys
export const bookingKeys = {
  all: ['bookings'] as const,
  myBookings: () => [...bookingKeys.all, 'my'] as const,
  operatorBookings: () => [...bookingKeys.all, 'operator'] as const,
}

/**
 * Hook to fetch booking details by ID
 */
export function useBookingById(id: string) {
  return useQuery({
    queryKey: [...bookingKeys.all, id],
    queryFn: () => bookingService.getBookingById(id),
    enabled: !!id,
  })
}

/**
 * Hook to fetch user's bookings (traveller)
 */
export function useMyBookings() {
  return useQuery({
    queryKey: bookingKeys.myBookings(),
    queryFn: bookingService.getMyBookings,
  })
}

/**
 * Hook to fetch operator's bookings with optional filters
 */
export function useOperatorBookings(params?: {
  travellerName?: string
  trekName?: string
  trekId?: string
  startDate?: string
  endDate?: string
}) {
  return useQuery({
    queryKey: [...bookingKeys.operatorBookings(), params] as const,
    queryFn: () => bookingService.getOperatorBookings(params),
  })
}

/**
 * Hook to create a booking
 */
export function useCreateBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateBookingDto) => bookingService.createBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.myBookings() })
    },
  })
}

/**
 * Hook to cancel a booking
 */
export function useCancelBooking() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (bookingId: string) => bookingService.cancelBooking(bookingId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bookingKeys.myBookings() })
      queryClient.invalidateQueries({
        queryKey: bookingKeys.operatorBookings(),
      })
    },
  })
}
