'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Star, MapPin, Zap, Calendar, Flag } from 'lucide-react'

interface TrekHeaderCardProps {
  title: string
  location: string
  difficulty: string
  duration: string
  altitude: number
  rating?: number
  reviewCount?: number
  isPopular?: boolean
  bestSeason?: string
}

export default function TrekHeaderCard({
  title,
  location,
  difficulty,
  duration,
  altitude,
  rating = 4.8,
  reviewCount = 234,
  isPopular = false,
  bestSeason = 'Mar - May',
}: TrekHeaderCardProps) {
  const getDifficultyColor = (diff: string) => {
    const lower = diff.toLowerCase()
    if (lower === 'easy') return 'text-green-600 bg-green-50'
    if (lower === 'moderate') return 'text-yellow-600 bg-yellow-50'
    if (lower === 'hard') return 'text-orange-600 bg-orange-50'
    return 'text-red-600 bg-red-50'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-lg p-8 mb-8"
    >
      {/* Title Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{title}</h2>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{location}</span>
            </div>
          </div>
          {isPopular && (
            <div className="flex-shrink-0 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold rounded-full text-sm shadow-md">
              ⭐ Popular
            </div>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="font-bold text-gray-900">{rating}</span>
          <span className="text-gray-600">({reviewCount} reviews)</span>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-gray-600 font-semibold mb-2">Duration</p>
          <p className="text-2xl font-bold text-blue-600">{duration}</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className={`rounded-xl p-6 hover:shadow-md transition-shadow ${getDifficultyColor(difficulty)}`}
        >
          <p className="text-sm font-semibold mb-2">Difficulty</p>
          <p className="text-2xl font-bold capitalize">{difficulty}</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-gray-600 font-semibold mb-2">Max Altitude</p>
          <p className="text-2xl font-bold text-purple-600">
            {(altitude / 1000).toFixed(1)}k ft
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 hover:shadow-md transition-shadow"
        >
          <p className="text-sm text-gray-600 font-semibold mb-2">Best Season</p>
          <p className="text-2xl font-bold text-green-600">{bestSeason}</p>
        </motion.div>
      </div>
    </motion.div>
  )
}
