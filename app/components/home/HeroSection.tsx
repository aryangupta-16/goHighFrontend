'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroSection() {
  const router = useRouter()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({ width: 1, height: 1 })
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    difficulty: 'all',
    region: 'all',
    season: 'all',
  })
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  useEffect(() => {
    // Set initial window size
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery) params.append('q', searchQuery)
    if (filters.difficulty !== 'all') params.append('difficulty', filters.difficulty)
    if (filters.region !== 'all') params.append('region', filters.region)
    if (filters.season !== 'all') params.append('season', filters.season)
    
    const queryString = params.toString()
    router.push(`/treks${queryString ? '?' + queryString : ''}`)
  }

  const gradientX = (mousePosition.x / windowSize.width) * 100
  const gradientY = (mousePosition.y / windowSize.height) * 100

  return (
    <section className="relative overflow-hidden pt-16 pb-6 sm:pt-20 sm:pb-12 md:min-h-screen md:flex md:items-center md:justify-center md:pt-20 md:pb-16">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/assets/hero_background.jpg"
          alt="Mountain landscape"
          fill
          className="object-cover"
          priority
          quality={100}
          sizes="100vw"
        />
        {/* Dynamic gradient overlay that follows mouse */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${gradientX}% ${gradientY}%, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.6) 100%)`,
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge with Ping Animation - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="hidden sm:inline-block mb-4 sm:mb-6"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#2F6F4E]/20 to-[#2F6F4E]/10 backdrop-blur-md border border-[#2F6F4E]/30 shadow-lg">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F6F4E] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2F6F4E]" />
              </span>
              <span className="text-sm font-semibold text-white">
                500+ Mountain Treks Available
              </span>
            </div>
          </motion.div>

          {/* Main Heading - Compact on mobile */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-4 leading-tight"
          >
            Discover Your Next
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-green-200 to-yellow-300 bg-clip-text text-transparent animate-float">
              Adventure
            </span>
          </motion.h1>

          {/* Tagline - One line max on mobile */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hidden sm:block text-lg sm:text-xl text-white/95 mb-6 sm:mb-10 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Connect with expert trek operators and explore breathtaking trails
            around the world.
          </motion.p>

          {/* Search Form - Compact on mobile */}
          <motion.form
            onSubmit={handleSearch}
            className="bg-white/95 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-6 shadow-lg max-w-3xl mx-auto border border-gray-200/70 mb-4 sm:mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="space-y-2 sm:space-y-4">
              {/* Header - Hidden on mobile */}
              <div className="hidden sm:block mb-4 sm:mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Find your perfect trek
                </h3>
                <p className="text-sm text-gray-600">Search by destination, difficulty, and season.</p>
              </div>

              {/* Mobile: Single line search + filters stacked */}
              {/* Desktop: 5-column grid */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 sm:gap-3 items-end">
                {/* Search Input - Full width on mobile */}
                <div className="sm:col-span-2">
                  <label className="hidden sm:block text-xs font-semibold text-gray-700 mb-2 text-left tracking-wide">
                    Trek or region
                  </label>
                  <motion.input
                    type="text"
                    placeholder="Trek, region..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-[#2F6F4E] text-sm sm:text-base transition-all font-medium placeholder:text-gray-400"
                  />
                </div>

                {/* Difficulty Filter - Small on mobile */}
                <motion.div>
                  <label className="hidden sm:block text-xs font-semibold text-gray-700 mb-2 text-left tracking-wide">
                    Difficulty
                  </label>
                  <select
                    value={filters.difficulty}
                    onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
                    className="w-full px-2 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] text-xs sm:text-sm font-medium transition-all cursor-pointer"
                  >
                    <option value="all">All</option>
                    <option value="easy">Easy</option>
                    <option value="moderate">Moderate</option>
                    <option value="hard">Hard</option>
                  </select>
                </motion.div>

                {/* Season Filter - Small on mobile */}
                <motion.div>
                  <label className="hidden sm:block text-xs font-semibold text-gray-700 mb-2 text-left tracking-wide">
                    Season
                  </label>
                  <select
                    value={filters.season}
                    onChange={(e) => setFilters({ ...filters, season: e.target.value })}
                    className="w-full px-2 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] text-xs sm:text-sm font-medium transition-all cursor-pointer"
                  >
                    <option value="all">All</option>
                    <option value="spring">Spring</option>
                    <option value="summer">Summer</option>
                    <option value="autumn">Autumn</option>
                    <option value="winter">Winter</option>
                  </select>
                </motion.div>

                {/* Search Button - Compact on mobile */}
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full h-10 sm:h-12 bg-[#2F6F4E] text-white rounded-lg sm:rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <span className="hidden sm:inline font-semibold">Search</span>
                </motion.button>
              </div>
            </div>
          </motion.form>

          {/* CTA Buttons - Stack on mobile, row on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-6 sm:mb-12"
          >
            <Link href="/treks" className="w-full sm:w-auto">
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: '0 25px 50px rgba(47, 111, 78, 0.4)',
                }}
                whileTap={{ scale: 0.97 }}
                className="group relative bg-gradient-to-r from-[#2F6F4E] to-[#265940] text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-xl transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 overflow-hidden w-full sm:w-auto"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#265940] to-[#1e4630] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative">Explore Treks</span>
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform relative"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </motion.button>
            </Link>

            <Link href="/operators" className="w-full sm:w-auto hidden sm:block">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.97 }}
                className="group relative bg-white/15 backdrop-blur-md border-2 border-white/40 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white/25 transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 shadow-xl w-full sm:w-auto"
              >
                <span>Find Operators</span>
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats - Single horizontal strip, compact on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex justify-center gap-4 sm:gap-8 max-w-3xl mx-auto px-2"
          >
            {[
              { value: '500+', label: 'Treks' },
              { value: '150+', label: 'Operators' },
              { value: '50K+', label: 'Users' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                className="text-center flex-1"
              >
                <div className="text-2xl sm:text-4xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-white/70 text-xs sm:text-sm font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator - Hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-white/60 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-medium">Scroll to explore</span>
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
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
