import type {
  AdminUpdateTrekDto,
  RequestTrekDto,
  TrekResponseDto,
  UpdateTrekStatusDto,
} from '@/app/lib/api/types'
import { apiClient } from '../client'

export const trekService = {
  // Get all treks (public)
  getAllTreks: async (): Promise<TrekResponseDto[]> => {
    const response = await apiClient.get<TrekResponseDto[]>('/trek')
    return response.data
  },

  // Get trek by ID (public)
  getTrekById: async (id: string): Promise<TrekResponseDto> => {
    const response = await apiClient.get<TrekResponseDto>(`/trek/${id}`)
    return response.data
  },

  // Get trek by slug (public, recommended for SEO)
  getTrekBySlug: async (slug: string): Promise<TrekResponseDto> => {
    const response = await apiClient.get<TrekResponseDto>(`/trek/slug/${slug}`)
    return response.data
  },

  // Request a new trek (authenticated)
  requestTrek: async (data: RequestTrekDto): Promise<TrekResponseDto> => {
    const response = await apiClient.post<TrekResponseDto>(
      '/trek/request',
      data,
    )
    return response.data
  },

  // Update trek information (admin)
  updateTrek: async (
    id: string,
    data: AdminUpdateTrekDto,
  ): Promise<TrekResponseDto> => {
    const response = await apiClient.patch<TrekResponseDto>(`/trek/${id}`, data)
    return response.data
  },

  // Update trek status (admin)
  updateTrekStatus: async (
    id: string,
    data: UpdateTrekStatusDto,
  ): Promise<TrekResponseDto> => {
    const response = await apiClient.patch<TrekResponseDto>(
      `/trek/${id}/status`,
      data,
    )
    return response.data
  },
}
