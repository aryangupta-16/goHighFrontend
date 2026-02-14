import type { UserRole } from './auth'

// Operator Types
export type OperatorStatus = 'pending' | 'approved' | 'rejected' | 'suspended'

export interface OperatorListItemDto {
  id: string
  slug?: string // URL-friendly slug for SEO
  operatorName: string
  operatorLogo: string | null
  operatingRegion: string | null
  email: string
  instagram: string | null
  website: string | null
  phoneNumbers: string[]
  status: OperatorStatus
  totalOfferings: number
  averageRating: number
  totalReviews: number
  established: string | null
  verifiedAt: string | null
}

export interface OperatorsListResponseDto {
  operators: OperatorListItemDto[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface OperatorDetailDto {
  id: string
  slug?: string // URL-friendly slug for SEO
  operatorName: string
  address: string | null
  operatorLogo: string | null
  operatingRegion: string | null
  primaryPoc: string | null
  email: string
  instagram: string | null
  website: string | null
  phoneNumbers: string[]
  status: OperatorStatus
  verifiedAt: string | null
  established: string | null
  totalOfferings: number
  activeOfferings: number
  averageRating: number
  totalReviews: number
  totalBookings: number
  completedBookings: number
  popularTreks: string[]
}

export interface OnboardOperatorDto {
  operatorName: string
  address?: string
  operatorLogo?: string
  operatingRegion?: string
  primaryPoc?: string
  email: string
  instagram?: string
  website?: string
  phoneNumbers?: string[]
  govtBusinessProof?: string
  guideCertification?: string
  bankAccountNumber?: string
  bankIfscCode?: string
  accountHolder?: string
  established?: string
}

export interface OperatorProfileResponseDto {
  id: string
  name: string
  email: string
  role: UserRole
  phoneNumber?: string
  avatar?: string
  operatorId: string
  operatorName: string
  address?: string
  operatorLogo?: string
  operatingRegion?: string
  primaryPoc?: string
  operatorEmail: string
  instagram?: string
  website?: string
  phoneNumbers?: string[]
  status: OperatorStatus
  verifiedAt?: string
  established?: string
}

export interface DashboardStatsDto {
  totalBookings: number
  totalRevenue: number
  totalOfferings: number
  activeOfferings: number
  totalReviews: number
  averageRating: number
  topTreks: Array<{
    trekTitle: string
    bookingCount: number
    revenue: number
  }>
  upcomingDepartures: Array<{
    date: string
    trekTitle: string
    bookedSeats: number
    totalSeats: number
  }>
}

export interface DashboardMetricsResponseDto {
  totalBookings: number
  totalTrekkers: number
  revenueThisMonth: number
  upcomingTreksCount: number
}

export interface UpcomingTrekItemDto {
  offeringDateId: string
  trekName: string
  location: string
  departureDate: string
  duration: string
  seatsFilled: number
  maxCapacity: number
}

export interface UpcomingTreksResponseDto {
  upcomingTreks: UpcomingTrekItemDto[]
  total: number
}
