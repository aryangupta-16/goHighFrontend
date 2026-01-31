import type {
  CreateLeadDto,
  GetLeadsParams,
  LeadResponseDto,
  SubmitTravellerLeadDto,
  SubmitTravellerLeadResponseDto,
  TodayFollowUpsResponseDto,
  UpdateLeadDto,
  UpdateLeadFollowUpDto,
  UpdateLeadRemarksDto,
  UpdateLeadStatusDto,
} from '@/app/lib/api/types'
import { apiClient } from '../client'

export const leadsService = {
  // Submit traveller lead (public endpoint - no auth required)
  submitTravellerLead: async (
    data: SubmitTravellerLeadDto,
  ): Promise<SubmitTravellerLeadResponseDto> => {
    const response = await apiClient.post<SubmitTravellerLeadResponseDto>(
      '/leads/submit',
      data,
    )
    return response.data
  },

  // Get all leads with optional filters
  getLeads: async (params?: GetLeadsParams): Promise<LeadResponseDto[]> => {
    const response = await apiClient.get<{
      message: string
      data: LeadResponseDto[]
      total: number
    }>('/operator/leads', { params })
    return response.data.data || []
  },

  // Get today's follow-ups
  getTodayFollowUps: async (): Promise<TodayFollowUpsResponseDto> => {
    const response = await apiClient.get<TodayFollowUpsResponseDto>(
      '/operator/leads/follow-ups/today',
    )
    return response.data
  },

  // Get lead by ID
  getLeadById: async (id: string): Promise<LeadResponseDto> => {
    const response = await apiClient.get<{
      message: string
      data: LeadResponseDto
    }>(`/operator/leads/${id}`)
    return response.data.data
  },

  // Create new lead
  createLead: async (data: CreateLeadDto): Promise<LeadResponseDto> => {
    const response = await apiClient.post<LeadResponseDto>(
      '/operator/leads',
      data,
    )
    return response.data
  },

  // Update lead details
  updateLead: async (
    id: string,
    data: UpdateLeadDto,
  ): Promise<LeadResponseDto> => {
    const response = await apiClient.patch<LeadResponseDto>(
      `/operator/leads/${id}`,
      data,
    )
    return response.data
  },

  // Update lead status
  updateLeadStatus: async (
    id: string,
    data: UpdateLeadStatusDto,
  ): Promise<LeadResponseDto> => {
    const response = await apiClient.patch<LeadResponseDto>(
      `/operator/leads/${id}/status`,
      data,
    )
    return response.data
  },

  // Update lead remarks
  updateLeadRemarks: async (
    id: string,
    data: UpdateLeadRemarksDto,
  ): Promise<LeadResponseDto> => {
    const response = await apiClient.patch<LeadResponseDto>(
      `/operator/leads/${id}/remarks`,
      data,
    )
    return response.data
  },

  // Update lead follow-up date
  updateLeadFollowUp: async (
    id: string,
    data: UpdateLeadFollowUpDto,
  ): Promise<LeadResponseDto> => {
    const response = await apiClient.patch<LeadResponseDto>(
      `/operator/leads/${id}/follow-up`,
      data,
    )
    return response.data
  },

  // Delete lead
  deleteLead: async (id: string): Promise<void> => {
    await apiClient.delete(`/operator/leads/${id}`)
  },
}
