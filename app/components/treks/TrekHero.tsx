'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface TrekHeroProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onQuickFilter?: (filterType: string, value: string) => void
}

export default function TrekHero({
  searchQuery,
  onSearchChange,
  onQuickFilter,
}: TrekHeroProps) {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Section */}
      <div className="relative h-[50vh] sm:h-[55vh] min-h-[400px] sm:min-h-[500px] w-full">
        {/* Background Image */}
        <Image
          src="/assets/hero_background.jpg"
          alt="Trek Hero Background"
          fill
          className="object-cover"
          priority
          quality={100}
          sizes="100vw"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-4 max-w-7xl mx-auto py-6 sm:py-8">
          {/* Title & Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-4 sm:mb-6"
          >
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-3">
              Discover Your Next Trek
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Explore incredible trekking adventures across the Indian Himalayas
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-3xl mb-3 sm:mb-4"
          >
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 sm:pl-6 flex items-center pointer-events-none">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by trek name, location, or difficulty..."
                value={searchQuery}
                onChange={e => onSearchChange(e.target.value)}
                className="w-full pl-12 sm:pl-16 pr-4 sm:pr-6 py-3 sm:py-5 rounded-xl sm:rounded-2xl text-sm sm:text-lg bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-[#2F6F4E] focus:outline-none shadow-2xl transition-all placeholder:text-gray-400"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute inset-y-0 right-0 pr-6 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>

            {/* Quick Filters */}
            {/* <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2 md:gap-3 mt-3 justify-center"
            >
              <button
                onClick={() => onQuickFilter?.('altitude', 'high')}
                className="px-3 md:px-4 py-1.5 md:py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-xs md:text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                🏔️ High Altitude
              </button>
              <button
                onClick={() => onQuickFilter?.('season', 'Spring')}
                className="px-3 md:px-4 py-1.5 md:py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-xs md:text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                🌸 Spring Treks
              </button>
              <button
                onClick={() => onQuickFilter?.('popular', 'true')}
                className="px-3 md:px-4 py-1.5 md:py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-xs md:text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                ⭐ Popular
              </button>
              <button
                onClick={() => onQuickFilter?.('difficulty', 'Easy')}
                className="px-3 md:px-4 py-1.5 md:py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-xs md:text-sm font-medium transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                👥 Beginner Friendly
              </button>
            </motion.div> */}
          </motion.div>
        </div>
      </div>

      {/* Stats Bar - Positioned outside hero section */}
      <div className="relative -mt-12 sm:-mt-16 pb-4 sm:pb-6">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-4 md:p-6">
              <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#2F6F4E]">
                    15+
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 mt-0.5 sm:mt-1">
                    Epic Treks
                  </div>
                </div>
                <div className="text-center border-x border-gray-200">
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#2F6F4E]">
                    8
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 mt-0.5 sm:mt-1">
                    Regions
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-[#2F6F4E]">
                    4.8★
                  </div>
                  <div className="text-xs md:text-sm text-gray-600 mt-1">
                    Avg Rating
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
