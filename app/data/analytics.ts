export interface WeeklyRevenue {
  week: string
  revenue: number
  previousWeekRevenue?: number
}

export interface WeeklyBookings {
  week: string
  bookings: number
  trekId?: string
  trekName?: string
}

export interface TrekRevenue {
  trekId: string
  trekName: string
  revenue: number
}

export interface SeatOccupancy {
  trekId: string
  trekName: string
  totalSeats: number
  filledSeats: number
  occupancy: number // percentage
}

// Demo data for weekly revenue (last 12 weeks)
export const weeklyRevenueData: WeeklyRevenue[] = [
  { week: 'Jan 1-7', revenue: 45000, previousWeekRevenue: 42000 },
  { week: 'Jan 8-14', revenue: 52000, previousWeekRevenue: 45000 },
  { week: 'Jan 15-21', revenue: 48000, previousWeekRevenue: 52000 },
  { week: 'Jan 22-28', revenue: 61000, previousWeekRevenue: 48000 },
  { week: 'Jan 29-Feb 4', revenue: 58000, previousWeekRevenue: 61000 },
  { week: 'Feb 5-11', revenue: 67000, previousWeekRevenue: 58000 },
  { week: 'Feb 12-18', revenue: 72000, previousWeekRevenue: 67000 },
  { week: 'Feb 19-25', revenue: 78000, previousWeekRevenue: 72000 },
  { week: 'Feb 26-Mar 4', revenue: 83000, previousWeekRevenue: 78000 },
  { week: 'Mar 5-11', revenue: 91000, previousWeekRevenue: 83000 },
  { week: 'Mar 12-18', revenue: 95000, previousWeekRevenue: 91000 },
  { week: 'Mar 19-25', revenue: 102000, previousWeekRevenue: 95000 },
]

// Demo data for bookings over time
export const weeklyBookingsData: WeeklyBookings[] = [
  { week: 'Jan 1-7', bookings: 12 },
  { week: 'Jan 8-14', bookings: 15 },
  { week: 'Jan 15-21', bookings: 13 },
  { week: 'Jan 22-28', bookings: 18 },
  { week: 'Jan 29-Feb 4', bookings: 16 },
  { week: 'Feb 5-11', bookings: 20 },
  { week: 'Feb 12-18', bookings: 22 },
  { week: 'Feb 19-25', bookings: 24 },
  { week: 'Feb 26-Mar 4', bookings: 26 },
  { week: 'Mar 5-11', bookings: 28 },
  { week: 'Mar 12-18', bookings: 30 },
  { week: 'Mar 19-25', bookings: 32 },
]

// Trek-specific bookings
export const trekBookingsData: Record<string, WeeklyBookings[]> = {
  all: weeklyBookingsData,
  trek_1: [
    {
      week: 'Jan 1-7',
      bookings: 5,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Jan 8-14',
      bookings: 7,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Jan 15-21',
      bookings: 6,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Jan 22-28',
      bookings: 8,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Jan 29-Feb 4',
      bookings: 7,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Feb 5-11',
      bookings: 9,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Feb 12-18',
      bookings: 10,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Feb 19-25',
      bookings: 11,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Feb 26-Mar 4',
      bookings: 12,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Mar 5-11',
      bookings: 13,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Mar 12-18',
      bookings: 14,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
    {
      week: 'Mar 19-25',
      bookings: 15,
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak Trek',
    },
  ],
  trek_2: [
    {
      week: 'Jan 1-7',
      bookings: 4,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Jan 8-14',
      bookings: 5,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Jan 15-21',
      bookings: 4,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Jan 22-28',
      bookings: 6,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Jan 29-Feb 4',
      bookings: 5,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Feb 5-11',
      bookings: 7,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Feb 12-18',
      bookings: 8,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Feb 19-25',
      bookings: 9,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Feb 26-Mar 4',
      bookings: 10,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Mar 5-11',
      bookings: 11,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Mar 12-18',
      bookings: 12,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
    {
      week: 'Mar 19-25',
      bookings: 13,
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
    },
  ],
  trek_3: [
    {
      week: 'Jan 1-7',
      bookings: 3,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Jan 8-14',
      bookings: 3,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Jan 15-21',
      bookings: 3,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Jan 22-28',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Jan 29-Feb 4',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Feb 5-11',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Feb 12-18',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Feb 19-25',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Feb 26-Mar 4',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Mar 5-11',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Mar 12-18',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
    {
      week: 'Mar 19-25',
      bookings: 4,
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
    },
  ],
}

// Top 5 treks by revenue
export const trekRevenueData: TrekRevenue[] = [
  { trekId: 'trek_1', trekName: 'Kedarkantha Peak', revenue: 245000 },
  { trekId: 'trek_2', trekName: 'Hampta Pass', revenue: 198000 },
  { trekId: 'trek_3', trekName: 'Valley of Flowers', revenue: 156000 },
  { trekId: 'trek_4', trekName: 'Roopkund Trek', revenue: 142000 },
  { trekId: 'trek_5', trekName: 'Chadar Trek', revenue: 128000 },
]

// Seat occupancy per trek per month
export const seatOccupancyData: Record<string, SeatOccupancy[]> = {
  January: [
    {
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak',
      totalSeats: 120,
      filledSeats: 108,
      occupancy: 90,
    },
    {
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
      totalSeats: 100,
      filledSeats: 85,
      occupancy: 85,
    },
    {
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
      totalSeats: 80,
      filledSeats: 56,
      occupancy: 70,
    },
    {
      trekId: 'trek_4',
      trekName: 'Roopkund Trek',
      totalSeats: 90,
      filledSeats: 72,
      occupancy: 80,
    },
    {
      trekId: 'trek_5',
      trekName: 'Chadar Trek',
      totalSeats: 60,
      filledSeats: 27,
      occupancy: 45,
    },
    {
      trekId: 'trek_6',
      trekName: 'Kuari Pass',
      totalSeats: 70,
      filledSeats: 38,
      occupancy: 54,
    },
  ],
  February: [
    {
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak',
      totalSeats: 120,
      filledSeats: 114,
      occupancy: 95,
    },
    {
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
      totalSeats: 100,
      filledSeats: 92,
      occupancy: 92,
    },
    {
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
      totalSeats: 80,
      filledSeats: 64,
      occupancy: 80,
    },
    {
      trekId: 'trek_4',
      trekName: 'Roopkund Trek',
      totalSeats: 90,
      filledSeats: 77,
      occupancy: 86,
    },
    {
      trekId: 'trek_5',
      trekName: 'Chadar Trek',
      totalSeats: 60,
      filledSeats: 33,
      occupancy: 55,
    },
    {
      trekId: 'trek_6',
      trekName: 'Kuari Pass',
      totalSeats: 70,
      filledSeats: 42,
      occupancy: 60,
    },
  ],
  March: [
    {
      trekId: 'trek_1',
      trekName: 'Kedarkantha Peak',
      totalSeats: 120,
      filledSeats: 102,
      occupancy: 85,
    },
    {
      trekId: 'trek_2',
      trekName: 'Hampta Pass Circuit',
      totalSeats: 100,
      filledSeats: 88,
      occupancy: 88,
    },
    {
      trekId: 'trek_3',
      trekName: 'Valley of Flowers',
      totalSeats: 80,
      filledSeats: 68,
      occupancy: 85,
    },
    {
      trekId: 'trek_4',
      trekName: 'Roopkund Trek',
      totalSeats: 90,
      filledSeats: 81,
      occupancy: 90,
    },
    {
      trekId: 'trek_5',
      trekName: 'Chadar Trek',
      totalSeats: 60,
      filledSeats: 24,
      occupancy: 40,
    },
    {
      trekId: 'trek_6',
      trekName: 'Kuari Pass',
      totalSeats: 70,
      filledSeats: 49,
      occupancy: 70,
    },
  ],
}

// List of trek offerings for dropdowns
export const trekOfferings = [
  { id: 'all', name: 'All Treks', trekId: undefined },
  { id: 'trek_1', name: 'Kedarkantha Peak Trek', trekId: 'trek_1' },
  { id: 'trek_2', name: 'Hampta Pass Circuit', trekId: 'trek_2' },
  { id: 'trek_3', name: 'Valley of Flowers', trekId: 'trek_3' },
]

// Available months for seat occupancy
export const availableMonths = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
]
