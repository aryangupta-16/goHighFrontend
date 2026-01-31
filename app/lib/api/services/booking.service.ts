import type {
  BookingResponseDto,
  CancelBookingResponseDto,
  CreateBookingDto,
  CreateBookingResponseDto,
  CreateManualBookingDto,
} from '@/app/lib/api/types'
import { apiClient } from '../client'

export const bookingService = {
  // Get booking by ID
  getBookingById: async (id: string): Promise<BookingResponseDto> => {
    const response = await apiClient.get<BookingResponseDto>(`/booking/${id}`)
    return response.data
  },

  // Create booking (authenticated traveller)
  createBooking: async (
    data: CreateBookingDto,
  ): Promise<CreateBookingResponseDto> => {
    const response = await apiClient.post<CreateBookingResponseDto>(
      '/booking',
      data,
    )
    return response.data
  },

  // Get my bookings (authenticated traveller)
  getMyBookings: async (): Promise<BookingResponseDto[]> => {
    const response = await apiClient.get<BookingResponseDto[]>('/booking/my')
    return response.data
  },

  // Get operator bookings (authenticated operator)
  getOperatorBookings: async (params?: {
    travellerName?: string
    trekName?: string
    trekId?: string
    startDate?: string
    endDate?: string
  }): Promise<BookingResponseDto[]> => {
    const response = await apiClient.get<BookingResponseDto[]>(
      '/booking/operator',
      { params },
    )
    return response.data
  },

  // Cancel booking (authenticated user)
  cancelBooking: async (id: string): Promise<CancelBookingResponseDto> => {
    const response = await apiClient.put<CancelBookingResponseDto>(
      `/booking/${id}/cancel`,
    )
    return response.data
  },

  // Create manual booking (authenticated operator)
  createManualBooking: async (
    data: CreateManualBookingDto,
  ): Promise<CreateBookingResponseDto> => {
    const response = await apiClient.post<CreateBookingResponseDto>(
      '/operator/bookings/manual',
      data,
    )
    return response.data
  },
}
