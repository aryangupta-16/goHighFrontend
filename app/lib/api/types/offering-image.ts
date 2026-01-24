// Offering Image Types

export interface OfferingImageResponseDto {
  id: string;
  imageUrl: string;
  month?: number; // 1-12
  caption?: string;
  createdAt: string;
  trek?: {
    id: string;
    title: string;
    location: string;
  };
  offering?: {
    id: string;
    price: number;
  };
  uploadedBy?: {
    id: string;
    name: string;
    profileImage?: string;
  };
}

export interface CreateOfferingImageDto {
  trekId: string;
  offeringId: string;
  imageUrl: string;
  month?: number; // 1-12
  caption?: string;
}

export interface OfferingImageFilters {
  page?: number;
  limit?: number;
  trekId?: string;
  offeringId?: string;
  operatorId?: string;
  month?: number;
  sortBy?: 'createdAt' | 'month';
  order?: 'asc' | 'desc';
}

export interface OfferingImagesPaginatedResponse {
  images: OfferingImageResponseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
