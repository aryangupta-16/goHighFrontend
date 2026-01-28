import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminService } from '@/app/lib/api/services'
import type {
  UserListQuery,
  OperatorListQuery,
  TrekListQuery,
  OfferingListQuery,
  BookingListQuery,
  ReviewListQuery,
  PayoutListQuery,
  UpdateUserStatusDto,
  ResetUserPasswordDto,
  UpdateOperatorStatusDto,
  VerifyOperatorDto,
  UpdateTrekStatusDto,
  UpdateOfferingStatusDto,
  UpdateBookingStatusDto,
  VerifyReviewDto,
  UpdateReviewVisibilityDto,
  UpdatePayoutStatusDto,
  ProcessPayoutDto,
} from '@/app/lib/api/types'

// ==================== Query Keys ====================

export const adminKeys = {
  all: ['admin'] as const,

  // Dashboard
  dashboard: () => [...adminKeys.all, 'dashboard'] as const,

  // Users
  users: () => [...adminKeys.all, 'users'] as const,
  usersList: (query: UserListQuery) =>
    [...adminKeys.users(), 'list', query] as const,
  usersDetail: (id: string) => [...adminKeys.users(), 'detail', id] as const,
  usersActivity: (id: string) =>
    [...adminKeys.users(), 'activity', id] as const,

  // Operators
  operators: () => [...adminKeys.all, 'operators'] as const,
  operatorsList: (query: OperatorListQuery) =>
    [...adminKeys.operators(), 'list', query] as const,
  operatorsDetail: (id: string) =>
    [...adminKeys.operators(), 'detail', id] as const,
  operatorsDocuments: (id: string) =>
    [...adminKeys.operators(), 'documents', id] as const,
  operatorsRevenue: (id: string) =>
    [...adminKeys.operators(), 'revenue', id] as const,

  // Treks
  treks: () => [...adminKeys.all, 'treks'] as const,
  treksList: (query: TrekListQuery) =>
    [...adminKeys.treks(), 'list', query] as const,
  treksDetail: (id: string) => [...adminKeys.treks(), 'detail', id] as const,
  treksOfferings: (id: string) =>
    [...adminKeys.treks(), 'offerings', id] as const,
  treksStatistics: (id: string) =>
    [...adminKeys.treks(), 'statistics', id] as const,

  // Offerings
  offerings: () => [...adminKeys.all, 'offerings'] as const,
  offeringsList: (query: OfferingListQuery) =>
    [...adminKeys.offerings(), 'list', query] as const,
  offeringsDetail: (id: string) =>
    [...adminKeys.offerings(), 'detail', id] as const,
  offeringsDates: (id: string) =>
    [...adminKeys.offerings(), 'dates', id] as const,
  offeringsStatistics: (id: string) =>
    [...adminKeys.offerings(), 'statistics', id] as const,

  // Bookings
  bookings: () => [...adminKeys.all, 'bookings'] as const,
  bookingsList: (query: BookingListQuery) =>
    [...adminKeys.bookings(), 'list', query] as const,
  bookingsDetail: (id: string) =>
    [...adminKeys.bookings(), 'detail', id] as const,
  bookingsStatistics: () => [...adminKeys.bookings(), 'statistics'] as const,

  // Reviews
  reviews: () => [...adminKeys.all, 'reviews'] as const,
  reviewsList: (query: ReviewListQuery) =>
    [...adminKeys.reviews(), 'list', query] as const,
  reviewsDetail: (id: string) =>
    [...adminKeys.reviews(), 'detail', id] as const,

  // Payouts
  payouts: () => [...adminKeys.all, 'payouts'] as const,
  payoutsList: (query: PayoutListQuery) =>
    [...adminKeys.payouts(), 'list', query] as const,
  payoutsDetail: (id: string) =>
    [...adminKeys.payouts(), 'detail', id] as const,
  payoutsStatistics: () => [...adminKeys.payouts(), 'statistics'] as const,
}

// ==================== Dashboard Hooks ====================

export function useAdminDashboard() {
  return useQuery({
    queryKey: adminKeys.dashboard(),
    queryFn: () => adminService.dashboard.getMetrics(),
    staleTime: 30000, // 30 seconds
  })
}

// ==================== User Hooks ====================

export function useAdminUsers(query: UserListQuery = {}) {
  return useQuery({
    queryKey: adminKeys.usersList(query),
    queryFn: () => adminService.users.list(query),
    staleTime: 60000, // 1 minute
  })
}

export function useAdminUser(id: string) {
  return useQuery({
    queryKey: adminKeys.usersDetail(id),
    queryFn: () => adminService.users.get(id),
    enabled: !!id,
  })
}

export function useAdminUserActivity(id: string) {
  return useQuery({
    queryKey: adminKeys.usersActivity(id),
    queryFn: () => adminService.users.getActivity(id),
    enabled: !!id,
  })
}

export function useUpdateUserStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserStatusDto }) =>
      adminService.users.updateStatus(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.usersDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.users() })
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() })
    },
  })
}

export function useResetUserPassword() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ResetUserPasswordDto }) =>
      adminService.users.resetPassword(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.users() })
    },
  })
}

// ==================== Operator Hooks ====================

export function useAdminOperators(query: OperatorListQuery = {}) {
  return useQuery({
    queryKey: adminKeys.operatorsList(query),
    queryFn: () => adminService.operators.list(query),
    staleTime: 60000,
  })
}

export function useAdminOperator(id: string) {
  return useQuery({
    queryKey: adminKeys.operatorsDetail(id),
    queryFn: () => adminService.operators.get(id),
    enabled: !!id,
  })
}

export function useAdminOperatorDocuments(id: string) {
  return useQuery({
    queryKey: adminKeys.operatorsDocuments(id),
    queryFn: () => adminService.operators.getDocuments(id),
    enabled: !!id,
  })
}

export function useAdminOperatorRevenue(id: string) {
  return useQuery({
    queryKey: adminKeys.operatorsRevenue(id),
    queryFn: () => adminService.operators.getRevenue(id),
    enabled: !!id,
  })
}

export function useUpdateOperatorStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOperatorStatusDto }) =>
      adminService.operators.updateStatus(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.operatorsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.operators() })
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() })
    },
  })
}

export function useVerifyOperator() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: VerifyOperatorDto }) =>
      adminService.operators.verify(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.operatorsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.operators() })
    },
  })
}

export function useDeleteOperator() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => adminService.operators.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.operators() })
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() })
    },
  })
}

// ==================== Trek Hooks ====================

export function useAdminTreks(query: TrekListQuery = {}) {
  return useQuery({
    queryKey: adminKeys.treksList(query),
    queryFn: () => adminService.treks.list(query),
    staleTime: 60000,
  })
}

export function useAdminTrek(id: string) {
  return useQuery({
    queryKey: adminKeys.treksDetail(id),
    queryFn: () => adminService.treks.get(id),
    enabled: !!id,
  })
}

export function useAdminTrekOfferings(id: string) {
  return useQuery({
    queryKey: adminKeys.treksOfferings(id),
    queryFn: () => adminService.treks.getOfferings(id),
    enabled: !!id,
  })
}

export function useAdminTrekStatistics(id: string) {
  return useQuery({
    queryKey: adminKeys.treksStatistics(id),
    queryFn: () => adminService.treks.getStatistics(id),
    enabled: !!id,
  })
}

export function useUpdateTrekStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTrekStatusDto }) =>
      adminService.treks.updateStatus(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.treksDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.treks() })
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() })
    },
  })
}

export function useCreateTrek() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: adminService.treks.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.treks() })
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() })
    },
  })
}

export function useDeleteTrek() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => adminService.treks.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.treks() })
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() })
    },
  })
}

// ==================== Offering Hooks ====================

export function useAdminOfferings(query: OfferingListQuery = {}) {
  return useQuery({
    queryKey: adminKeys.offeringsList(query),
    queryFn: () => adminService.offerings.list(query),
    staleTime: 60000,
  })
}

export function useAdminOffering(id: string) {
  return useQuery({
    queryKey: adminKeys.offeringsDetail(id),
    queryFn: () => adminService.offerings.get(id),
    enabled: !!id,
  })
}

export function useAdminOfferingDates(id: string) {
  return useQuery({
    queryKey: adminKeys.offeringsDates(id),
    queryFn: () => adminService.offerings.getDates(id),
    enabled: !!id,
  })
}

export function useAdminOfferingStatistics(id: string) {
  return useQuery({
    queryKey: adminKeys.offeringsStatistics(id),
    queryFn: () => adminService.offerings.getStatistics(id),
    enabled: !!id,
  })
}

export function useUpdateOfferingStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOfferingStatusDto }) =>
      adminService.offerings.updateStatus(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.offeringsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.offerings() })
    },
  })
}

// ==================== Booking Hooks ====================

export function useAdminBookings(query: BookingListQuery = {}) {
  return useQuery({
    queryKey: adminKeys.bookingsList(query),
    queryFn: () => adminService.bookings.list(query),
    staleTime: 60000,
  })
}

export function useAdminBooking(id: string) {
  return useQuery({
    queryKey: adminKeys.bookingsDetail(id),
    queryFn: () => adminService.bookings.get(id),
    enabled: !!id,
  })
}

export function useAdminBookingStatistics(
  startDate?: string,
  endDate?: string,
) {
  const today = new Date()
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

  const defaultStartDate = thirtyDaysAgo.toISOString().split('T')[0]
  const defaultEndDate = today.toISOString().split('T')[0]

  return useQuery({
    queryKey: adminKeys.bookingsStatistics(),
    queryFn: () =>
      adminService.bookings.getStatistics(
        startDate || defaultStartDate,
        endDate || defaultEndDate,
      ),
    staleTime: 60000,
  })
}

export function useUpdateBookingStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBookingStatusDto }) =>
      adminService.bookings.updateStatus(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.bookingsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.bookings() })
      queryClient.invalidateQueries({
        queryKey: adminKeys.bookingsStatistics(),
      })
    },
  })
}

// ==================== Review Hooks ====================

export function useAdminReviews(query: ReviewListQuery = {}) {
  return useQuery({
    queryKey: adminKeys.reviewsList(query),
    queryFn: () => adminService.reviews.list(query),
    staleTime: 60000,
  })
}

export function useAdminReview(id: string) {
  return useQuery({
    queryKey: adminKeys.reviewsDetail(id),
    queryFn: () => adminService.reviews.get(id),
    enabled: !!id,
  })
}

export function useVerifyReview() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: VerifyReviewDto }) =>
      adminService.reviews.verify(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.reviewsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.reviews() })
    },
  })
}

export function useUpdateReviewVisibility() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: UpdateReviewVisibilityDto
    }) => adminService.reviews.updateVisibility(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.reviewsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.reviews() })
    },
  })
}

export function useDeleteReview() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => adminService.reviews.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminKeys.reviews() })
    },
  })
}

// ==================== Payout Hooks ====================

export function useAdminPayouts(query: PayoutListQuery = {}) {
  return useQuery({
    queryKey: adminKeys.payoutsList(query),
    queryFn: () => adminService.payouts.list(query),
    staleTime: 60000,
  })
}

export function useAdminPayout(id: string) {
  return useQuery({
    queryKey: adminKeys.payoutsDetail(id),
    queryFn: () => adminService.payouts.get(id),
    enabled: !!id,
  })
}

export function useAdminPayoutStatistics(startDate?: string, endDate?: string) {
  const today = new Date()
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

  const defaultStartDate = thirtyDaysAgo.toISOString().split('T')[0]
  const defaultEndDate = today.toISOString().split('T')[0]

  return useQuery({
    queryKey: adminKeys.payoutsStatistics(),
    queryFn: () =>
      adminService.payouts.getStatistics(
        startDate || defaultStartDate,
        endDate || defaultEndDate,
      ),
    staleTime: 60000,
  })
}

export function useUpdatePayoutStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdatePayoutStatusDto }) =>
      adminService.payouts.updateStatus(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.payoutsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.payouts() })
      queryClient.invalidateQueries({ queryKey: adminKeys.payoutsStatistics() })
    },
  })
}

export function useProcessPayout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProcessPayoutDto }) =>
      adminService.payouts.process(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: adminKeys.payoutsDetail(id) })
      queryClient.invalidateQueries({ queryKey: adminKeys.payouts() })
      queryClient.invalidateQueries({ queryKey: adminKeys.payoutsStatistics() })
    },
  })
}
