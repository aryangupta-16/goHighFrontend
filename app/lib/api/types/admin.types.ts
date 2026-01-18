/**
 * Admin Dashboard Types
 * Comprehensive type definitions for all admin endpoints and data models
 */

// ==================== Dashboard ====================

export interface AdminDashboardDto {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  totalOperators: number;
  approvedOperators: number;
  pendingOperators: number;
  suspendedOperators: number;
  totalTreks: number;
  approvedTreks: number;
  pendingTreks: number;
  suspendedTreks: number;
  totalBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  totalReviews: number;
  averageRating: number;
  pendingPayouts: number;
  totalPayoutsProcessed: number;
}

// ==================== Users ====================

export interface UserListQuery {
  page?: number;
  limit?: number;
  role?: 'traveller' | 'operator' | 'admin';
  isActive?: boolean;
  createdAfter?: string;
  createdBefore?: string;
  search?: string;
}

export interface UserItem {
  id: string;
  email: string;
  name: string;
  role: 'traveller' | 'operator' | 'admin';
  phoneNumber?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface UserListResponseDto {
  data: UserItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface UserDetailDto {
  id: string;
  email: string;
  name: string;
  role: 'traveller' | 'operator' | 'admin';
  phoneNumber?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
  bookingCount?: number;
  reviewCount?: number;
}

export interface UpdateUserStatusDto {
  isActive: boolean;
}

export interface ResetUserPasswordDto {
  newPassword: string;
}

export interface UserActivityDto {
  userId: string;
  bookings: Array<{
    id: string;
    bookingNumber: string;
    trekTitle: string;
    departureDate: string;
    status: string;
  }>;
  reviews: Array<{
    id: string;
    trekTitle: string;
    rating: number;
    createdAt: string;
  }>;
}

// ==================== Operators ====================

export interface OperatorListQuery {
  page?: number;
  limit?: number;
  status?: 'pending' | 'approved' | 'rejected' | 'suspended';
  isVerified?: boolean;
  region?: string;
  search?: string;
}

export interface OperatorItem {
  id: string;
  userId: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  isVerified: boolean;
  region?: string;
  totalTreks: number;
  totalBookings: number;
  rating: number;
  createdAt: string;
}

export interface OperatorListResponseDto {
  data: OperatorItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AdminOperatorDetailDto {
  id: string;
  userId: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  isVerified: boolean;
  businessLicense: string;
  taxId: string;
  region?: string;
  totalTreks: number;
  totalBookings: number;
  totalRevenue: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOperatorStatusDto {
  status: 'approved' | 'rejected' | 'suspended';
  reason?: string;
}

export interface VerifyOperatorDto {
  isVerified: boolean;
  govtBusinessProof?: string;
  guideCertification?: string;
  verificationNotes?: string;
}

export interface OperatorDocumentsDto {
  operatorId: string;
  businessLicense?: {
    url: string;
    uploadedAt: string;
  };
  taxDocument?: {
    url: string;
    uploadedAt: string;
  };
  identityProof?: {
    url: string;
    uploadedAt: string;
  };
  bankDetails?: {
    accountNumber: string;
    ifscCode: string;
    accountHolderName: string;
    verified: boolean;
  };
}

export interface OperatorRevenueDto {
  operatorId: string;
  totalRevenue: number;
  monthlyRevenue: Array<{
    month: string;
    amount: number;
  }>;
  yearlyRevenue: Array<{
    year: number;
    amount: number;
  }>;
  totalPayoutsProcessed: number;
  pendingPayout: number;
}

// ==================== Treks ====================

export interface TrekListQuery {
  page?: number;
  limit?: number;
  status?: 'pending' | 'approved' | 'rejected' | 'suspended';
  difficulty?: 'easy' | 'moderate' | 'hard' | 'expert';
  search?: string;
}

export interface TrekItem {
  id: string;
  title: string;
  location: string;
  duration: string;
  difficulty: 'easy' | 'moderate' | 'hard' | 'expert';
  altitude: number;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  operatorId: string;
  rating: number;
  bookingCount: number;
  mainImage: string;
  createdAt: string;
}

export interface TrekListResponseDto {
  data: TrekItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TrekDetailDto {
  id: string;
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  duration: string;
  difficulty: 'easy' | 'moderate' | 'hard' | 'expert';
  description: string;
  altitude: number;
  mainImage: string;
  gallery: string[];
  operatorId: string;
  operatorName: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  rating: number;
  reviewCount: number;
  bookingCount: number;
  itinerary: Array<{
    day: number;
    title: string;
    description: string;
  }>;
  inclusions: string[];
  exclusions: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UpdateTrekStatusDto {
  status: 'approved' | 'rejected' | 'suspended' | 'published';
  rejectionReason?: string;
}

export interface AdminUpdateTrekDto {
  title?: string;
  location?: string;
  description?: string;
  difficulty?: 'easy' | 'moderate' | 'hard' | 'expert';
  altitude?: number;
  mainImage?: string;
  duration?: string;
}

export interface TrekOfferingDto {
  id: string;
  trekId: string;
  operatorId: string;
  price: number;
  groupSizeMin: number;
  groupSizeMax: number;
  stayType?: string;
  status: 'active' | 'draft' | 'paused';
  bookingCount: number;
  createdAt: string;
}

export interface TrekStatisticsDto {
  trekId: string;
  totalBookings: number;
  totalRevenue: number;
  rating: number;
  reviewCount: number;
  monthlyBookings: Array<{
    month: string;
    count: number;
  }>;
  monthlyRevenue: Array<{
    month: string;
    amount: number;
  }>;
}

// ==================== Offerings ====================

export interface OfferingListQuery {
  page?: number;
  limit?: number;
  status?: 'active' | 'draft' | 'paused';
  trekId?: string;
  operatorId?: string;
  search?: string;
}

export interface OfferingItem {
  id: string;
  trekId: string;
  trekTitle: string;
  operatorId: string;
  operatorName: string;
  price: number;
  groupSizeMin: number;
  groupSizeMax: number;
  status: 'active' | 'draft' | 'paused';
  bookingCount: number;
  availableDates: number;
  createdAt: string;
}

export interface OfferingListResponseDto {
  data: OfferingItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface OfferingDetailDto {
  id: string;
  trekId: string;
  trekTitle: string;
  operatorId: string;
  operatorName: string;
  price: number;
  groupSizeMin: number;
  groupSizeMax: number;
  stayType?: string;
  status: 'active' | 'draft' | 'paused';
  itinerary: object;
  inclusions: string[];
  exclusions: string[];
  bookingCount: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOfferingStatusDto {
  status: 'active' | 'draft' | 'paused';
  reason?: string;
}

export interface OfferingDateDto {
  id: string;
  offeringId: string;
  startDate: string;
  endDate: string;
  availableSeats: number;
  bookedSeats: number;
  totalSeats: number;
}

export interface OfferingStatisticsDto {
  offeringId: string;
  totalBookings: number;
  totalRevenue: number;
  rating: number;
  availableDates: number;
  upcomingDepartures: number;
  occupancyRate: number;
}

// ==================== Bookings ====================

export interface BookingListQuery {
  page?: number;
  limit?: number;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  trekId?: string;
  operatorId?: string;
  userId?: string;
  createdAfter?: string;
  createdBefore?: string;
}

export interface BookingItem {
  id: string;
  bookingNumber: string;
  trekTitle: string;
  operatorName: string;
  travelerName: string;
  departureDate: string;
  headcount: number;
  amount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface BookingListResponseDto {
  data: BookingItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BookingDetailDto {
  id: string;
  bookingNumber: string;
  trekId: string;
  trekTitle: string;
  offeringId: string;
  operatorId: string;
  operatorName: string;
  userId: string;
  travelerName: string;
  travelerEmail: string;
  travelerContact: string;
  headcount: number;
  amount: number;
  departureDate: string;
  returnDate: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  specialRequests?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateBookingStatusDto {
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
}

export interface BookingStatisticsDto {
  totalBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  totalRevenue: number;
  monthlyBookings: Array<{
    month: string;
    count: number;
  }>;
  monthlyRevenue: Array<{
    month: string;
    amount: number;
  }>;
}

// ==================== Reviews ====================

export interface ReviewListQuery {
  page?: number;
  limit?: number;
  isVerified?: boolean;
  isVisible?: boolean;
  rating?: number;
  trekId?: string;
  operatorId?: string;
  search?: string;
}

export interface ReviewItem {
  id: string;
  trekTitle: string;
  operatorName: string;
  travelerName: string;
  rating: number;
  isVerified: boolean;
  isVisible: boolean;
  createdAt: string;
}

export interface ReviewListResponseDto {
  data: ReviewItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ReviewDetailDto {
  id: string;
  trekId: string;
  trekTitle: string;
  operatorId: string;
  operatorName: string;
  userId: string;
  travelerName: string;
  bookingId: string;
  rating: number;
  title: string;
  comment: string;
  isVerified: boolean;
  isVisible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VerifyReviewDto {
  isVerified: boolean;
  verificationNotes?: string;
}

export interface UpdateReviewVisibilityDto {
  isVisible: boolean;
  moderationReason?: string;
}

// ==================== Payouts ====================

export interface PayoutListQuery {
  page?: number;
  limit?: number;
  status?: 'pending' | 'processing' | 'completed' | 'failed';
  operatorId?: string;
  periodStart?: string;
  periodEnd?: string;
}

export interface PayoutItem {
  id: string;
  operatorId: string;
  operatorName: string;
  amount: number;
  period: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
}

export interface PayoutListResponseDto {
  data: PayoutItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PayoutDetailDto {
  id: string;
  operatorId: string;
  operatorName: string;
  operatorEmail: string;
  accountNumber: string;
  ifscCode: string;
  amount: number;
  period: string;
  periodStart: string;
  periodEnd: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transactionId?: string;
  processedAt?: string;
  failureReason?: string;
  createdAt: string;
}

export interface UpdatePayoutStatusDto {
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transactionId?: string;
  notes?: string;
}

export interface ProcessPayoutDto {
  transactionId: string;
}

export interface PayoutStatisticsDto {
  totalPayouts: number;
  pendingPayouts: number;
  completedPayouts: number;
  failedPayouts: number;
  totalAmount: number;
  monthlyPayouts: Array<{
    month: string;
    amount: number;
    count: number;
  }>;
}
