import { offeringService } from '@/app/lib/api/services'
import type {
  CreateOfferingDateDto,
  CreateOfferingDto,
  UpdateOfferingDto,
} from '@/app/lib/api/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// Query keys
export const offeringKeys = {
  all: ['offerings'] as const,
  lists: () => [...offeringKeys.all, 'list'] as const,
  list: (filters?: Record<string, unknown>) =>
    [...offeringKeys.lists(), filters] as const,
  details: () => [...offeringKeys.all, 'detail'] as const,
  detail: (id: string) => [...offeringKeys.details(), id] as const,
  myOfferings: () => [...offeringKeys.all, 'my'] as const,
  byTrek: (trekId: string) => [...offeringKeys.all, 'trek', trekId] as const,
  byOperator: (operatorId: string) =>
    [...offeringKeys.all, 'operator', operatorId] as const,
  dates: (offeringId: string) =>
    [...offeringKeys.all, 'dates', offeringId] as const,
  departureDetails: (offeringDateId: string) =>
    [...offeringKeys.all, 'departure', offeringDateId] as const,
  availableTreks: () => [...offeringKeys.all, 'available-treks'] as const,
}

/**
 * Hook to fetch all offerings
 */
export function useOfferings() {
  return useQuery({
    queryKey: offeringKeys.lists(),
    queryFn: offeringService.getAllOfferings,
  })
}

/**
 * Hook to fetch offering by ID
 */
export function useOffering(id: string) {
  return useQuery({
    queryKey: offeringKeys.detail(id),
    queryFn: () => offeringService.getOfferingById(id),
    enabled: !!id,
  })
}

/**
 * Hook to fetch authenticated operator's offerings
 */
export function useMyOfferings(params?: {
  page?: number
  limit?: number
  status?: 'active' | 'draft' | 'paused'
  search?: string
}) {
  return useQuery({
    queryKey: [...offeringKeys.myOfferings(), params] as const,
    queryFn: () => offeringService.getMyOfferings(params),
  })
}

/**
 * Hook to fetch offerings for a specific trek
 */
export function useOfferingsByTrek(
  trekId: string,
  params?: {
    startDate?: string
    endDate?: string
  },
) {
  return useQuery({
    queryKey: [...offeringKeys.byTrek(trekId), params] as const,
    queryFn: () => offeringService.getOfferingsByTrek(trekId, params),
    enabled: !!trekId,
  })
}

/**
 * Hook to fetch offerings for a specific operator
 */
export function useOfferingsByOperator(operatorId: string) {
  return useQuery({
    queryKey: offeringKeys.byOperator(operatorId),
    queryFn: () => offeringService.getOfferingsByOperator(operatorId),
    enabled: !!operatorId,
  })
}

/**
 * Hook to fetch dates for a specific offering
 */
export function useOfferingDates(offeringId: string) {
  return useQuery({
    queryKey: offeringKeys.dates(offeringId),
    queryFn: () => offeringService.getOfferingDates(offeringId),
    enabled: !!offeringId,
  })
}

/**
 * Hook to fetch departure details
 */
export function useDepartureDetails(offeringDateId: string) {
  return useQuery({
    queryKey: offeringKeys.departureDetails(offeringDateId),
    queryFn: () => offeringService.getDepartureDetails(offeringDateId),
    enabled: !!offeringDateId,
  })
}

/**
 * Hook to download departure PDF
 */
export function useDownloadDeparturePdf() {
  return useMutation({
    mutationFn: (offeringDateId: string) =>
      offeringService.downloadDeparturePdf(offeringDateId),
  })
}

/**
 * Hook to download departure Excel
 */
export function useDownloadDepartureExcel() {
  return useMutation({
    mutationFn: (offeringDateId: string) =>
      offeringService.downloadDepartureExcel(offeringDateId),
  })
}

/**
 * Hook to create a new offering
 */
export function useCreateOffering() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateOfferingDto) =>
      offeringService.createOffering(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: offeringKeys.lists() })
      queryClient.invalidateQueries({ queryKey: offeringKeys.myOfferings() })
    },
  })
}

/**
 * Hook to update an offering
 */
export function useUpdateOffering() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOfferingDto }) =>
      offeringService.updateOffering(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: offeringKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: offeringKeys.lists() })
      queryClient.invalidateQueries({ queryKey: offeringKeys.myOfferings() })
    },
  })
}

/**
 * Hook to delete an offering
 */
export function useDeleteOffering() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => offeringService.deleteOffering(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: offeringKeys.lists() })
      queryClient.invalidateQueries({ queryKey: offeringKeys.myOfferings() })
    },
  })
}

/**
 * Hook to create offering date
 */
export function useCreateOfferingDate() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateOfferingDateDto) =>
      offeringService.createOfferingDate(data),
    onSuccess: result => {
      queryClient.invalidateQueries({
        queryKey: offeringKeys.dates(result.offeringId),
      })
      queryClient.invalidateQueries({
        queryKey: offeringKeys.detail(result.offeringId),
      })
    },
  })
}

/**
 * Hook to delete offering date
 */
export function useDeleteOfferingDate(offeringId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dateId: string) => offeringService.deleteOfferingDate(dateId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: offeringKeys.dates(offeringId),
      })
      queryClient.invalidateQueries({
        queryKey: offeringKeys.detail(offeringId),
      })
    },
  })
}

/**
 * Hook to fetch available treks for creating offerings (authenticated operator)
 */
export function useAvailableTreks(params?: {
  page?: number
  limit?: number
  difficulty?: 'easy' | 'moderate' | 'hard' | 'expert'
  location?: string
  search?: string
}) {
  return useQuery({
    queryKey: [offeringKeys.availableTreks(), params],
    queryFn: () => offeringService.getAvailableTreks(params),
  })
}
