import type {
  DashboardMetricsResponseDto,
  DashboardStatsDto,
  OnboardOperatorDto,
  OperatorDetailDto,
  OperatorProfileResponseDto,
  OperatorsListResponseDto,
  UpcomingTreksResponseDto,
} from '@/app/lib/api/types'
import { apiClient } from '../client'

export interface GetOperatorsParams {
  search?: string
  status?: 'pending' | 'approved' | 'rejected' | 'suspended'
  region?: string
  page?: number
  limit?: number
}

export const operatorService = {
  // Get all operators (public)
  getAllOperators: async (
    params?: GetOperatorsParams,
  ): Promise<OperatorsListResponseDto> => {
    const response = await apiClient.get<OperatorsListResponseDto>(
      '/operator',
      { params },
    )
    console.log(
      'Fetched operators with params:',
      params,
      'Response:',
      response.data,
    )
    return response.data
  },

  // Get operator by ID (public)
  getOperatorById: async (id: string): Promise<OperatorDetailDto> => {
    const response = await apiClient.get<OperatorDetailDto>(`/operator/${id}`)
    return response.data
  },

  // Get operator by slug (public, recommended for SEO)
  getOperatorBySlug: async (slug: string): Promise<OperatorDetailDto> => {
    const response = await apiClient.get<OperatorDetailDto>(
      `/operator/slug/${slug}`,
    )
    return response.data
  },

  // Onboard operator (authenticated operator)
  onboard: async (data: OnboardOperatorDto): Promise<OperatorDetailDto> => {
    const response = await apiClient.post<OperatorDetailDto>(
      '/operator/onboard',
      data,
    )
    return response.data
  },

  // Get operator profile (authenticated operator)
  getProfile: async (): Promise<OperatorProfileResponseDto> => {
    const response =
      await apiClient.get<OperatorProfileResponseDto>('/operator/profile')
    return response.data
  },

  // Get operator dashboard stats (authenticated operator)
  getDashboard: async (): Promise<DashboardStatsDto> => {
    const response = await apiClient.get<DashboardStatsDto>(
      '/operator/dashboard',
    )
    return response.data
  },

  // Get operator dashboard metrics (authenticated operator)
  getDashboardMetrics: async (): Promise<DashboardMetricsResponseDto> => {
    const response = await apiClient.get<DashboardMetricsResponseDto>(
      '/operator/dashboard/metrics',
    )
    return response.data
  },

  // Get upcoming treks for operator (authenticated operator)
  getUpcomingTreks: async (
    limit?: number,
  ): Promise<UpcomingTreksResponseDto> => {
    const response = await apiClient.get<UpcomingTreksResponseDto>(
      '/operator/treks/upcoming',
      {
        params: limit ? { limit } : undefined,
      },
    )
    return response.data
  },
}
