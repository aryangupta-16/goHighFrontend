'use client'

import { Button } from '@/app/components/ui/Button'
import { Add } from '@mui/icons-material'
import { motion } from 'framer-motion'

interface LeadsHeaderProps {
  todayFollowUpsCount?: number
  onShowTodayFollowUps: () => void
  onAddLead: () => void
}

export function LeadsHeader({ onAddLead }: LeadsHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E] animate-pulse" />
          <p className="text-sm font-semibold text-[#2F6F4E]">
            Leads Management
          </p>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#1C1E1A]">Leads</h1>
      </div>
      <div className="flex gap-3">
        <Button variant="primary" onClick={onAddLead} className="gap-2">
          <Add />
          Add Lead
        </Button>
      </div>
    </motion.div>
  )
}
