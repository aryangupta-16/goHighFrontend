import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { operatorService, type GetOperatorsParams } from '@/app/lib/api/services';
import type { OnboardOperatorDto } from '@/app/lib/api/types';

// Query keys
export const operatorKeys = {
  all: ['operators'] as const,
  lists: () => [...operatorKeys.all, 'list'] as const,
  list: (params: GetOperatorsParams) => [...operatorKeys.lists(), params] as const,
  details: () => [...operatorKeys.all, 'detail'] as const,
  detail: (id: string) => [...operatorKeys.details(), id] as const,
  profile: () => [...operatorKeys.all, 'profile'] as const,
  dashboard: () => [...operatorKeys.all, 'dashboard'] as const,
};

/**
 * Hook to fetch all operators with filters
 */
export function useOperators(params: GetOperatorsParams = {}) {
  return useQuery({
    queryKey: operatorKeys.list(params),
    queryFn: () => operatorService.getAllOperators(params),
  });
}

/**
 * Hook to fetch operator by ID
 */
export function useOperator(id: string) {
  return useQuery({
    queryKey: operatorKeys.detail(id),
    queryFn: () => operatorService.getOperatorById(id),
    enabled: !!id, // Only fetch if id exists
  });
}

/**
 * Hook to onboard operator
 */
export function useOnboardOperator() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: OnboardOperatorDto) => operatorService.onboard(data),
    onSuccess: () => {
      // Invalidate profile and dashboard queries
      queryClient.invalidateQueries({ queryKey: operatorKeys.profile() });
      queryClient.invalidateQueries({ queryKey: operatorKeys.dashboard() });
    },
  });
}

/**
 * Hook to fetch operator profile (authenticated operator only)
 */
export function useOperatorProfile() {
  return useQuery({
    queryKey: operatorKeys.profile(),
    queryFn: operatorService.getProfile,
  });
}

/**
 * Hook to fetch operator dashboard stats
 */
export function useOperatorDashboard() {
  return useQuery({
    queryKey: operatorKeys.dashboard(),
    queryFn: operatorService.getDashboard,
  });
}
