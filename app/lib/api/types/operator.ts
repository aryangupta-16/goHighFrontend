import type { UserRole } from './auth';

// Operator Types
export type OperatorStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export interface OperatorListItemDto {
  id: string;
  operatorName: string;
  operatorLogo: string | null;
  operatingRegion: string | null;
  email: string;
  status: OperatorStatus;
  isVerified: boolean;
  totalOfferings: number;
  averageRating: number;
  totalReviews: number;
  established: string | null;
  verifiedAt: string | null;
}

export interface OperatorsListResponseDto {
  operators: OperatorListItemDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface OperatorDetailDto {
  id: string;
  operatorName: string;
  address: string | null;
  operatorLogo: string | null;
  operatingRegion: string | null;
  primaryPoc: string | null;
  email: string;
  status: OperatorStatus;
  isVerified: boolean;
  verifiedAt: string | null;
  established: string | null;
  totalOfferings: number;
  activeOfferings: number;
  averageRating: number;
  totalReviews: number;
  totalBookings: number;
  completedBookings: number;
  popularTreks: string[];
}

export interface OnboardOperatorDto {
  operatorName: string;
  address?: string;
  operatorLogo?: string;
  operatingRegion?: string;
  primaryPoc?: string;
  email: string;
  govtBusinessProof?: string;
  guideCertification?: string;
  bankAccountNumber?: string;
  bankIfscCode?: string;
  accountHolder?: string;
  established?: string;
}

export interface OperatorProfileResponseDto {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phoneNumber?: string;
  avatar?: string;
  operatorId: string;
  operatorName: string;
  address?: string;
  operatorLogo?: string;
  operatingRegion?: string;
  primaryPoc?: string;
  operatorEmail: string;
  status: OperatorStatus;
  isVerified: boolean;
  verifiedAt?: string;
  established?: string;
}

export interface DashboardStatsDto {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  totalRevenue: number;
  totalOfferings: number;
  activeOfferings: number;
  totalReviews: number;
  averageRating: number;
  topTreks: Array<{
    trekTitle: string;
    bookingCount: number;
    revenue: number;
  }>;
  upcomingDepartures: Array<{
    date: string;
    trekTitle: string;
    bookedSeats: number;
    totalSeats: number;
  }>;
}
