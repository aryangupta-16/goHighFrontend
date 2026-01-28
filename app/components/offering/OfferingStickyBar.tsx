'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Calendar } from 'lucide-react'

interface OfferingStickyBarProps {
  title: string
  operatorName?: string
  startingPrice: number
  nextDeparture?: string
  duration?: string
  visible: boolean
  onBookClick?: () => void
}

export default function OfferingStickyBar({
  title,
  operatorName,
  startingPrice,
  nextDeparture,
  duration,
  visible,
  onBookClick,
}: OfferingStickyBarProps) {
  if (!visible) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Left: Title & Operator */}
        <div className="flex-1 min-w-0">
          <h2 className="font-bold text-gray-900 text-lg truncate">{title}</h2>
          {operatorName && <p className="text-xs text-gray-600 truncate">{operatorName}</p>}
        </div>

        {/* Center: Quick Info */}
        <div className="hidden md:flex items-center gap-6">
          {duration && (
            <div className="text-sm">
              <p className="text-xs text-gray-600">Duration</p>
              <p className="font-semibold text-gray-900">{duration}</p>
            </div>
          )}
          {nextDeparture && (
            <div className="text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#2F6F4E]" />
              <div>
                <p className="text-xs text-gray-600">Next Departure</p>
                <p className="font-semibold text-gray-900">{nextDeparture}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Price & CTA */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-gray-600">Starting from</p>
            <p className="text-xl font-bold text-[#2F6F4E]">
              ₹{startingPrice.toLocaleString('en-IN')}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBookClick}
            className="px-6 py-2 bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] text-white font-bold rounded-lg whitespace-nowrap"
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
