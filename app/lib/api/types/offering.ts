// Offering Types
export type OfferingStatus = 'active' | 'draft' | 'paused'

export interface ItineraryItem {
  day: number
  title: string
  description: string
}

export interface CreateOfferingDto {
  trekId: string
  price: number
  groupSizeMin: number
  groupSizeMax: number
  stayType?: string
  itinerary: (ItineraryItem | string)[]
  inclusions: string[]
  exclusions: string[]
}

export interface OfferingResponseDto {
  id: string
  operatorId: string
  operatorName: string
  operatorLogo: string
  operatorEmail: string
  operatorInstagram?: string
  operatorWebsite?: string
  operatorPhoneNumbers?: string[]
  trekId: string
  trekTitle: string
  trekMainImage: string
  trekLocation: string
  trekDifficulty: string
  price: number
  groupSizeMin: number
  groupSizeMax: number
  stayType?: string
  itinerary: Record<string, unknown>
  inclusions: string[]
  exclusions: string[]
  status: OfferingStatus
  reviewCount: number
  bookingCount: number
  createdAt: string
  updatedAt: string
}

export interface UpdateOfferingDto {
  price?: number
  groupSizeMin?: number
  groupSizeMax?: number
  stayType?: string
  itinerary?: (ItineraryItem | string)[]
  inclusions?: string[]
  exclusions?: string[]
}

// Offering Date Types
export interface CreateOfferingDateDto {
  offeringId: string
  departureDate: string
  totalSeats: number
}

export interface OfferingDateResponseDto {
  id: string
  offeringId: string
  departureDate: string
  totalSeats: number
  availableSeats: number
  bookedSeats: number
  isAvailable: boolean
  createdAt: string
  updatedAt: string
}

// Departure Details Types
export interface DepartureBookingDto {
  id: string
  bookingNumber: string
  travellerName: string
  travellerEmail: string
  travellerContact: string
  emergencyContactName?: string
  emergencyContactNumber?: string
  headcount: number
  amount: number
  createdAt: string
  userId?: string
}

export interface DepartureDetailsDto {
  offeringDateId: string
  departureDate: string
  totalSeats: number
  availableSeats: number
  bookedSeats: number
  isAvailable: boolean
  offeringId: string
  price: number
  offeringStatus: string
  groupSizeMin: number
  groupSizeMax: number
  stayType?: string
  inclusions: string[]
  exclusions: string[]
  trekId: string
  trekTitle: string
  trekLocation: string
  trekDuration: string
  trekDifficulty: string
  trekAltitude: number
  trekDescription: string
  trekMainImage: string
  trekBestSeasons: string[]
  trekIsPopular: boolean
  trekHighlights: string[]
  operatorId: string
  operatorName: string
  operatorEmail: string
  operatorLogo?: string
  operatingRegion?: string
  primaryPoc?: string
  operatorStatus: string
  operatorEstablished?: string
  bookings: DepartureBookingDto[]
  totalRevenue: number
  totalHeadcount: number
}

export interface DepartureDetailsResponseDto {
  success: boolean
  data: DepartureDetailsDto
}
