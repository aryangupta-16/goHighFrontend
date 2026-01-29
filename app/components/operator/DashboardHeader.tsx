'use client'

import { motion } from 'framer-motion'

export function DashboardHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
        <p className="text-sm font-semibold text-[#2F6F4E]">
          Operator Dashboard
        </p>
      </div>
      <h1 className="text-4xl font-bold text-[#1C1E1A]">Welcome Back! 👋</h1>
      <p className="text-[#6B7280] mt-1">
        Here's what's happening with your treks today.
      </p>
    </motion.div>
  )
}
