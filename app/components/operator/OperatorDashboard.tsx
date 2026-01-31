'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Analytics as AnalyticsIcon, CalendarMonth } from '@mui/icons-material'
import { DashboardHeader } from './DashboardHeader'
import { DashboardStats } from './DashboardStats'
import { UpcomingDeparturesSection } from './UpcomingDeparturesSection'
import { AnalyticsSection } from './analytics/AnalyticsSection'
import { Button } from '../ui/Button'

export default function OperatorDashboard() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'departures'>(
    'analytics',
  )

  return (
    <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] via-white to-[#E6F2EC] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <DashboardHeader />
        <DashboardStats
          onUpcomingTreksClick={() => setActiveTab('departures')}
        />

        {/* Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-sm"
        >
          {/* Tab Headers */}
          <div className="border-b border-[#E5E7EB] bg-linear-to-r from-[#F9FAFB] to-white">
            <div className="flex gap-1 p-2">
              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeTab === 'analytics'
                    ? 'bg-[#2F6F4E] text-white shadow-lg'
                    : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
              >
                <AnalyticsIcon className="w-5 h-5" />
                Analytics
              </button>
              <button
                onClick={() => setActiveTab('departures')}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeTab === 'departures'
                    ? 'bg-[#2F6F4E] text-white shadow-lg'
                    : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
              >
                <CalendarMonth className="w-5 h-5" />
                Upcoming Departures
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'analytics' ? (
              <AnalyticsSection />
            ) : (
              <UpcomingDeparturesSection />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
