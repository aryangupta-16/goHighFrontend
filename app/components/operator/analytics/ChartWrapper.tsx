'use client'

import { motion } from 'framer-motion'
import { RefreshOutlined, ErrorOutline } from '@mui/icons-material'
import { IconButton } from '@mui/material'

interface ChartWrapperProps {
  title: string
  description: string
  isLoading?: boolean
  isError?: boolean
  isEmpty?: boolean
  errorMessage?: string
  onRetry?: () => void
  onRefresh?: () => void
  children: React.ReactNode
  headerActions?: React.ReactNode
}

export function ChartWrapper({
  title,
  description,
  isLoading,
  isError,
  isEmpty,
  errorMessage,
  onRetry,
  onRefresh,
  children,
  headerActions,
}: ChartWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-sm"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4 gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-[#1C1E1A] mb-1">{title}</h3>
          <p className="text-sm text-[#6B7280]">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {headerActions}
          {onRefresh && (
            <IconButton
              onClick={onRefresh}
              size="small"
              sx={{
                color: '#6B7280',
                '&:hover': {
                  color: '#2F6F4E',
                  backgroundColor: 'rgba(47, 111, 78, 0.08)',
                },
              }}
            >
              <RefreshOutlined />
            </IconButton>
          )}
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="h-[300px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5 mb-4">
              <div className="w-8 h-8 border-4 border-[#2F6F4E]/20 border-t-[#2F6F4E] rounded-full animate-spin" />
            </div>
            <p className="text-sm text-[#6B7280] font-medium">
              Loading data...
            </p>
          </div>
        </div>
      ) : isError ? (
        <div className="h-[300px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
          <div className="text-center max-w-sm">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-4">
              <ErrorOutline className="w-8 h-8 text-red-500" />
            </div>
            <h4 className="text-lg font-bold text-[#1C1E1A] mb-2">
              Unable to load data
            </h4>
            <p className="text-sm text-[#6B7280] mb-4">
              {errorMessage ||
                'Something went wrong while fetching the data. Please try again.'}
            </p>
            {onRetry && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRetry}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#2F6F4E] to-[#265940] text-white rounded-xl hover:shadow-lg transition-all font-semibold text-sm"
              >
                <RefreshOutlined className="w-4 h-4" />
                Retry
              </motion.button>
            )}
          </div>
        </div>
      ) : isEmpty ? (
        <div className="h-[300px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
          <div className="text-center max-w-sm">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5 mb-4">
              <svg
                className="w-8 h-8 text-[#6B7280]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h4 className="text-lg font-bold text-[#1C1E1A] mb-2">
              No data available yet
            </h4>
            <p className="text-sm text-[#6B7280]">
              Data will appear here once you start receiving bookings for your
              treks.
            </p>
          </div>
        </div>
      ) : (
        children
      )}
    </motion.div>
  )
}
