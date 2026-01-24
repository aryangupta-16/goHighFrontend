import { apiClient } from '../client'
import type {
  CreateReviewDto,
  ReviewResponseDto,
  RespondToReviewDto,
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
