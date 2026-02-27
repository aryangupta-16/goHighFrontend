'use client'

import { motion } from 'framer-motion'
import { AlertCircle, Clock, MapPin } from 'lucide-react'

interface StickyInfoBarProps {
  trekName: string
  difficulty: string
  duration: string
  location: string
  isVisible: boolean
}

export default function StickyInfoBar({
  trekName,
  difficulty,
  duration,
  location,
  isVisible,
}: StickyInfoBarProps) {
  const getDifficultyColor = (diff: string) => {
    const lower = diff.toLowerCase()
    if (lower === 'easy') return 'bg-green-100 text-green-800'
    if (lower === 'moderate') return 'bg-yellow-100 text-yellow-800'
    if (lower === 'hard') return 'bg-orange-100 text-orange-800'
    return 'bg-red-100 text-red-800'
  }

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-60 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Left Section - Trek Info */}
          <div className="flex items-center gap-4 min-w-0">
            <div className="shrink-0">
              <svg
                className="w-6 h-6 text-[#2F6F4E]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 4.804A7.968 7.968 0 005.5 4m13 0a7.968 7.968 0 00-3.5.804m0 6.456a7.968 7.968 0 00-3.5-.804m13 0a7.968 7.968 0 00-3.5-.804m0 6.456a7.968 7.968 0 00-3.5.804m0 6.456a7.97 7.97 0 01-3.5-.804m13 0a7.97 7.97 0 01-3.5-.804"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-gray-900 truncate">
                {trekName}
              </h3>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {location}
              </p>
            </div>
          </div>

          {/* Center Section - Quick Stats */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold text-gray-900">
                {duration}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-gray-600" />
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${getDifficultyColor(difficulty)}`}
              >
                {difficulty}
              </span>
            </div>
          </div>

          {/* Right Section - CTA Button */}
          <div className="shrink-0">
            <button className="px-6 py-2.5 bg-linear-to-r from-[#2F6F4E] to-[#1e4d38] text-white font-bold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm whitespace-nowrap">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
