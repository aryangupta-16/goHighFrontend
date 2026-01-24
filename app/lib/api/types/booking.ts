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

export interface CreateManualBookingDto {
  offeringId: string;
  offeringDateId?: string;
  travellerName: string;
  travellerEmail: string;
  travellerContact: string;
  emergencyContactName?: string;
  emergencyContactNumber?: string;
  headcount: number;
}

export interface CreateBookingResponseDto {
  message: string;
  bookingId: string;
}

export interface CancelBookingResponseDto {
  message: string;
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
  createdAt: string;
  updatedAt: string;
}
