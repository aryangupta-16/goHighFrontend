import { trekService } from '@/app/lib/api/services'
import type {
  AdminUpdateTrekDto,
  RequestTrekDto,
  UpdateTrekStatusDto,
} from '@/app/lib/api/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// Query keys
export const trekKeys = {
  all: ['treks'] as const,
  lists: () => [...trekKeys.all, 'list'] as const,
  list: (filters?: Record<string, unknown>) =>
    [...trekKeys.lists(), filters] as const,
  details: () => [...trekKeys.all, 'detail'] as const,
  detail: (id: string) => [...trekKeys.details(), id] as const,
  detailBySlug: (slug: string) =>
    [...trekKeys.details(), 'slug', slug] as const,
}

/**
 * Hook to fetch all treks
 */
export function useTreks() {
  return useQuery({
    queryKey: trekKeys.lists(),
    queryFn: trekService.getAllTreks,
    staleTime: 0, // Always fetch fresh data on mount
    gcTime: 1000 * 60 * 5, // Cache for 5 minutes (formerly cacheTime)
  })
}

/**
 * Hook to fetch trek by ID
 */
export function useTrek(id: string) {
  return useQuery({
    queryKey: trekKeys.detail(id),
    queryFn: () => trekService.getTrekById(id),
    enabled: !!id,
  })
}

/**
 * Hook to fetch trek by slug (recommended for SEO)
 */
export function useTrekBySlug(slug: string) {
  return useQuery({
    queryKey: trekKeys.detailBySlug(slug),
    queryFn: () => trekService.getTrekBySlug(slug),
    enabled: !!slug,
  })
}

/**
 * Hook to request a new trek
 */
export function useRequestTrek() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: RequestTrekDto) => trekService.requestTrek(data),
    onSuccess: () => {
      // Optionally invalidate treks list if needed
      queryClient.invalidateQueries({ queryKey: trekKeys.lists() })
    },
  })
}

/**
 * Hook to update trek information (admin)
 */
export function useUpdateTrek() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AdminUpdateTrekDto }) =>
      trekService.updateTrek(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: trekKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: trekKeys.lists() })
    },
  })
}

/**
 * Hook to update trek status (operator/public)
 */
export function useOperatorUpdateTrekStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTrekStatusDto }) =>
      trekService.updateTrekStatus(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: trekKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: trekKeys.lists() })
    },
  })
}
