'use client'

import { motion } from 'framer-motion'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color: string
  onClick?: () => void
}

export function StatCard({
  title,
  value,
  icon,
  color,
  onClick,
}: StatCardProps) {
  const formattedValue =
    typeof value === 'number' && value > 999
      ? value.toLocaleString('en-IN')
      : value

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl bg-white border border-[#E5E7EB] p-6 hover:shadow-xl transition-all duration-300 ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${color} 0%, transparent 100%)`,
        }}
      />

      {/* Icon background */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
          }}
        >
          <div style={{ color }}>{icon}</div>
        </div>
      </div>

      {/* Value */}
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-[#6B7280]">{title}</h3>
        <p className="text-3xl font-bold text-[#1C1E1A]">{formattedValue}</p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  )
}
