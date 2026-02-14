'use client'

import { TrekDifficulty, TrekResponseDto } from '@/app/lib/api/types'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface TrekCardProps {
  trek: TrekResponseDto
  index: number
}

const difficultyColors: Record<TrekDifficulty, string> = {
  easy: 'bg-green-100 text-green-800',
  moderate: 'bg-yellow-100 text-yellow-800',
  hard: 'bg-orange-100 text-orange-800',
  expert: 'bg-red-100 text-red-800',
}

const difficultyLabels: Record<TrekDifficulty, string> = {
  easy: 'Easy',
  moderate: 'Moderate',
  hard: 'Hard',
  expert: 'Expert',
}

const gradients = [
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-orange-500 to-red-500',
  'from-green-500 to-emerald-500',
  'from-indigo-500 to-blue-500',
  'from-yellow-500 to-orange-500',
]

export default function TrekCard({ trek, index }: TrekCardProps) {
  const [imageError, setImageError] = useState(false)
  const gradient = gradients[index % gradients.length]

  // Limit description to 70 words
  const truncateDescription = (text: string, wordLimit: number) => {
    const words = text.split(' ')
    if (words.length <= wordLimit) return text
    return words.slice(0, wordLimit).join(' ') + '...'
  }

  const displayDescription = truncateDescription(trek.description, 50)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
    >
      <Link href={`/treks/${trek.slug || trek.id}`}>
        <div className="bg-white rounded-lg sm:rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
          {/* Image Container - Compact on mobile */}
          <div className="relative h-40 sm:h-64 overflow-hidden">
            {imageError ? (
              <div
                className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
              >
                <div className="text-center text-white p-4">
                  <svg
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 opacity-80"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-xs sm:text-sm font-medium opacity-90 line-clamp-1">
                    {trek.title}
                  </p>
                </div>
              </div>
            ) : (
              <Image
                src={trek.mainImage}
                alt={trek.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                onError={() => setImageError(true)}
              />
            )}
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Difficulty Badge - Smaller on mobile */}
            <div className="absolute top-2 right-2 sm:top-4 sm:right-4">
              <span
                className={`px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-semibold ${difficultyColors[trek.difficulty]}`}
              >
                {difficultyLabels[trek.difficulty]}
              </span>
            </div>

            {/* Altitude Tag - Hidden on mobile, shown on desktop */}
            <div className="hidden sm:block absolute bottom-4 right-4 bg-white rounded-lg px-3 py-2 shadow-lg">
              <div className="text-xs text-gray-600">Altitude</div>
              <div className="text-lg font-bold text-[#2F6F4E]">
                {trek.altitude} ft
              </div>
            </div>
          </div>

          {/* Content - Compact on mobile */}
          <div className="p-3 sm:p-6">
            {/* Title - Smaller on mobile */}
            <h3 className="text-base sm:text-xl font-bold text-[#1C1E1A] mb-1 sm:mb-2 group-hover:text-[#2F6F4E] transition-colors line-clamp-2">
              {trek.title}
            </h3>

            {/* Location & Duration - Single line, compact */}
            <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
              <div className="flex items-center gap-0.5 sm:gap-1 flex-1 min-w-0">
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="truncate">{trek.location}</span>
              </div>
              <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{trek.duration}</span>
              </div>
            </div>

            {/* Description - Hidden on mobile */}
            <p className="hidden sm:block text-sm text-gray-600 mb-4">
              {displayDescription}
            </p>

            {/* Status & Altitude - Compact footer */}
            <div className="flex items-center justify-between pt-2 sm:pt-4 border-t border-gray-100 sm:border-t">
              <div className="flex items-center gap-1">
                <svg
                  className="w-3 h-3 sm:w-5 sm:h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
                <span className="font-semibold text-xs sm:text-base text-[#1C1E1A]">
                  {trek.altitude} ft
                </span>
              </div>

              {/* View Details Link - Subtle on mobile */}
              <div className="flex items-center gap-0.5 sm:gap-1 text-[#2F6F4E] font-medium text-xs sm:text-sm group-hover:gap-2 sm:group-hover:gap-2 transition-all">
                <span className="hidden sm:inline">View Details</span>
                <span className="sm:hidden">View</span>
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
