'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { featuredTreks } from '@/app/data/treks'
import { useTreks } from '@/app/lib/hooks/treks/useTreks'
import TrekCard from './TrekCard'
import Link from 'next/link'

export default function FeaturedTreks() {
  const { data: apiTreks, isLoading, isError } = useTreks()

  // Use only API data
  const treks = apiTreks || []
  return (
    <section className="py-8 sm:py-16 md:py-20 bg-[#F7F8F5]">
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
              FEATURED ADVENTURES
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#1C1E1A] mb-2 sm:mb-4">
            Popular Treks
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto hidden sm:block">
            Handpicked adventures that offer unforgettable experiences
          </p>
        </motion.div>

        {/* Treks Grid - Optimized for mobile */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-64 sm:h-96 bg-white rounded-lg sm:rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-8 sm:py-12 text-gray-600">
            <p>Unable to load treks. Please try again later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
            {treks.slice(0, 6).map((trek, index) => (
              <TrekCard key={trek.id} trek={trek} index={index} />
            ))}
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
          <Link href="/treks">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-[#2F6F4E] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
            >
              <span>View All Treks</span>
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
