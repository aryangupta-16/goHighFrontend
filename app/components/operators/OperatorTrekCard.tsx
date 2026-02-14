'use client'

import { Trek } from '@/app/data/treks'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface OperatorTrekCardProps {
  trek: Trek
  operatorPrice?: number
  offeringId?: string
  index: number
}

export default function OperatorTrekCard({
  trek,
  operatorPrice,
  offeringId,
  index,
}: OperatorTrekCardProps) {
  const [imageError, setImageError] = useState(false)
  const linkHref = offeringId
    ? `/offering/${offeringId}`
    : `/treks/${trek.slug || trek.id}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={linkHref}>
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden cursor-pointer group h-full flex flex-col"
        >
          {/* Image */}
          <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-[#2F6F4E] to-[#1C4532]">
            {!imageError ? (
              <Image
                src={trek.mainImage}
                alt={trek.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                onError={() => setImageError(true)}
              />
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

            {/* Type Badge */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-[#2F6F4E]">
              Trek
            </div>

            {/* Popular Badge */}
            {trek.isPopular && (
              <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                <svg
                  className="w-3.5 h-3.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Popular
              </div>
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

            {/* Stats */}
            <div className="flex items-center justify-between mb-4 text-sm">
              <div className="flex items-center gap-4">
                <span className="text-gray-600">{trek.duration}</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    trek.difficulty === 'easy'
                      ? 'bg-green-100 text-green-700'
                      : trek.difficulty === 'moderate'
                        ? 'bg-yellow-100 text-yellow-700'
                        : trek.difficulty === 'hard'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-red-100 text-red-700'
                  }`}
                >
                  {trek.difficulty.charAt(0).toUpperCase() +
                    trek.difficulty.slice(1)}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <svg
                  className="w-4 h-4 text-gray-400"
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
                <span className="text-sm font-semibold text-gray-900">
                  {trek.altitude}m
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
              {operatorPrice && (
                <div>
                  <div className="text-xs text-gray-600">Starting from</div>
                  <div className="text-xl font-bold text-[#2F6F4E]">
                    ₹{operatorPrice.toLocaleString('en-IN')}
                  </div>
                </div>
              )}
              <button className="px-5 py-2.5 bg-[#2F6F4E] text-white rounded-xl font-medium hover:bg-[#265940] transition-all hover:shadow-lg">
                View Trek
              </button>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
