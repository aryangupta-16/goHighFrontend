// Review Types
export interface CreateReviewDto {
  bookingId: string;
  rating: number;
  comment?: string;
}

export interface ReviewResponseDto {
  id: string;
  bookingId: string;
  userId: string;
  userName: string;
  trekId: string;
  trekTitle: string;
  operatorId: string;
  operatorName: string;
  offeringId: string;
  rating: number;
  comment?: string;
  operatorResponse?: string;
  isVerified: boolean;
  isVisible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RespondToReviewDto {
  operatorResponse: string;
}
