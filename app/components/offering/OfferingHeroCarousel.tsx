'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, MapPin, Calendar } from 'lucide-react'

interface OfferingHeroCarouselProps {
  images: string[]
  operatorLogo?: string
  operatorName: string
  operatorRating?: number
  operatorReviewCount: number
  price: number
}

export default function OfferingHeroCarousel({
  images,
  operatorLogo,
  operatorName,
  operatorRating,
  operatorReviewCount,
  price,
}: OfferingHeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const validImages = images && images.length > 0 ? images : ['/assets/hero_background.jpg']

  React.useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % validImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay, validImages.length])

  const goToPrevious = () => {
    setAutoPlay(false)
    setCurrentIndex(prev => (prev - 1 + validImages.length) % validImages.length)
  }

  const goToNext = () => {
    setAutoPlay(false)
    setCurrentIndex(prev => (prev + 1) % validImages.length)
  }

  const goToSlide = (index: number) => {
    setAutoPlay(false)
    setCurrentIndex(index)
  }

  return (
    <div
      className="relative w-full h-[400px] md:h-[480px] lg:h-[550px] overflow-hidden bg-black"
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      {/* Background Images with Zoom Effect */}
      <AnimatePresence mode="wait">
        {validImages.map((image, index) => (
          <motion.div
            key={`${index}-${image}`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ 
              opacity: index === currentIndex ? 1 : 0,
              scale: index === currentIndex ? 1 : 1.05
            }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Gradient Overlays - Modern Multi-layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

      {/* Top Section - Title & Quick Info */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 z-10 pt-6 md:pt-8 px-6 md:px-8 lg:px-12"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-2">
              Featured Experience
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight max-w-2xl drop-shadow-lg">
              Himalayan <span className="bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">Adventure</span>
            </h1>
          </div>
          {/* Image Counter */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden md:block px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all"
          >
            <p className="text-white text-sm font-semibold">
              <span className="text-xl font-black">{currentIndex + 1}</span>
              <span className="text-white/60 ml-1">of {validImages.length}</span>
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Center - Main CTA Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden lg:block"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 bg-white text-[#2F6F4E] font-black text-lg rounded-full shadow-2xl hover:shadow-2xl transition-all backdrop-blur-sm"
        >
          Explore Now
        </motion.button>
      </motion.div>

      {/* Bottom Section - Operator Card & Price */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4 md:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row items-end gap-4 justify-between">
          {/* Left - Operator Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="w-full lg:w-80 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl overflow-hidden border border-white/20 hover:shadow-2xl transition-all"
          >
            <div className="p-5 space-y-4">
              {/* Operator Info Header */}
              <div className="flex items-start gap-3">
                {operatorLogo ? (
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    src={operatorLogo}
                    alt={operatorName}
                    className="w-14 h-14 rounded-lg object-cover ring-2 ring-emerald-200 flex-shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#2F6F4E] to-[#1e4d38] flex-shrink-0" />
                )}
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-base leading-tight">{operatorName}</h3>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">Trusted Since 2015</p>
                </div>
              </div>

              {/* Rating Bar */}
              {operatorRating ? (
                <div className="flex items-center gap-2 pb-3 border-b border-gray-200">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(operatorRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <div>
                    <span className="font-bold text-gray-900">{operatorRating}</span>
                    <span className="text-gray-600 text-sm ml-2">({operatorReviewCount})</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 pb-3 border-b border-gray-200">
                  <span className="text-gray-600 text-sm font-semibold">
                    {operatorReviewCount} reviews
                  </span>
                </div>
              )}

              {/* Features */}
              <div className="grid grid-cols-2 gap-3">
                <motion.div whileHover={{ y: -2 }} className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#2F6F4E]" />
                  <span className="text-sm text-gray-700 font-semibold">6-8 Days</span>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#2F6F4E]" />
                  <span className="text-sm text-gray-700 font-semibold">Himalaya</span>
                </motion.div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-4 py-3 bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] text-white font-bold rounded-lg hover:shadow-lg transition-all text-sm"
              >
                View Operator Profile →
              </motion.button>
            </div>
          </motion.div>

          {/* Right - Price Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="hidden lg:block text-right"
          >
            <p className="text-white/80 text-xs font-semibold mb-1 uppercase tracking-wide">Starting From</p>
            <p className="text-4xl font-black text-white drop-shadow-lg mb-3">
              ₹{(price || 4500).toLocaleString('en-IN')}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-white text-[#2F6F4E] font-bold rounded-lg hover:shadow-lg transition-all"
            >
              Book Now
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <motion.button
        whileHover={{ scale: 1.2, x: -4 }}
        whileTap={{ scale: 0.9 }}
        onClick={goToPrevious}
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 md:p-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-lg border border-white/30 transition-all group"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.2, x: 4 }}
        whileTap={{ scale: 0.9 }}
        onClick={goToNext}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 md:p-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-lg border border-white/30 transition-all group"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
      </motion.button>

      {/* Modern Dot Indicators - Bottom Center */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20"
      >
        {validImages.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => goToSlide(index)}
            className={`rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-3 h-3 shadow-lg'
                : 'bg-white/40 hover:bg-white/60 w-2 h-2'
            }`}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
          />
        ))}
      </motion.div>

      {/* Mobile Price - Bottom Mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-20 right-4 lg:hidden z-10 text-right"
      >
        <p className="text-white/80 text-xs font-semibold mb-1 uppercase">From</p>
        <p className="text-2xl font-black text-white drop-shadow-lg">₹{(price || 4500).toLocaleString('en-IN')}</p>
      </motion.div>
    </div>
  )
}
