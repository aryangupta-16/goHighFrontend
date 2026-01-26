'use client'

import React, { useState, useMemo } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import type { OfferingImageResponseDto } from '@/app/lib/api/types'

interface TrekImageGalleryProps {
  images: string[]
  trekName: string
  operatorImages?: OfferingImageResponseDto[]
}

export default function TrekImageGallery({
  images,
  trekName,
  operatorImages = [],
}: TrekImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Combine trek images and operator images
  const allImages = useMemo(() => {
    const trekImages = images.map(url => ({ url, type: 'trek' as const }))
    const opImages = operatorImages.map(img => ({
      url: img.imageUrl,
      type: 'operator' as const,
      caption: img.caption,
      operatorName: img.offering?.operator?.name,
    }))
    return [...trekImages, ...opImages]
  }, [images, operatorImages])

  const nextImage = () => {
    setCurrentIndex(prev => (prev + 1) % allImages.length)
  }

  const prevImage = () => {
    setCurrentIndex(prev => (prev - 1 + allImages.length) % allImages.length)
  }

  if (allImages.length === 0) {
    return null
  }

  const currentImage = allImages[currentIndex]

  return (
    <div className="relative w-full h-[60vh] min-h-[400px] bg-gray-900 overflow-hidden">
      {/* Main Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <Image
            src={currentImage.url}
            alt={
              currentImage.type === 'operator' && currentImage.caption
                ? currentImage.caption
                : `${trekName} - Image ${currentIndex + 1}`
            }
            fill
            className="object-cover"
            priority={currentIndex === 0}
            quality={90}
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

      {/* Image Caption and Operator Info */}
      {currentImage.type === 'operator' &&
        (currentImage.caption || currentImage.operatorName) && (
          <div className="absolute bottom-20 left-6 right-6 z-10">
            <div className="bg-black/70 backdrop-blur-sm text-white px-6 py-4 rounded-xl max-w-2xl">
              {currentImage.caption && (
                <p className="text-lg font-medium mb-1">
                  {currentImage.caption}
                </p>
              )}
              {currentImage.operatorName && (
                <p className="text-sm text-gray-300">
                  Photo by {currentImage.operatorName}
                </p>
              )}
            </div>
          </div>
        )}

      {/* Navigation Buttons */}
      {allImages.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-xl transition-all z-10"
          >
            <svg
              className="w-6 h-6 text-gray-800"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-xl transition-all z-10"
          >
            <svg
              className="w-6 h-6 text-gray-800"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {allImages.length > 1 && allImages.length <= 20 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {allImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all ${
                idx === currentIndex
                  ? 'bg-white w-8 h-2'
                  : 'bg-white/50 hover:bg-white/75 w-2 h-2'
              } rounded-full`}
            />
          ))}
        </div>
      )}

      {/* Image Counter */}
      <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
        {currentIndex + 1} / {allImages.length}
      </div>
    </div>
  )
}
