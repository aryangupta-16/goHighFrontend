import { apiClient } from '../client'

export interface WeeklyRevenueData {
  week: string
  weekStart: string
  weekEnd: string
  revenue: number
  previousWeekRevenue?: number
}

export interface WeeklyRevenueResponseDto {
  success: boolean
  data: WeeklyRevenueData[]
}

export interface WeeklyBookingsData {
  week: string
  weekStart: string
  weekEnd: string
  bookings: number
  trekId?: string
  trekName?: string
}

export interface WeeklyBookingsResponseDto {
  success: boolean
  data: WeeklyBookingsData[]
}

export interface TrekRevenueData {
  trekId: string
  trekName: string
  revenue: number
  bookingsCount?: number
}

export interface RevenueByTrekResponseDto {
  success: boolean
  data: TrekRevenueData[]
}

export interface SeatOccupancyTrek {
  trekId: string
  trekName: string
  totalSeats: number
  filledSeats: number
  occupancy: number
  availableSeats: number
}

export interface OccupancyResponseDto {
  success: boolean
  data: {
    month: string
    monthName: string
    treks: SeatOccupancyTrek[]
  }
}

export const analyticsService = {
  // Get weekly revenue data
  getWeeklyRevenue: async (
    weeks: number = 12,
  ): Promise<WeeklyRevenueResponseDto> => {
    const response = await apiClient.get<WeeklyRevenueResponseDto>(
      '/operator/analytics/revenue/weekly',
      { params: { weeks } },
    )
    return response.data
  },

  // Get weekly bookings data
  getWeeklyBookings: async (
    weeks: number = 12,
    trekId?: string,
  ): Promise<WeeklyBookingsResponseDto> => {
    const response = await apiClient.get<WeeklyBookingsResponseDto>(
      '/operator/analytics/bookings/weekly',
      { params: { weeks, trekId } },
    )
    return response.data
  },

  // Get revenue by trek
  getRevenueByTrek: async (
    limit: number = 5,
    period: 'all' | 'month' | 'quarter' | 'year' = 'all',
  ): Promise<RevenueByTrekResponseDto> => {
    const response = await apiClient.get<RevenueByTrekResponseDto>(
      '/operator/analytics/revenue/by-trek',
      { params: { limit, period } },
    )
    return response.data
  },

  // Get seat occupancy
  getOccupancy: async (month: string): Promise<OccupancyResponseDto> => {
    const response = await apiClient.get<OccupancyResponseDto>(
      '/operator/analytics/occupancy',
      { params: { month } },
    )
    return response.data
  },
}
