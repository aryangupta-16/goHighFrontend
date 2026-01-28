import { apiClient } from '../client'
import type {
  // Dashboard
  AdminDashboardDto,
  // Users
  UserListQuery,
  UserListResponseDto,
  UserDetailDto,
  UpdateUserStatusDto,
  ResetUserPasswordDto,
  UserActivityDto,
  // Operators
  OperatorListQuery,
  OperatorListResponseDto,
  AdminOperatorDetailDto,
  UpdateOperatorStatusDto,
  VerifyOperatorDto,
  OperatorDocumentsDto,
  OperatorRevenueDto,
  // Treks
  TrekListQuery,
  TrekListResponseDto,
  TrekDetailDto,
  UpdateTrekStatusDto,
  AdminUpdateTrekDto,
  TrekOfferingDto,
  TrekStatisticsDto,
  AdminCreateTrekDto,
  CreateTrekResponse,
  // Offerings
  OfferingListQuery,
  OfferingListResponseDto,
  OfferingDetailDto,
  UpdateOfferingStatusDto,
  OfferingDateDto,
  OfferingStatisticsDto,
  // Bookings
  BookingListQuery,
  BookingListResponseDto,
  BookingDetailDto,
  UpdateBookingStatusDto,
  BookingStatisticsDto,
  // Reviews
  ReviewListQuery,
  ReviewListResponseDto,
  ReviewDetailDto,
  VerifyReviewDto,
  UpdateReviewVisibilityDto,
  // Payouts
  PayoutListQuery,
  PayoutListResponseDto,
  PayoutDetailDto,
  UpdatePayoutStatusDto,
  ProcessPayoutDto,
  PayoutStatisticsDto,
} from '@/app/lib/api/types'

/**
 * Admin Service - Manages all admin dashboard operations
 * Includes 45+ endpoints across 9 feature categories
 */
export const adminService = {
  /**
   * Dashboard & Analytics
   */
  dashboard: {
    // GET /admin/dashboard
    getMetrics: async (): Promise<AdminDashboardDto> => {
      const response =
        await apiClient.get<AdminDashboardDto>('/admin/dashboard')
      return response.data
    },
  },

  /**
   * User Management - 5 endpoints
   */
  users: {
    // GET /admin/users?page=1&limit=10&role=traveller&isActive=true&search=john
    list: async (query?: UserListQuery): Promise<UserListResponseDto> => {
      const response = await apiClient.get<UserListResponseDto>(
        '/admin/users',
        { params: query },
      )
      return response.data
    },

    // GET /admin/users/:id
    get: async (id: string): Promise<UserDetailDto> => {
      const response = await apiClient.get<UserDetailDto>(`/admin/users/${id}`)
      return response.data
    },

    // PUT /admin/users/:id/status
    updateStatus: async (
      id: string,
      data: UpdateUserStatusDto,
    ): Promise<UserDetailDto> => {
      const response = await apiClient.put<UserDetailDto>(
        `/admin/users/${id}/status`,
        data,
      )
      return response.data
    },

    // PUT /admin/users/:id/password
    resetPassword: async (
      id: string,
      data: ResetUserPasswordDto,
    ): Promise<{ message: string }> => {
      const response = await apiClient.put<{ message: string }>(
        `/admin/users/${id}/password`,
        data,
      )
      return response.data
    },

    // GET /admin/users/:id/activity
    getActivity: async (id: string): Promise<UserActivityDto> => {
      const response = await apiClient.get<UserActivityDto>(
        `/admin/users/${id}/activity`,
      )
      return response.data
    },
  },

  /**
   * Operator Management - 7 endpoints
   */
  operators: {
    // GET /admin/operators?page=1&limit=10&status=pending&search=john
    list: async (
      query?: OperatorListQuery,
    ): Promise<OperatorListResponseDto> => {
      const response = await apiClient.get<OperatorListResponseDto>(
        '/admin/operators',
        {
          params: query,
        },
      )
      return response.data
    },

    // GET /admin/operators/:id
    get: async (id: string): Promise<AdminOperatorDetailDto> => {
      const response = await apiClient.get<AdminOperatorDetailDto>(
        `/admin/operators/${id}`,
      )
      return response.data
    },

    // PUT /admin/operators/:id/status
    updateStatus: async (
      id: string,
      data: UpdateOperatorStatusDto,
    ): Promise<AdminOperatorDetailDto> => {
      const response = await apiClient.put<AdminOperatorDetailDto>(
        `/admin/operators/${id}/status`,
        data,
      )
      return response.data
    },

    // PUT /admin/operators/:id/verify
    verify: async (
      id: string,
      data: VerifyOperatorDto,
    ): Promise<AdminOperatorDetailDto> => {
      const response = await apiClient.put<AdminOperatorDetailDto>(
        `/admin/operators/${id}/verify`,
        data,
      )
      return response.data
    },

    // GET /admin/operators/:id/documents
    getDocuments: async (id: string): Promise<OperatorDocumentsDto> => {
      const response = await apiClient.get<OperatorDocumentsDto>(
        `/admin/operators/${id}/documents`,
      )
      return response.data
    },

    // GET /admin/operators/:id/revenue
    getRevenue: async (id: string): Promise<OperatorRevenueDto> => {
      const response = await apiClient.get<OperatorRevenueDto>(
        `/admin/operators/${id}/revenue`,
      )
      return response.data
    },

    // DELETE /admin/operators/:id
    delete: async (id: string): Promise<{ message: string }> => {
      const response = await apiClient.delete<{ message: string }>(
        `/admin/operators/${id}`,
      )
      return response.data
    },
  },

  /**
   * Trek Management - 7 endpoints
   */
  treks: {
    // GET /admin/treks?page=1&limit=10&status=pending&difficulty=hard&search=everest
    list: async (query?: TrekListQuery): Promise<TrekListResponseDto> => {
      const response = await apiClient.get<TrekListResponseDto>(
        '/admin/treks',
        { params: query },
      )
      return response.data
    },

    // GET /admin/treks/:id
    get: async (id: string): Promise<TrekDetailDto> => {
      const response = await apiClient.get<TrekDetailDto>(`/admin/treks/${id}`)
      return response.data
    },

    // PUT /admin/treks/:id/status
    updateStatus: async (
      id: string,
      data: UpdateTrekStatusDto,
    ): Promise<TrekDetailDto> => {
      const response = await apiClient.put<TrekDetailDto>(
        `/admin/treks/${id}/status`,
        data,
      )
      return response.data
    },

    // PUT /admin/treks/:id
    update: async (
      id: string,
      data: AdminUpdateTrekDto,
    ): Promise<TrekDetailDto> => {
      const response = await apiClient.put<TrekDetailDto>(
        `/admin/treks/${id}`,
        data,
      )
      return response.data
    },

    // POST /admin/treks - Create new trek (Admin only)
    create: async (data: AdminCreateTrekDto): Promise<CreateTrekResponse> => {
      const response = await apiClient.post<CreateTrekResponse>(
        '/admin/treks',
        data,
      )
      return response.data
    },

    // GET /admin/treks/:id/offerings
    getOfferings: async (
      id: string,
    ): Promise<{ offerings: TrekOfferingDto[] }> => {
      const response = await apiClient.get<{ offerings: TrekOfferingDto[] }>(
        `/admin/treks/${id}/offerings`,
      )
      return response.data
    },

    // GET /admin/treks/:id/statistics
    getStatistics: async (id: string): Promise<TrekStatisticsDto> => {
      const response = await apiClient.get<TrekStatisticsDto>(
        `/admin/treks/${id}/statistics`,
      )
      return response.data
    },

    // DELETE /admin/treks/:id
    delete: async (id: string): Promise<{ message: string }> => {
      const response = await apiClient.delete<{ message: string }>(
        `/admin/treks/${id}`,
      )
      return response.data
    },
  },

  /**
   * Offering Management - 5 endpoints
   */
  offerings: {
    // GET /admin/offerings?page=1&limit=10&status=active&trekId=xxx&operatorId=yyy
    list: async (
      query?: OfferingListQuery,
    ): Promise<OfferingListResponseDto> => {
      const response = await apiClient.get<OfferingListResponseDto>(
        '/admin/offerings',
        {
          params: query,
        },
      )
      return response.data
    },

    // GET /admin/offerings/:id
    get: async (id: string): Promise<OfferingDetailDto> => {
      const response = await apiClient.get<OfferingDetailDto>(
        `/admin/offerings/${id}`,
      )
      return response.data
    },

    // PUT /admin/offerings/:id/status
    updateStatus: async (
      id: string,
      data: UpdateOfferingStatusDto,
    ): Promise<OfferingDetailDto> => {
      const response = await apiClient.put<OfferingDetailDto>(
        `/admin/offerings/${id}/status`,
        data,
      )
      return response.data
    },

    // GET /admin/offerings/:id/dates
    getDates: async (id: string): Promise<{ dates: OfferingDateDto[] }> => {
      const response = await apiClient.get<{ dates: OfferingDateDto[] }>(
        `/admin/offerings/${id}/dates`,
      )
      return response.data
    },

    // GET /admin/offerings/:id/statistics
    getStatistics: async (id: string): Promise<OfferingStatisticsDto> => {
      const response = await apiClient.get<OfferingStatisticsDto>(
        `/admin/offerings/${id}/statistics`,
      )
      return response.data
    },
  },

  /**
   * Booking Management - 4 endpoints
   */
  bookings: {
    // GET /admin/bookings?page=1&limit=10&status=confirmed&trekId=xxx&operatorId=yyy&userId=zzz
    list: async (query?: BookingListQuery): Promise<BookingListResponseDto> => {
      const response = await apiClient.get<BookingListResponseDto>(
        '/admin/bookings',
        {
          params: query,
        },
      )
      return response.data
    },

    // GET /admin/bookings/:id
    get: async (id: string): Promise<BookingDetailDto> => {
      const response = await apiClient.get<BookingDetailDto>(
        `/admin/bookings/${id}`,
      )
      return response.data
    },

    // PUT /admin/bookings/:id/status
    updateStatus: async (
      id: string,
      data: UpdateBookingStatusDto,
    ): Promise<BookingDetailDto> => {
      const response = await apiClient.put<BookingDetailDto>(
        `/admin/bookings/${id}/status`,
        data,
      )
      return response.data
    },

    // GET /admin/bookings/statistics
    getStatistics: async (
      startDate: string,
      endDate: string,
    ): Promise<BookingStatisticsDto> => {
      const response = await apiClient.get<BookingStatisticsDto>(
        '/admin/bookings/statistics',
        {
          params: { startDate, endDate },
        },
      )
      return response.data
    },
  },

  /**
   * Review Management - 5 endpoints
   */
  reviews: {
    // GET /admin/reviews?page=1&limit=10&isVerified=false&isVisible=true&rating=4&trekId=xxx&operatorId=yyy
    list: async (query?: ReviewListQuery): Promise<ReviewListResponseDto> => {
      const response = await apiClient.get<ReviewListResponseDto>(
        '/admin/reviews',
        {
          params: query,
        },
      )
      return response.data
    },

    // GET /admin/reviews/:id
    get: async (id: string): Promise<ReviewDetailDto> => {
      const response = await apiClient.get<ReviewDetailDto>(
        `/admin/reviews/${id}`,
      )
      return response.data
    },

    // PUT /admin/reviews/:id/verify
    verify: async (
      id: string,
      data: VerifyReviewDto,
    ): Promise<ReviewDetailDto> => {
      const response = await apiClient.put<ReviewDetailDto>(
        `/admin/reviews/${id}/verify`,
        data,
      )
      return response.data
    },

    // PUT /admin/reviews/:id/visibility
    updateVisibility: async (
      id: string,
      data: UpdateReviewVisibilityDto,
    ): Promise<ReviewDetailDto> => {
      const response = await apiClient.put<ReviewDetailDto>(
        `/admin/reviews/${id}/visibility`,
        data,
      )
      return response.data
    },

    // DELETE /admin/reviews/:id
    delete: async (id: string): Promise<{ message: string }> => {
      const response = await apiClient.delete<{ message: string }>(
        `/admin/reviews/${id}`,
      )
      return response.data
    },
  },

  /**
   * Payout Management - 5 endpoints
   */
  payouts: {
    // GET /admin/payouts?page=1&limit=10&status=pending&operatorId=xxx&periodStart=2024-01-01&periodEnd=2024-12-31
    list: async (query?: PayoutListQuery): Promise<PayoutListResponseDto> => {
      const response = await apiClient.get<PayoutListResponseDto>(
        '/admin/payouts',
        {
          params: query,
        },
      )
      return response.data
    },

    // GET /admin/payouts/:id
    get: async (id: string): Promise<PayoutDetailDto> => {
      const response = await apiClient.get<PayoutDetailDto>(
        `/admin/payouts/${id}`,
      )
      return response.data
    },

    // PUT /admin/payouts/:id/status
    updateStatus: async (
      id: string,
      data: UpdatePayoutStatusDto,
    ): Promise<PayoutDetailDto> => {
      const response = await apiClient.put<PayoutDetailDto>(
        `/admin/payouts/${id}/status`,
        data,
      )
      return response.data
    },

    // POST /admin/payouts/:id/process
    process: async (
      id: string,
      data: ProcessPayoutDto,
    ): Promise<PayoutDetailDto> => {
      const response = await apiClient.post<PayoutDetailDto>(
        `/admin/payouts/${id}/process`,
        data,
      )
      return response.data
    },

    // GET /admin/payouts/statistics
    getStatistics: async (
      startDate: string,
      endDate: string,
    ): Promise<PayoutStatisticsDto> => {
      const response = await apiClient.get<PayoutStatisticsDto>(
        '/admin/payouts/statistics',
        {
          params: { startDate, endDate },
        },
      )
      return response.data
    },
  },
}
