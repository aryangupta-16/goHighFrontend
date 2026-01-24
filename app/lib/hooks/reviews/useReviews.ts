import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { reviewService } from '@/app/lib/api/services'
import type { CreateReviewDto, RespondToReviewDto } from '@/app/lib/api/types'

// Query keys
export const reviewKeys = {
  all: ['reviews'] as const,
  byTrek: (trekId: string) => [...reviewKeys.all, 'trek', trekId] as const,
  byOperator: (operatorId: string) =>
    [...reviewKeys.all, 'operator', operatorId] as const,
  myReviews: () => [...reviewKeys.all, 'my'] as const,
}

/**
 * Hook to fetch reviews for a trek
 */
export function useReviewsByTrek(trekId: string) {
  return useQuery({
    queryKey: reviewKeys.byTrek(trekId),
    queryFn: () => reviewService.getReviewsByTrek(trekId),
    enabled: !!trekId,
  })
}

/**
 * Hook to fetch reviews for an operator
 */
export function useReviewsByOperator(operatorId: string) {
  return useQuery({
    queryKey: reviewKeys.byOperator(operatorId),
    queryFn: () => reviewService.getReviewsByOperator(operatorId),
    enabled: !!operatorId,
  })
}

/**
 * Hook to fetch user's reviews
 */
export function useMyReviews() {
  return useQuery({
    queryKey: reviewKeys.myReviews(),
    queryFn: reviewService.getMyReviews,
  })
}

/**
 * Hook to create a review
 */
export function useCreateReview() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateReviewDto) => reviewService.createReview(data),
    onSuccess: result => {
      // Invalidate relevant review lists using the result
      if (result.trekId) {
        queryClient.invalidateQueries({
          queryKey: reviewKeys.byTrek(result.trekId),
        })
      }
      if (result.operatorId) {
        queryClient.invalidateQueries({
          queryKey: reviewKeys.byOperator(result.operatorId),
        })
      }
      queryClient.invalidateQueries({ queryKey: reviewKeys.myReviews() })
    },
  })
}

/**
 * Hook to respond to a review (operator)
 */
export function useRespondToReview() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      reviewId,
      data,
    }: {
      reviewId: string
      data: RespondToReviewDto
    }) => reviewService.respondToReview(reviewId, data),
    onSuccess: () => {
      // Invalidate all review queries as we don't know which trek/operator
      queryClient.invalidateQueries({ queryKey: reviewKeys.all })
    },
  })
}
