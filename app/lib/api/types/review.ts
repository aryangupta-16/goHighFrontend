// Review Types
export interface CreateReviewDto {
  bookingId: string
  rating: number
  comment?: string
}

export interface ReviewResponseDto {
  id: string
  bookingId: string
  userId: string
  userName: string
  trekId: string
  trekTitle: string
  operatorId: string
  operatorName: string
  offeringId: string
  rating: number
  comment?: string
  operatorResponse?: string
  isVerified: boolean
  isVisible: boolean
  createdAt: string
  updatedAt: string
}

export interface RespondToReviewDto {
  operatorResponse: string
}
// Offering Review Types
export interface OfferingReviewSummary {
  totalReviews: number
  averageRating: number
  ratingDistribution: {
    [key: string]: number // e.g., "5": 89, "4": 45, etc.
  }
  reviewsWithResponse: number
  verifiedPercentage: number
}

export interface ReviewerInfo {
  id: string
  name: string
  avatar?: string
}

export interface OperatorResponseInfo {
  response: string
  respondedAt: string
}

export interface OfferingReview {
  id: string
  rating: number
  comment: string
  reviewer: ReviewerInfo
  createdAt: string
  isVerified: boolean
  operatorResponse?: OperatorResponseInfo
}

export interface OfferingReviewResponse {
  offeringId: string
  summary: OfferingReviewSummary
  reviews: OfferingReview[]
  page: number
  totalPages: number
  limit: number
  hasNextPage: boolean
}

export interface GetOfferingReviewsParams {
  sortBy?:
    | 'recent'
    | 'oldest'
    | 'highestRating'
    | 'lowestRating'
    | 'mostHelpful'
  minRating?: number
  maxRating?: number
  verifiedOnly?: boolean
  withOperatorResponse?: boolean
  page?: number
  limit?: number
}
