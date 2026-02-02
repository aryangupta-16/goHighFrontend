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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20">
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
      <motion.div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge with Ping Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block mb-6"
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

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Discover Your Next
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-green-200 to-yellow-300 bg-clip-text text-transparent animate-float">
              Great Adventure
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl sm:text-2xl text-white/95 mb-10 max-w-3xl mx-auto leading-relaxed font-light"
          >
            Connect with expert trek operators and explore breathtaking trails
            around the world.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mb-12"
          >
            {/* Search Form - Enhanced */}
            <motion.form
              onSubmit={handleSearch}
              className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 sm:p-7 shadow-xl max-w-3xl mx-auto border border-gray-200/70"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="space-y-4 sm:space-y-0">
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Find your perfect trek
                  </h3>
                  <p className="text-sm text-gray-600">Search by destination, difficulty, and season.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
                  {/* Search Input */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-700 mb-2 text-left tracking-wide">
                      Trek or region
                    </label>
                    <motion.input
                      type="text"
                      placeholder="Himalayan Trek, Rajasthan"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-[#2F6F4E] focus:ring-offset-2 transition-all font-medium placeholder:text-gray-400"
                    />
                  </div>

                  {/* Difficulty Filter */}
                  <motion.div whileHover={{ y: -2 }}>
                    <label className="block text-xs font-semibold text-gray-700 mb-2 text-left tracking-wide">
                      Difficulty
                    </label>
                    <select
                      value={filters.difficulty}
                      onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-[#2F6F4E] focus:ring-offset-2 text-sm font-medium transition-all hover:border-[#2F6F4E] cursor-pointer"
                    >
                      <option value="all">All Levels</option>
                      <option value="easy">Easy</option>
                      <option value="moderate">Moderate</option>
                      <option value="hard">Hard</option>
                    </select>
                  </motion.div>

                  {/* Season Filter */}
                  <motion.div whileHover={{ y: -2 }}>
                    <label className="block text-xs font-semibold text-gray-700 mb-2 text-left tracking-wide">
                      Season
                    </label>
                    <select
                      value={filters.season}
                      onChange={(e) => setFilters({ ...filters, season: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-[#2F6F4E] focus:ring-offset-2 text-sm font-medium transition-all hover:border-[#2F6F4E] cursor-pointer"
                    >
                      <option value="all">All Seasons</option>
                      <option value="spring">Spring</option>
                      <option value="summer">Summer</option>
                      <option value="autumn">Autumn</option>
                      <option value="winter">Winter</option>
                    </select>
                  </motion.div>

                  {/* Search Button */}
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="w-full h-12 bg-[#2F6F4E] text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-5 h-5"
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
                    <span className="font-semibold">Search</span>
                  </motion.button>
                </div>
              </div>
            </motion.form>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-16"
          >
            <Link href="/treks">
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: '0 25px 50px rgba(47, 111, 78, 0.4)',
                }}
                whileTap={{ scale: 0.97 }}
                className="group relative bg-gradient-to-r from-[#2F6F4E] to-[#265940] text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl transition-all duration-300 flex items-center gap-3 min-w-[220px] justify-center overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#265940] to-[#1e4630] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative">Explore Treks</span>
                <svg
                  className="w-6 h-6 group-hover:translate-x-2 transition-transform relative"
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

            <Link href="/operators">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.97 }}
                className="group relative bg-white/15 backdrop-blur-md border-2 border-white/40 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/25 transition-all duration-300 flex items-center gap-3 min-w-[220px] justify-center shadow-xl"
              >
                <span>Find Operators</span>
                <svg
                  className="w-6 h-6 group-hover:translate-x-2 transition-transform"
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

          {/* Stats with Animated Counters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            {[
              { value: '500+', label: 'Epic Treks' },
              { value: '150+', label: 'Expert Operators' },
              { value: '50K+', label: 'Happy Adventurers' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                className="text-center relative group"
              >
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative py-4">
                  <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-sm sm:text-base font-medium">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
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
