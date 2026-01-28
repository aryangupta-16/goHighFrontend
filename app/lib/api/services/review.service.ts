import { apiClient } from '../client'
import type {
  CreateReviewDto,
  ReviewResponseDto,
  RespondToReviewDto,
  OfferingReviewResponse,
  GetOfferingReviewsParams,
} from '@/app/lib/api/types'

export const reviewService = {
  // Create review (authenticated traveller)
  createReview: async (data: CreateReviewDto): Promise<ReviewResponseDto> => {
    const response = await apiClient.post<ReviewResponseDto>('/review', data)
    return response.data
  },

  // Get reviews by trek ID (public)
  getReviewsByTrek: async (trekId: string): Promise<ReviewResponseDto[]> => {
    const response = await apiClient.get<ReviewResponseDto[]>(
      `/review/trek/${trekId}`,
    )
    return response.data
  },

  // Get reviews by offering ID (public)
  getReviewsByOffering: async (
    offeringId: string,
    params?: GetOfferingReviewsParams,
  ): Promise<OfferingReviewResponse> => {
    // Filter out undefined values from params
    const cleanParams = params
      ? Object.fromEntries(Object.entries(params).filter(([_, v]) => v !== undefined))
      : {}

    const response = await apiClient.get<OfferingReviewResponse>(
      `/review/offering/${offeringId}`,
      { params: cleanParams },
    )
    return response.data
  },

  // Get reviews by operator ID (public)
  getReviewsByOperator: async (
    operatorId: string,
  ): Promise<ReviewResponseDto[]> => {
    const response = await apiClient.get<ReviewResponseDto[]>(
      `/review/operator/${operatorId}`,
    )
    return response.data
  },

  // Get my reviews (authenticated user)
  getMyReviews: async (): Promise<ReviewResponseDto[]> => {
    const response = await apiClient.get<ReviewResponseDto[]>('/review/my')
    return response.data
  },

  // Respond to review (authenticated operator)
  respondToReview: async (
    id: string,
    data: RespondToReviewDto,
  ): Promise<ReviewResponseDto> => {
    const response = await apiClient.put<ReviewResponseDto>(
      `/review/${id}/respond`,
      data,
    )
    return response.data
  },
}
