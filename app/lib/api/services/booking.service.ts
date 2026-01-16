import { apiClient } from '../client';
import type { CreateBookingDto, BookingResponseDto } from '@/app/lib/api/types';

export const bookingService = {
  // Create booking (authenticated traveller)
  createBooking: async (data: CreateBookingDto): Promise<BookingResponseDto> => {
    const response = await apiClient.post<BookingResponseDto>('/booking', data);
    return response.data;
  },

  // Get my bookings (authenticated traveller)
  getMyBookings: async (): Promise<BookingResponseDto[]> => {
    const response = await apiClient.get<BookingResponseDto[]>('/booking/my-bookings');
    return response.data;
  },

  // Get operator bookings (authenticated operator)
  getOperatorBookings: async (): Promise<BookingResponseDto[]> => {
    const response = await apiClient.get<BookingResponseDto[]>('/booking/operator-bookings');
    return response.data;
  },

  // Confirm booking (authenticated operator)
  confirmBooking: async (id: string): Promise<BookingResponseDto> => {
    const response = await apiClient.patch<BookingResponseDto>(`/booking/${id}/confirm`);
    return response.data;
  },

  // Cancel booking (authenticated user)
  cancelBooking: async (id: string): Promise<BookingResponseDto> => {
    const response = await apiClient.patch<BookingResponseDto>(`/booking/${id}/cancel`);
    return response.data;
  },
};
