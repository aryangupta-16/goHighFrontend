// Offering Image Types

export interface OfferingImageResponseDto {
  id: string
  imageUrl: string
  month?: number // 1-12
  caption?: string
  createdAt: string
  trek?: {
    id: string
    title: string
    location: string
  }
  offering?: {
    id: string
    price: number
    operator?: {
      id: string
      name: string
    }
  }
  uploadedBy?: {
    id: string
    name: string
    profileImage?: string
  }
}

export interface CreateOfferingImageDto {
  trekId: string
  offeringId?: string // Optional - required for operators, optional for admins
  imageUrl: string
  month?: number // 1-12
  caption?: string
}

export interface OfferingImageFilters {
  page?: number
  limit?: number
  trekId?: string
  offeringId?: string
  operatorId?: string
  month?: number
  sortBy?: 'createdAt' | 'month'
  order?: 'asc' | 'desc'
}

// API response uses this name according to OpenAPI spec
export interface OfferingImagesListResponseDto {
  images: OfferingImageResponseDto[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Alias for backward compatibility
export type OfferingImagesPaginatedResponse = OfferingImagesListResponseDto
