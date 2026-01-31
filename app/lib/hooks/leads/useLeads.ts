import { leadsService } from '@/app/lib/api/services'
import type {
  CreateLeadDto,
  GetLeadsParams,
  SubmitTravellerLeadDto,
  UpdateLeadDto,
  UpdateLeadFollowUpDto,
  UpdateLeadRemarksDto,
  UpdateLeadStatusDto,
} from '@/app/lib/api/types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

// Query keys
export const leadKeys = {
  all: ['leads'] as const,
  list: (params?: GetLeadsParams) => [...leadKeys.all, 'list', params] as const,
  detail: (id: string) => [...leadKeys.all, 'detail', id] as const,
  todayFollowUps: () => [...leadKeys.all, 'follow-ups', 'today'] as const,
}

/**
 * Hook to submit traveller lead (public - no auth required)
 */
export function useSubmitTravellerLead() {
  return useMutation({
    mutationFn: (data: SubmitTravellerLeadDto) => 
      leadsService.submitTravellerLead(data),
  })
}

/**
 * Hook to fetch all leads with optional filters
 */
export function useLeads(params?: GetLeadsParams) {
  return useQuery({
    queryKey: leadKeys.list(params),
    queryFn: () => leadsService.getLeads(params),
  })
}

/**
 * Hook to fetch today's follow-ups
 */
export function useTodayFollowUps() {
  return useQuery({
    queryKey: leadKeys.todayFollowUps(),
    queryFn: leadsService.getTodayFollowUps,
  })
}

/**
 * Hook to fetch lead details by ID
 */
export function useLeadById(id: string) {
  return useQuery({
    queryKey: leadKeys.detail(id),
    queryFn: () => leadsService.getLeadById(id),
    enabled: !!id,
  })
}

/**
 * Hook to create a new lead
 */
export function useCreateLead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateLeadDto) => leadsService.createLead(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
    },
  })
}

/**
 * Hook to update lead details
 */
export function useUpdateLead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLeadDto }) =>
      leadsService.updateLead(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
    },
  })
}

/**
 * Hook to update lead status
 */
export function useUpdateLeadStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLeadStatusDto }) =>
      leadsService.updateLeadStatus(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
    },
  })
}

/**
 * Hook to update lead remarks
 */
export function useUpdateLeadRemarks() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLeadRemarksDto }) =>
      leadsService.updateLeadRemarks(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
    },
  })
}

/**
 * Hook to update lead follow-up date
 */
export function useUpdateLeadFollowUp() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLeadFollowUpDto }) =>
      leadsService.updateLeadFollowUp(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
      queryClient.invalidateQueries({ queryKey: leadKeys.todayFollowUps() })
    },
  })
}

/**
 * Hook to delete a lead
 */
export function useDeleteLead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => leadsService.deleteLead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.all })
      queryClient.invalidateQueries({ queryKey: leadKeys.todayFollowUps() })
    },
  })
}
