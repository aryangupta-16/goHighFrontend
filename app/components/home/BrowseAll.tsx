'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const browseCategories = [
  {
    title: 'All Treks',
    description: 'Browse our complete collection of adventures',
    icon: (
      <svg
        className="w-12 h-12"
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
    ),
    link: '/treks',
    gradient: 'from-blue-500 to-cyan-500',
    count: '500+',
  },
  {
    title: 'All Operators',
    description: 'Connect with verified trek operators',
    icon: (
      <svg
        className="w-12 h-12"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    link: '/operators',
    gradient: 'from-purple-500 to-pink-500',
    count: '150+',
  },
  {
    title: 'By Difficulty',
    description: 'Find treks matching your skill level',
    icon: (
      <svg
        className="w-12 h-12"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
    link: '/treks?filter=difficulty',
    gradient: 'from-orange-500 to-red-500',
    count: '4 Levels',
  },
  {
    title: 'By Location',
    description: 'Explore destinations around the world',
    icon: (
      <svg
        className="w-12 h-12"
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
    ),
    link: '/treks?filter=location',
    gradient: 'from-green-500 to-emerald-500',
    count: '50+ Countries',
  },
]

export default function BrowseAll() {
  return (
    <section className="py-8 sm:py-16 md:py-20 bg-gradient-to-br from-[#F7F8F5] to-white">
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
              DISCOVER MORE
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#1C1E1A] mb-2 sm:mb-4">
            Browse All Options
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto hidden sm:block">
            Find exactly what you're looking for with comprehensive options
          </p>
        </motion.div>

        {/* Categories Grid - 2 cols on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12 md:mb-16">
          {browseCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Link href={category.link}>
                <div className="group relative bg-white rounded-lg sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-md hover:shadow-lg sm:hover:shadow-2xl transition-all duration-300 h-full overflow-hidden">
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />

                  {/* Icon Container - Smaller on mobile */}
                  <div
                    className={`relative inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:w-20 sm:h-20 rounded-lg sm:rounded-2xl bg-gradient-to-br ${category.gradient} text-white mb-3 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <svg
                      className="w-6 h-6 sm:w-12 sm:h-12"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {category.title === 'All Treks' && (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      )}
                      {category.title === 'All Operators' && (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      )}
                      {category.title === 'By Difficulty' && (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      )}
                      {category.title === 'By Location' && (
                        <>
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
                        </>
                      )}
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="text-base sm:text-2xl font-bold text-[#1C1E1A] mb-1 sm:mb-3 group-hover:text-[#2F6F4E] transition-colors line-clamp-2">
                      {category.title}
                    </h3>
                    <p className="hidden sm:block text-gray-600 mb-3 sm:mb-4 text-xs sm:text-sm leading-relaxed">
                      {category.description}
                    </p>

                    {/* Count Badge */}
                    <div className="inline-block bg-[#F7F8F5] rounded-full px-2 py-1 sm:px-4 sm:py-1.5 text-[#2F6F4E] font-semibold text-xs sm:text-sm mb-2 sm:mb-4">
                      {category.count}
                    </div>

                    {/* Arrow - Hidden on mobile */}
                    <div className="hidden sm:flex items-center gap-2 text-[#2F6F4E] font-medium group-hover:gap-3 transition-all">
                      <span>Explore</span>
                      <svg
                        className="w-5 h-5"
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

                  {/* Corner Decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 transform translate-x-10 sm:translate-x-16 -translate-y-10 sm:-translate-y-16">
                    <div
                      className={`w-full h-full rounded-full bg-gradient-to-br ${category.gradient} opacity-10`}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Call to Action - Compact on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 sm:mt-12 md:mt-16 text-center bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 sm:w-64 sm:h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-64 sm:h-64 bg-white rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h3 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-sm sm:text-lg md:text-xl text-white/90 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto">
              Let us help you create a custom adventure tailored to you
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#2F6F4E] px-4 sm:px-8 py-2.5 sm:py-4 rounded-full font-semibold text-xs sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-1 sm:gap-2"
              >
                <span>Contact Us</span>
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
