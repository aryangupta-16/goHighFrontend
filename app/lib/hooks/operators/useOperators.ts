import {
  operatorService,
  type GetOperatorsParams,
} from '@/app/lib/api/services'
import type { OnboardOperatorDto } from '@/app/lib/api/types'
import { useAuthStore } from '@/app/lib/store'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useRouter } from 'next/navigation'

// Query keys
export const operatorKeys = {
  all: ['operators'] as const,
  lists: () => [...operatorKeys.all, 'list'] as const,
  list: (params: GetOperatorsParams) =>
    [...operatorKeys.lists(), params] as const,
  details: () => [...operatorKeys.all, 'detail'] as const,
  detail: (id: string) => [...operatorKeys.details(), id] as const,
  detailBySlug: (slug: string) =>
    [...operatorKeys.details(), 'slug', slug] as const,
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
 * Hook to fetch operator by slug (recommended for SEO)
 */
export function useOperatorBySlug(slug: string) {
  return useQuery({
    queryKey: operatorKeys.detailBySlug(slug),
    queryFn: () => operatorService.getOperatorBySlug(slug),
    enabled: !!slug,
  })
}

/**
 * Hook to onboard operator
 */
export function useOnboardOperator() {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { user } = useAuthStore()

  return useMutation({
    mutationFn: (data: OnboardOperatorDto) => operatorService.onboard(data),
    onSuccess: () => {
      // Invalidate profile and dashboard queries
      queryClient.invalidateQueries({ queryKey: operatorKeys.profile() })
      queryClient.invalidateQueries({ queryKey: operatorKeys.dashboard() })
    },
    onError: (error: unknown) => {
      // Handle email verification errors specifically
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 403) {
          // Check if it's an email verification error
          const errorData = error.response?.data as any
          if (
            errorData?.message?.includes('email') ||
            errorData?.message?.includes('verified')
          ) {
            // Redirect to email verification page
            if (user?.email) {
              router.push(
                `/auth/verify-email?email=${encodeURIComponent(user.email)}`,
              )
            }
          }
        }
      }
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
