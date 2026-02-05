'use client'

import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useOperators } from '@/app/lib/hooks/operators/useOperators'
import OperatorCard from './OperatorCard'
import Link from 'next/link'

export default function FeaturedOperators() {
  // Fetch operators from API with approved status and isVerified filter
  const queryParams = useMemo(
    () => ({
      status: 'approved' as const,
      limit: 6,
    }),
    [],
  )

  const { data: apiData, isLoading, isError } = useOperators(queryParams)
  const operators = apiData?.operators || []

  // Sort by rating to show best operators first
  const featuredOperators = useMemo(() => {
    return [...operators]
      .sort(
        (a, b) =>
          b.averageRating * b.totalReviews - a.averageRating * a.totalReviews,
      )
      .slice(0, 6)
  }, [operators])

  return (
    <section className="py-8 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Compact on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <div className="hidden sm:inline-block bg-[#2F6F4E]/10 rounded-full px-4 py-2 mb-3 sm:mb-4">
            <span className="text-[#2F6F4E] font-semibold text-xs sm:text-sm">
              TRUSTED PARTNERS
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#1C1E1A] mb-2 sm:mb-4">
            Expert Operators
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto hidden sm:block">
            Connect with verified operators who bring years of experience
          </p>
        </motion.div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-8 sm:py-12">
            <div className="animate-spin rounded-full h-10 sm:h-12 w-10 sm:w-12 border-b-2 border-[#2F6F4E]"></div>
          </div>
        )}

        {/* Error State */}
        {isError && !isLoading && (
          <div className="text-center py-8 sm:py-12">
            <p className="text-base sm:text-lg text-[#DC2626] mb-2 sm:mb-4">
              Failed to load operators
            </p>
            <p className="text-sm sm:text-base text-[#6B7280]">Please try again later</p>
          </div>
        )}

        {/* Operators Grid - Responsive */}
        {!isLoading && !isError && featuredOperators.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
            {featuredOperators.map((operator, index) => (
              <OperatorCard
                key={operator.id}
                operator={operator}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && featuredOperators.length === 0 && (
          <div className="text-center py-8 sm:py-12">
            <p className="text-sm sm:text-lg text-[#6B7280]">
              No verified operators available at the moment
            </p>
          </div>
        )}

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <Link href="/operators">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-[#2F6F4E] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
            >
              <span>View All Operators</span>
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
