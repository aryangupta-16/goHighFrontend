'use client'

import { TrekDifficulty, TrekResponseDto } from '@/app/lib/api/types'
import { trackTrekClicked } from '@/app/lib/utils/analytics'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

interface TrekListCardProps {
  trek: TrekResponseDto & { tags?: string[] }
  index: number
}

const difficultyColors: Record<TrekDifficulty, string> = {
  easy: 'bg-green-100 text-green-700 border-green-300',
  moderate: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  hard: 'bg-orange-100 text-orange-700 border-orange-300',
  expert: 'bg-red-100 text-red-700 border-red-300',
}

const difficultyLabels: Record<TrekDifficulty, string> = {
  easy: 'Easy',
  moderate: 'Moderate',
  hard: 'Hard',
  expert: 'Expert',
}

export default function TrekListCard({ trek, index }: TrekListCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [imageError, setImageError] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Build images array with fallback, normalizing to strings and filtering out empty values
  const normalizedImages = (trek.images || [])
    .map(img => img?.imageUrl)
    .filter(
      (img): img is string => typeof img === 'string' && img.trim() !== '',
    )

  const images = [
    ...normalizedImages,
    ...(trek.mainImage ? [trek.mainImage] : []),
  ].filter((img): img is string => typeof img === 'string' && img.trim() !== '')

  const hasValidImage = images.length > 0
  const currentImage = hasValidImage ? images[currentImageIndex] : null

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex(prev => (prev + 1) % images.length)
  }

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex(prev => (prev - 1 + images.length) % images.length)
  }

  const goToImage = (index: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex(index)
  }

  const formatAltitude = (altitude: number) => {
    return altitude.toLocaleString('en-IN') + ' ft'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Link
        href={`/treks/${trek.slug || trek.id}`}
        onClick={() => trackTrekClicked(trek.id, trek.title)}
      >
        <motion.div
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
          className="bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer group h-full flex flex-col hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#2F6F4E]/20"
        >
          {/* Image Carousel */}
          <div className="relative w-full h-48 sm:h-64 overflow-hidden bg-gradient-to-br from-[#2F6F4E] to-[#1C4532]">
            {/* Main Image */}
            {!imageError && hasValidImage && currentImage ? (
              <motion.div
                animate={{ scale: isHovered ? 1.1 : 1 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full"
              >
                <Image
                  src={currentImage}
                  alt={trek.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              </motion.div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center">
                  <svg
                    className="w-16 h-16 mx-auto mb-2 opacity-50"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-sm opacity-75">{trek.title}</p>
                </div>
              </div>
            )}

            {/* Popular Badge */}
            {trek.isPopular && (
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                <svg
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Popular
              </div>
            )}

            {/* Carousel Controls - Only show if multiple images */}
            {images.length > 1 && (
              <>
                {/* Previous Button */}
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                >
                  <svg
                    className="w-5 h-5 text-gray-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                {/* Next Button */}
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
                >
                  <svg
                    className="w-5 h-5 text-gray-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Dots Indicator */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={e => goToImage(idx, e)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        idx === currentImageIndex
                          ? 'bg-white w-4'
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Content */}
          <div className="p-4 sm:p-5 flex-1 flex flex-col">
            {/* Name & Location */}
            <div className="mb-2 sm:mb-3">
              <h3 className="text-base sm:text-lg font-bold text-[#1C1E1A] mb-1 group-hover:text-[#2F6F4E] transition-colors line-clamp-1">
                {trek.title}
              </h3>
              <div className="flex items-center text-xs sm:text-sm text-gray-600">
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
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
                <span className="line-clamp-1">{trek.location}</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
              {/* Duration */}
              <div className="bg-gray-50 rounded-lg p-2 sm:p-2.5">
                <div className="text-xs text-gray-600 mb-0.5">Duration</div>
                <div className="text-xs sm:text-sm font-semibold text-[#1C1E1A]">
                  {trek.duration}
                </div>
              </div>

              {/* Altitude */}
              <div className="bg-gray-50 rounded-lg p-2 sm:p-2.5">
                <div className="text-xs text-gray-600 mb-0.5">Max Altitude</div>
                <div className="text-xs sm:text-sm font-semibold text-[#1C1E1A]">
                  {formatAltitude(trek.altitude)}
                </div>
              </div>
            </div>

            {/* Difficulty & Rating */}
            <div className="flex items-center justify-between mb-4">
              {/* Difficulty Badge */}
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColors[trek.difficulty]}`}
              >
                {difficultyLabels[trek.difficulty]}
              </span>
            </div>

            {/* Tags */}
            {trek.tags && trek.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {trek.tags.slice(0, 2).map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-lg text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
                {trek.tags.length > 2 && (
                  <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                    +{trek.tags.length - 2}
                  </span>
                )}
              </div>
            )}

            {/* CTA */}
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
              <div className="text-sm text-gray-600">
                See operator offerings
              </div>
              <button className="px-5 py-2.5 bg-[#2F6F4E] text-white rounded-xl font-medium hover:bg-[#265940] transition-all hover:shadow-lg">
                View Details
              </button>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
