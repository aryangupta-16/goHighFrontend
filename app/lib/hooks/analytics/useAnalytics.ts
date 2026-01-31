import { useQuery } from '@tanstack/react-query'
import { analyticsService } from '@/app/lib/api/services/analytics.service'

// Query keys
export const analyticsKeys = {
  all: ['analytics'] as const,
  weeklyRevenue: (weeks: number) =>
    [...analyticsKeys.all, 'revenue', 'weekly', weeks] as const,
  weeklyBookings: (weeks: number, trekId?: string) =>
    [...analyticsKeys.all, 'bookings', 'weekly', weeks, trekId] as const,
  revenueByTrek: (limit: number, period: string) =>
    [...analyticsKeys.all, 'revenue', 'by-trek', limit, period] as const,
  occupancy: (month: string) =>
    [...analyticsKeys.all, 'occupancy', month] as const,
}

/**
 * Hook to fetch weekly revenue data
 */
export function useWeeklyRevenue(weeks: number = 12, enabled: boolean = true) {
  return useQuery({
    queryKey: analyticsKeys.weeklyRevenue(weeks),
    queryFn: () => analyticsService.getWeeklyRevenue(weeks),
    enabled,
  })
}

/**
 * Hook to fetch weekly bookings data
 */
export function useWeeklyBookings(
  weeks: number = 12,
  trekId?: string,
  enabled: boolean = true,
) {
  return useQuery({
    queryKey: analyticsKeys.weeklyBookings(weeks, trekId),
    queryFn: () => analyticsService.getWeeklyBookings(weeks, trekId),
    enabled,
  })
}

/**
 * Hook to fetch revenue by trek
 */
export function useRevenueByTrek(
  limit: number = 5,
  period: 'all' | 'month' | 'quarter' | 'year' = 'all',
  enabled: boolean = true,
) {
  return useQuery({
    queryKey: analyticsKeys.revenueByTrek(limit, period),
    queryFn: () => analyticsService.getRevenueByTrek(limit, period),
    enabled,
  })
}

/**
 * Hook to fetch seat occupancy data
 */
export function useOccupancy(month: string, enabled: boolean = true) {
  return useQuery({
    queryKey: analyticsKeys.occupancy(month),
    queryFn: () => analyticsService.getOccupancy(month),
    enabled,
  })
}
