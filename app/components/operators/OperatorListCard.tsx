'use client'

import { Operator } from '@/app/data/operators'
import { trackOperatorClicked } from '@/app/lib/utils/analytics'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface OperatorListCardProps {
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

export default function OperatorListCard({
  operator,
  index,
}: OperatorListCardProps) {
  const [imageError, setImageError] = useState(false)
  const gradient = gradients[index % gradients.length]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <Link
        href={`/operators/${operator.slug || operator.id}`}
        onClick={() => trackOperatorClicked(operator.id, operator.operatorName)}
      >
        <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 h-full border border-gray-100">
          {/* Logo Section */}
          <div className="p-4 sm:p-6 pb-3 sm:pb-4">
            <div className="flex items-start gap-3 sm:gap-4">
              {/* Logo */}
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl overflow-hidden flex-shrink-0 bg-white border border-gray-100 shadow-sm">
                {imageError ? (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
                  >
                    <span className="text-white text-xl font-bold">
                      {operator.operatorName.charAt(0)}
                    </span>
                  </div>
                ) : (
                  <Image
                    src={operator.operatorLogo || '/placeholder-logo.png'}
                    alt={operator.operatorName}
                    fill
                    className="object-cover"
                    onError={() => setImageError(true)}
                  />
                )}
              </div>

              {/* Name & Verification */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#1C1E1A] group-hover:text-[#2F6F4E] transition-colors line-clamp-2">
                    {operator.operatorName}
                  </h3>
                  {operator.verifiedAt && (
                    <div className="flex-shrink-0 bg-[#2F6F4E]/10 rounded-full p-1">
                      <svg
                        className="w-4 h-4 text-[#2F6F4E]"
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
                </div>
                <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-semibold text-[#1C1E1A]">
                      {operator.averageRating.toFixed(1)}
                    </span>
                    <span className="text-gray-500">
                      ({operator.totalReviews})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="px-4 sm:px-6 pb-3 sm:pb-4">
            {operator.operatingRegion && (
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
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
                <span>{operator.operatingRegion}</span>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="bg-gray-50 rounded-lg p-2 sm:p-3">
                <div className="text-xs text-gray-600 mb-1">Experiences</div>
                <div className="text-base sm:text-lg font-bold text-[#2F6F4E]">
                  {operator.totalOfferings}
                </div>
              </div>
              {operator.established && (
                <div className="bg-gray-50 rounded-lg p-2 sm:p-3">
                  <div className="text-xs text-gray-600 mb-1">Established</div>
                  <div className="text-base sm:text-lg font-bold text-[#2F6F4E]">
                    {operator.established}
                  </div>
                </div>
              )}
            </div>

            {/* View Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white py-2 sm:py-2.5 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm"
            >
              <span>View Operator</span>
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
