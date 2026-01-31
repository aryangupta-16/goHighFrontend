'use client'

import { Select } from '@/app/components/ui/Select'
import type { LeadSource, LeadStatus } from '@/app/lib/api/types'
import { Close } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { LEAD_SOURCE_OPTIONS, LEAD_STATUS_OPTIONS } from './constants'

interface LeadFiltersProps {
  status?: LeadStatus
  trekId?: string
  source?: LeadSource
  followUpDate?: string
  trekOptions: { value: string; label: string }[]
  onFilterChange: (key: string, value: string) => void
}

export function LeadFilters({
  status,
  trekId,
  source,
  followUpDate,
  trekOptions,
  onFilterChange,
}: LeadFiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-white rounded-xl border border-[#E5E7EB]"
    >
      <Select
        label="Status"
        value={status || ''}
        onChange={value => onFilterChange('status', value)}
        options={LEAD_STATUS_OPTIONS}
      />
      <Select
        label="Trek"
        value={trekId || ''}
        onChange={value => onFilterChange('trekId', value)}
        options={trekOptions}
      />
      <Select
        label="Source"
        value={source || ''}
        onChange={value => onFilterChange('source', value)}
        options={LEAD_SOURCE_OPTIONS}
      />
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-[#1C1E1A]">
            Follow-up Date
          </label>
          {followUpDate && (
            <button
              onClick={() => onFilterChange('followUpDate', '')}
              className="text-[#9CA3AF] hover:text-[#1C1E1A] transition-colors"
              aria-label="Clear date"
            >
              <Close fontSize="small" />
            </button>
          )}
        </div>
        <input
          type="date"
          value={followUpDate || ''}
          onChange={e => onFilterChange('followUpDate', e.target.value)}
          className="w-full px-4 py-3 bg-[#F7F8F5] border-2 border-transparent rounded-xl text-[#1C1E1A] placeholder:text-[#6B7280] focus:outline-none focus:border-[#2F6F4E] focus:bg-white transition-all duration-200"
        />
      </div>
    </motion.div>
  )
}
