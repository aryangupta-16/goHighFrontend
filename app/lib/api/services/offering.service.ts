import { apiClient } from '../client'
import type {
  CreateOfferingDto,
  OfferingResponseDto,
  UpdateOfferingDto,
  CreateOfferingDateDto,
  OfferingDateResponseDto,
  TrekResponseDto,
  DepartureDetailsResponseDto,
} from '@/app/lib/api/types'

export const offeringService = {
  // Create offering (authenticated operator)
  createOffering: async (
    data: CreateOfferingDto,
  ): Promise<OfferingResponseDto> => {
    const response = await apiClient.post<OfferingResponseDto>(
      '/offering',
      data,
    )
    return response.data
  },

  // Get all offerings (public)
  getAllOfferings: async (): Promise<OfferingResponseDto[]> => {
    const response = await apiClient.get<OfferingResponseDto[]>('/offering')
    return response.data
  },

  // Get offering by ID (public)
  getOfferingById: async (id: string): Promise<OfferingResponseDto> => {
    const response = await apiClient.get<OfferingResponseDto>(`/offering/${id}`)
    return response.data
  },

  // Update offering (authenticated operator)
  updateOffering: async (
    id: string,
    data: UpdateOfferingDto,
  ): Promise<OfferingResponseDto> => {
    const response = await apiClient.put<OfferingResponseDto>(
      `/offering/${id}`,
      data,
    )
    return response.data
  },

  // Delete offering (authenticated operator)
  deleteOffering: async (id: string): Promise<void> => {
    await apiClient.delete(`/offering/${id}`)
  },

  // Get my offerings (authenticated operator)
  getMyOfferings: async (params?: {
    page?: number
    limit?: number
    status?: 'active' | 'draft' | 'paused'
    search?: string
  }): Promise<OfferingResponseDto[]> => {
    const response = await apiClient.get<OfferingResponseDto[]>(
      '/offering/operator/my',
      { params },
    )
    return response.data
  },

  // Get offerings by trek ID (public)
  getOfferingsByTrek: async (
    trekId: string,
  ): Promise<OfferingResponseDto[]> => {
    const response = await apiClient.get<OfferingResponseDto[]>(
      `/offering/trek/${trekId}`,
    )
    return response.data
  },

  // Get offerings by operator ID (public)
  getOfferingsByOperator: async (
    operatorId: string,
  ): Promise<OfferingResponseDto[]> => {
    const response = await apiClient.get<OfferingResponseDto[]>(
      `/offering/operator/${operatorId}`,
    )
    return response.data
  },

  // Offering Dates
  createOfferingDate: async (
    data: CreateOfferingDateDto,
  ): Promise<OfferingDateResponseDto> => {
    const response = await apiClient.post<OfferingDateResponseDto>(
      '/offering-date',
      data,
    )
    return response.data
  },

  getOfferingDates: async (
    offeringId: string,
  ): Promise<OfferingDateResponseDto[]> => {
    const response = await apiClient.get<OfferingDateResponseDto[]>(
      `/offering-date/offering/${offeringId}`,
    )
    return response.data
  },

  deleteOfferingDate: async (dateId: string): Promise<void> => {
    await apiClient.delete(`/offering-date/${dateId}`)
  },

  // Get departure details (authenticated operator)
  getDepartureDetails: async (
    offeringDateId: string,
  ): Promise<DepartureDetailsResponseDto> => {
    const response = await apiClient.get<DepartureDetailsResponseDto>(
      `/offering-date/departure/${offeringDateId}`,
    )
    return response.data
  },

  // Get available treks for creating offerings (authenticated operator)
  getAvailableTreks: async (params?: {
    page?: number
    limit?: number
    difficulty?: 'easy' | 'moderate' | 'hard' | 'expert'
    location?: string
    search?: string
  }): Promise<TrekResponseDto[]> => {
    const response = await apiClient.get<TrekResponseDto[]>(
      '/offering/available-treks',
      { params },
    )
    return response.data
  },
}
