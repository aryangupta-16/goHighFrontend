'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Switch, FormControlLabel } from '@mui/material'
import { RevenuePerWeekChart } from './RevenuePerWeekChart'
import { BookingsOverTimeChart } from './BookingsOverTimeChart'
import { RevenuePerTrekChart } from './RevenuePerTrekChart'
import { SeatOccupancyChart } from './SeatOccupancyChart'

export function AnalyticsSection() {
  const [useMockData, setUseMockData] = useState(true)

  return (
    <div className="space-y-6">
      {/* Mock Data Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between bg-gradient-to-r from-[#F9FAFB] to-white rounded-xl border border-[#E5E7EB] p-4"
      >
        <div>
          <h4 className="text-sm font-bold text-[#1C1E1A] mb-1">Data Source</h4>
          <p className="text-xs text-[#6B7280]">
            {useMockData
              ? 'Currently showing demo data for preview'
              : 'Showing real-time data from your bookings'}
          </p>
        </div>
        <FormControlLabel
          control={
            <Switch
              checked={useMockData}
              onChange={e => setUseMockData(e.target.checked)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': {
                  color: '#2F6F4E',
                },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                  backgroundColor: '#2F6F4E',
                },
              }}
            />
          }
          label={
            <span className="text-sm font-semibold text-[#1C1E1A]">
              {useMockData ? 'Demo Data' : 'Live Data'}
            </span>
          }
          labelPlacement="start"
        />
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenuePerWeekChart useMockData={useMockData} />
        <BookingsOverTimeChart useMockData={useMockData} />
        <RevenuePerTrekChart useMockData={useMockData} />
        <SeatOccupancyChart useMockData={useMockData} />
      </div>
    </div>
  )
}
