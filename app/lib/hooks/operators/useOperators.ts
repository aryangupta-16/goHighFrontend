import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  operatorService,
  type GetOperatorsParams,
} from '@/app/lib/api/services'
import type { OnboardOperatorDto } from '@/app/lib/api/types'

// Query keys
export const operatorKeys = {
  all: ['operators'] as const,
  lists: () => [...operatorKeys.all, 'list'] as const,
  list: (params: GetOperatorsParams) =>
    [...operatorKeys.lists(), params] as const,
  details: () => [...operatorKeys.all, 'detail'] as const,
  detail: (id: string) => [...operatorKeys.details(), id] as const,
  profile: () => [...operatorKeys.all, 'profile'] as const,
  dashboard: () => [...operatorKeys.all, 'dashboard'] as const,
  dashboardMetrics: () => [...operatorKeys.all, 'dashboard-metrics'] as const,
  upcomingTreks: (limit?: number) =>
    [...operatorKeys.all, 'upcoming-treks', limit] as const,
}

/**
 * Hook to fetch all operators with filters
 */
export function useOperators(params: GetOperatorsParams = {}) {
  return useQuery({
    queryKey: operatorKeys.list(params),
    queryFn: () => operatorService.getAllOperators(params),
  })
}

/**
 * Hook to fetch operator by ID
 */
export function useOperator(id: string) {
  return useQuery({
    queryKey: operatorKeys.detail(id),
    queryFn: () => operatorService.getOperatorById(id),
    enabled: !!id, // Only fetch if id exists
  })
}

/**
 * Hook to onboard operator
 */
export function useOnboardOperator() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: OnboardOperatorDto) => operatorService.onboard(data),
    onSuccess: () => {
      // Invalidate profile and dashboard queries
      queryClient.invalidateQueries({ queryKey: operatorKeys.profile() })
      queryClient.invalidateQueries({ queryKey: operatorKeys.dashboard() })
    },
  })
}

/**
 * Hook to fetch operator profile (authenticated operator only)
 */
export function useOperatorProfile() {
  return useQuery({
    queryKey: operatorKeys.profile(),
    queryFn: operatorService.getProfile,
    retry: (failureCount, error: any) => {
      // Don't retry on 404 - operator profile doesn't exist yet
      if (error?.response?.status === 404) return false
      return failureCount < 2
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

/**
 * Hook to fetch operator dashboard stats
 */
export function useOperatorDashboard() {
  const { data: profile } = useOperatorProfile()

  return useQuery({
    queryKey: operatorKeys.dashboard(),
    queryFn: operatorService.getDashboard,
    enabled: !!profile?.operatorId, // Only fetch dashboard if profile exists
    retry: (failureCount, error: any) => {
      // Don't retry on 404
      if (error?.response?.status === 404) return false
      return failureCount < 2
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  })
}

/**
 * Hook to fetch operator dashboard metrics
 */
export function useOperatorDashboardMetrics() {
  return useQuery({
    queryKey: operatorKeys.dashboardMetrics(),
    queryFn: operatorService.getDashboardMetrics,
    retry: (failureCount, error: any) => {
      // Don't retry on 404
      if (error?.response?.status === 404) return false
      return failureCount < 2
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  })
}

/**
 * Hook to fetch upcoming treks for operator
 */
export function useOperatorUpcomingTreks(limit?: number) {
  return useQuery({
    queryKey: operatorKeys.upcomingTreks(limit),
    queryFn: () => operatorService.getUpcomingTreks(limit),
    retry: (failureCount, error: any) => {
      // Don't retry on 404
      if (error?.response?.status === 404) return false
      return failureCount < 2
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  })
}
