// Booking Types
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface CreateBookingDto {
  offeringId: string;
  offeringDateId?: string;
  travellerName: string;
  travellerEmail: string;
  travellerContact: string;
  emergencyContactName?: string;
  emergencyContactNumber?: string;
  headcount: number;
}

export interface BookingResponseDto {
  id: string;
  bookingNumber: string;
  trekId: string;
  trekTitle: string;
  operatorId: string;
  operatorName: string;
  offeringId: string;
  userId: string;
  offeringDateId?: string;
  departureDate?: string;
  travellerName: string;
  travellerEmail: string;
  travellerContact: string;
  emergencyContactName?: string;
  emergencyContactNumber?: string;
  headcount: number;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}
