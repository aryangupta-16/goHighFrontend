// Trek Types
export type TrekStatus = 'pending' | 'approved' | 'rejected' | 'suspended'
export type TrekDifficulty = 'easy' | 'moderate' | 'hard' | 'expert'

export interface TrekResponseDto {
  id: string
  title: string
  location: string
  duration: string
  difficulty: TrekDifficulty
  description: string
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
  fitnessLevel?: any // JSON with description & requirements
  faqs?: any[] // Array of FAQ objects
  createdAt: string
  updatedAt: string
}

export interface RequestTrekDto {
  title: string
  location: string
  duration: string
  difficulty: TrekDifficulty
  description: string
  altitude: number
  mainImage: string
  // Optional new fields
  bestSeasons?: string[]
  isPopular?: boolean
  highlights?: string[]
  fitnessLevel?: any
  faqs?: any[]
}

// Admin Create Trek DTO
export interface AdminCreateTrekDto {
  title: string
  location: string
  duration: string
  difficulty: TrekDifficulty
  description: string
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
}

export interface CreateTrekResponse {
  message: string
  trekId: string
}
