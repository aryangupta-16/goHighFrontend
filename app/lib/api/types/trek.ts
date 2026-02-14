// Trek Types
export type TrekStatus = 'pending' | 'approved' | 'rejected' | 'suspended'
export type TrekDifficulty = 'easy' | 'moderate' | 'hard' | 'expert'

export interface TrekImageDto {
  id: string
  imageUrl: string
  caption?: string
  month?: number
  season?: string
  displayOrder?: number
  createdAt: string
}

export interface SeasonGuideItem {
  description: string
  temperature?: string
  highlights?: string[]
}

export interface SeasonGuide {
  [season: string]: SeasonGuideItem
}

export interface TrekResponseDto {
  id: string
  slug?: string // URL-friendly slug for SEO
  title: string
  tagline?: string
  location: string
  duration: string
  difficulty: TrekDifficulty
  description: string
  story?: string
  altitude: number
  mainImage: string
  status: TrekStatus
  // Rating and review data
  rating?: number // Average rating from reviews
  reviewCount?: number // Total number of reviews
  // New optional fields from backend
  bestSeasons?: string[]
  isPopular?: boolean
  highlights?: string[]
  fitnessLevel?: {
    description: string
    requirements: string[]
  }
  faqs?: {
    question: string
    answer: string
  }[]
  seasonGuide?: SeasonGuide
  images?: TrekImageDto[] // Season-wise or month-wise images
  createdAt: string
  updatedAt: string
}

export interface RequestTrekDto {
  title: string
  tagline?: string
  location: string
  duration: string
  difficulty: TrekDifficulty
  description: string
  story?: string
  altitude: number
  mainImage: string
  // Optional new fields
  bestSeasons?: string[]
  isPopular?: boolean
  highlights?: string[]
  fitnessLevel?: {
    description: string
    requirements: string[]
  }
  faqs?: {
    question: string
    answer: string
  }[]
  seasonGuide?: SeasonGuide
}

// Admin Create Trek DTO
export interface AdminCreateTrekDto {
  title: string
  tagline: string
  location: string
  duration: string
  difficulty: TrekDifficulty
  description: string
  story: string
  altitude: number
  mainImage: string
  bestSeasons: string[]
  isPopular?: boolean
  highlights?: string[]
  fitnessLevel?: {
    description: string
    requirements: string[]
  }
  faqs?: {
    question: string
    answer: string
  }[]
  seasonGuide?: SeasonGuide
}

export interface CreateTrekResponse {
  message: string
  trekId: string
}
