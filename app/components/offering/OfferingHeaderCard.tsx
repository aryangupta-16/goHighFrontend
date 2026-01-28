'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Share2, Star, Users, Calendar, MapPin, Zap } from 'lucide-react'

interface OfferingHeaderCardProps {
  title: string
  rating?: number
  reviewCount?: number
  difficulty?: 'Easy' | 'Moderate' | 'Difficult' | 'Very Difficult'
  duration?: string
  groupSize?: string
  accommodation?: string
  bestFor?: string
  operator?: {
    name: string
    logo?: string
  }
  tags?: string[]
  isSaved?: boolean
  onShare?: () => void
  onSave?: () => void
}

const difficultyConfig: Record<string, { color: string; bg: string }> = {
  Easy: { color: '#10B981', bg: 'bg-emerald-50' },
  Moderate: { color: '#F59E0B', bg: 'bg-amber-50' },
  Difficult: { color: '#EF4444', bg: 'bg-red-50' },
  'Very Difficult': { color: '#8B5CF6', bg: 'bg-purple-50' },
}

export default function OfferingHeaderCard({
  title,
  rating,
  reviewCount,
  difficulty = 'Moderate',
  duration = '6 Days',
  groupSize = '6-15 people',
  accommodation = 'Guesthouses & Camps',
  bestFor,
  operator,
  tags,
  isSaved = false,
  onShare,
  onSave,
}: OfferingHeaderCardProps) {
  const diffConfig = difficultyConfig[difficulty] || difficultyConfig.Moderate

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-2xl p-6 shadow-md space-y-6"
    >
      {/* Header with Title and Actions */}
      <motion.div variants={itemVariants} className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{title}</h1>
          {operator && (
            <p className="text-gray-600">
              Organized by <span className="font-semibold text-[#2F6F4E]">{operator.name}</span>
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onShare}
            className="p-3 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Share2 className="w-6 h-6 text-gray-600" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSave}
            className="p-3 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Heart
              className={`w-6 h-6 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </motion.button>
        </div>
      </motion.div>

      {/* Rating and Reviews */}
      {rating && reviewCount !== undefined && (
        <motion.div variants={itemVariants} className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <div>
            <span className="font-bold text-gray-900">{rating}</span>
            <span className="text-gray-600 ml-2">({reviewCount} reviews)</span>
          </div>
        </motion.div>
      )}

      {/* Tags */}
      {tags && tags.length > 0 && (
        <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.05 }}
              className="px-3 py-1 bg-green-100 text-[#2F6F4E] font-semibold text-sm rounded-full"
              >
                {tag}
              </motion.span>
            ))}
        </motion.div>
      )}

      {/* Key Details Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {/* Duration */}
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200 cursor-default"
        >
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <p className="text-xs font-semibold text-gray-600">Duration</p>
          </div>
          <p className="text-xl font-bold text-blue-900">{duration}</p>
        </motion.div>

        {/* Difficulty */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`${diffConfig.bg} rounded-xl p-4 border-2 cursor-default`}
          style={{ borderColor: diffConfig.color }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5" style={{ color: diffConfig.color }} />
            <p className="text-xs font-semibold text-gray-600">Difficulty</p>
          </div>
          <p className="text-xl font-bold" style={{ color: diffConfig.color }}>
            {difficulty}
          </p>
        </motion.div>

        {/* Group Size */}
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200 cursor-default"
        >
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-purple-600" />
            <p className="text-xs font-semibold text-gray-600">Group Size</p>
          </div>
          <p className="text-xl font-bold text-purple-900">{groupSize}</p>
        </motion.div>

        {/* Accommodation */}
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200 cursor-default"
        >
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-orange-600" />
            <p className="text-xs font-semibold text-gray-600">Stay</p>
          </div>
          <p className="text-sm font-bold text-orange-900 line-clamp-2">{accommodation}</p>
        </motion.div>
      </motion.div>

      {/* Best For */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200"
      >
        <p className="text-sm font-semibold text-gray-600 mb-2">Perfect for</p>
        <p className="text-lg font-bold text-[#2F6F4E]">{bestFor}</p>
      </motion.div>
    </motion.div>
  )
}
