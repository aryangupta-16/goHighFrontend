'use client'

import { BookingsOverTimeChart } from './BookingsOverTimeChart'
import { RevenuePerTrekChart } from './RevenuePerTrekChart'
import { RevenuePerWeekChart } from './RevenuePerWeekChart'
import { SeatOccupancyChart } from './SeatOccupancyChart'

export function AnalyticsSection() {
  return (
    <div className="space-y-6">
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenuePerWeekChart />
        <BookingsOverTimeChart />
        <RevenuePerTrekChart />
        <SeatOccupancyChart />
      </div>
    </div>
  )
}
