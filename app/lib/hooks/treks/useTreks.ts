import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { trekService } from '@/app/lib/api/services';
import type { RequestTrekDto } from '@/app/lib/api/types';

// Query keys
export const trekKeys = {
  all: ['treks'] as const,
  lists: () => [...trekKeys.all, 'list'] as const,
  list: (filters?: Record<string, unknown>) => [...trekKeys.lists(), filters] as const,
  details: () => [...trekKeys.all, 'detail'] as const,
  detail: (id: string) => [...trekKeys.details(), id] as const,
};

/**
 * Hook to fetch all treks
 */
export function useTreks() {
  return useQuery({
    queryKey: trekKeys.lists(),
    queryFn: trekService.getAllTreks,
  });
}

/**
 * Hook to fetch trek by ID
 */
export function useTrek(id: string) {
  return useQuery({
    queryKey: trekKeys.detail(id),
    queryFn: () => trekService.getTrekById(id),
    enabled: !!id,
  });
}

/**
 * Hook to request a new trek
 */
export function useRequestTrek() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RequestTrekDto) => trekService.requestTrek(data),
    onSuccess: () => {
      // Optionally invalidate treks list if needed
      queryClient.invalidateQueries({ queryKey: trekKeys.lists() });
    },
  });
}
