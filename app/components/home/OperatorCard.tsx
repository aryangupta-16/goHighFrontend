'use client'

import { Operator } from '@/app/data/operators'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface OperatorCardProps {
  operator: Operator
  index: number
}

const gradients = [
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-orange-500 to-red-500',
  'from-green-500 to-emerald-500',
  'from-indigo-500 to-blue-500',
  'from-yellow-500 to-orange-500',
]

export default function OperatorCard({ operator, index }: OperatorCardProps) {
  const [imageError, setImageError] = useState(false)
  const gradient = gradients[index % gradients.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group"
    >
      <Link href={`/operators/${operator.slug || operator.id}`}>
        <div className="bg-white rounded-lg sm:rounded-2xl overflow-hidden shadow-md hover:shadow-lg sm:hover:shadow-2xl transition-all duration-300 h-full">
          {/* Header with Logo - Compact on mobile */}
          <div className="relative h-20 sm:h-32 bg-gradient-to-br from-[#2F6F4E] to-[#1a4029]">
            {/* Verified Badge - Smaller on mobile */}
            {operator.verifiedAt && (
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-white rounded-full p-0.5 sm:p-1.5 shadow-lg">
                <svg
                  className="w-3 h-3 sm:w-4 sm:h-4 text-[#2F6F4E]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}

            {/* Logo Container - Compact on mobile */}
            <div className="absolute -bottom-8 sm:-bottom-12 left-1/2 transform -translate-x-1/2">
              <div className="relative w-16 sm:w-24 h-16 sm:h-24 rounded-full border-3 sm:border-4 border-white shadow-lg sm:shadow-xl overflow-hidden bg-white">
                {imageError ? (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
                  >
                    <span className="text-white text-lg sm:text-2xl font-bold">
                      {operator.operatorName.charAt(0)}
                    </span>
                  </div>
                ) : (
                  <Image
                    src={operator.operatorLogo || ''}
                    alt={operator.operatorName}
                    fill
                    className="object-cover"
                    onError={() => setImageError(true)}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Content - Compact on mobile */}
          <div className="pt-12 sm:pt-16 px-3 sm:px-6 pb-3 sm:pb-6">
            {/* Name */}
            <h3 className="text-base sm:text-xl font-bold text-[#1C1E1A] text-center mb-1 sm:mb-2 group-hover:text-[#2F6F4E] transition-colors line-clamp-1">
              {operator.operatorName}
            </h3>

            {/* Region - Hidden on mobile */}
            <p className="hidden sm:block text-sm text-gray-600 text-center mb-3 sm:mb-4 line-clamp-1">
              {operator.operatingRegion || 'Multiple Regions'}
            </p>

            {/* Stats Grid - Compact on mobile */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-2 sm:mb-4 pb-2 sm:pb-4 border-b border-gray-100">
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-[#2F6F4E]">
                  {operator.totalOfferings}
                </div>
                <div className="text-xs text-gray-600">Offerings</div>
              </div>
              <div className="text-center border-x border-gray-100">
                <div className="text-lg sm:text-2xl font-bold text-[#2F6F4E]">
                  {operator.established || 'N/A'}
                </div>
                <div className="text-xs text-gray-600">Est.</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-xs sm:text-sm font-bold text-[#1C1E1A]">
                    {operator.averageRating.toFixed(1)}
                  </span>
                </div>
                <div className="text-xs text-gray-600 line-clamp-1">
                  {operator.totalReviews} reviews
                </div>
              </div>
            </div>

            {/* Location - Hidden on mobile */}
            <div className="hidden sm:flex items-center justify-center gap-2 text-sm text-gray-600 mb-3 sm:mb-4">
              <svg
                className="w-4 h-4"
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
              <span className="line-clamp-1">
                {operator.operatingRegion || 'Multiple Regions'}
              </span>
            </div>

            {/* Email - Hidden on mobile */}
            <p className="hidden sm:block text-sm text-gray-600 text-center mb-3 sm:mb-4 line-clamp-1">
              {operator.email}
            </p>

            {/* View Profile Button - Compact on mobile */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white py-2 sm:py-3 rounded-lg font-medium text-xs sm:text-base hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2"
            >
              <span>View Profile</span>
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
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
