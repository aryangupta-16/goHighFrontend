'use client'

import { CommunityPostsSection } from '@/app/components/community/CommunityPostsSection'
import CompareModal from '@/app/components/offering/CompareModal'
import SimpleOfferingCard from '@/app/components/treks/SimpleOfferingCard'
import StickyInfoBar from '@/app/components/treks/StickyInfoBar'
import { Button } from '@/app/components/ui/Button'
import { Toast } from '@/app/components/ui/Toast'
import type { TrekResponseDto } from '@/app/lib/api/types'
import { useOfferingsByTrek } from '@/app/lib/hooks/offerings/useOfferings'
import { useReviewsByTrek } from '@/app/lib/hooks/reviews/useReviews'
import { trackTrekViewed } from '@/app/lib/utils/analytics'
import { shareOrCopy } from '@/app/lib/utils/share'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Calendar,
  Leaf,
  MessageCircle,
  Thermometer,
  Users,
} from 'lucide-react'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'

interface TrekDetailClientProps {
  initialTrek: TrekResponseDto
}

type TabType = 'overview' | 'story' | 'seasons' | 'fitness' | 'faqs'

export default function TrekDetailClient({
  initialTrek,
}: TrekDetailClientProps) {
  const trek = initialTrek
  const [stickyBarVisible, setStickyBarVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [imageCarouselIndex, setImageCarouselIndex] = useState(0)
  const [toast, setToast] = useState<{
    message: string
    variant: 'success' | 'error' | 'info'
  } | null>(null)
  const [selectedOfferingForCompare, setSelectedOfferingForCompare] =
    useState<any>(null)
  const [showCompareModal, setShowCompareModal] = useState(false)
  const [startDate, setStartDate] = useState<string>('')
  const [endDate, setEndDate] = useState<string>('')
  const [dateFilterError, setDateFilterError] = useState<string>('')
  const offeringsRef = useRef<HTMLDivElement | null>(null)

  // Calculate date constraints
  const today = new Date()
  const maxStartDate = new Date(today)
  maxStartDate.setMonth(maxStartDate.getMonth() + 3) // 3 months from now

  const todayString = today.toISOString().split('T')[0]
  const maxStartDateString = maxStartDate.toISOString().split('T')[0]

  // Calculate max end date (90 days from start date)
  const getMaxEndDate = (start: string) => {
    if (!start) return undefined
    const startDateObj = new Date(start)
    const maxEnd = new Date(startDateObj)
    maxEnd.setDate(maxEnd.getDate() + 90)
    return maxEnd.toISOString().split('T')[0]
  }

  // Validate date filters
  const validateDateFilters = () => {
    if (!startDate && !endDate) {
      setDateFilterError('')
      return true
    }

    if (startDate && !endDate) {
      setDateFilterError('Please select an end date')
      return false
    }

    if (!startDate && endDate) {
      setDateFilterError('Please select a start date')
      return false
    }

    if (startDate && endDate && endDate < startDate) {
      setDateFilterError('End date must be on or after the start date')
      return false
    }

    setDateFilterError('')
    return true
  }

  // Effect to validate whenever dates change
  React.useEffect(() => {
    validateDateFilters()
  }, [startDate, endDate])

  React.useEffect(() => {
    const handleScroll = () => {
      setStickyBarVisible(window.scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const { data: offerings } = useOfferingsByTrek(
    trek.id,
    !dateFilterError && startDate && endDate
      ? {
          startDate,
          endDate,
        }
      : undefined,
  )
  const { data: reviews } = useReviewsByTrek(trek.id)

  const offeringsList = offerings || []
  const trekImages = trek?.images || []

  // Track trek viewed
  useEffect(() => {
    if (trek) {
      trackTrekViewed(trek.id, trek.title)
    }
  }, [trek?.id])

  const reviewCount = trek.reviewCount ?? reviews?.length ?? 0
  const rating =
    trek.rating ??
    (reviews && reviews.length > 0
      ? (
          reviews.reduce((sum: number, r: any) => sum + r.rating, 0) /
          reviews.length
        ).toFixed(1)
      : null) ??
    0

  const displayImages =
    trekImages.length > 0
      ? trekImages.map(img => img.imageUrl)
      : [trek.mainImage]

  const handleViewOperators = () => {
    offeringsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleShareTrek = async () => {
    if (typeof window === 'undefined') return

    const url = window.location.href
    const result = await shareOrCopy({
      title: `${trek.title} | Gokredo`,
      text: trek.tagline || `Check out ${trek.title} on Gokredo`,
      url,
    })

    if (result === 'shared') {
      setToast({ message: 'Thanks for sharing!', variant: 'info' })
    } else if (result === 'copied') {
      setToast({ message: 'Link copied to clipboard', variant: 'success' })
    } else {
      setToast({ message: 'Unable to share link', variant: 'error' })
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <StickyInfoBar
        trekName={trek.title}
        difficulty={trek.difficulty}
        duration={trek.duration}
        location={trek.location}
        isVisible={stickyBarVisible}
      />

      {/* HERO SECTION - 2 Column Layout */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* LEFT: Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 sm:space-y-6"
            >
              {/* Title & Tagline */}
              <div>
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-[#1C1E1A] mb-2">
                  {trek.title}
                </h1>
                {trek.tagline && (
                  <p className="text-base sm:text-xl text-[#6B7280]">
                    {trek.tagline}
                  </p>
                )}
              </div>

              {/* Location & Rating */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-lg font-semibold text-[#2F6F4E]">
                    📍 {trek.location}
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:border-l sm:border-[#E5E7EB] sm:pl-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${
                          i < Math.floor(Number(rating))
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="font-semibold text-[#1C1E1A]">
                    {Number(rating).toFixed(1)}
                  </span>
                  <span className="text-[#6B7280]">
                    ({reviewCount} reviews)
                  </span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-[#F0F9F7] rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-[#6B7280] mb-1">
                    Duration
                  </div>
                  <div className="text-base sm:text-xl font-bold text-[#2F6F4E]">
                    {trek.duration}
                  </div>
                </div>
                <div className="bg-[#F0F9F7] rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-[#6B7280] mb-1">
                    Difficulty
                  </div>
                  <div className="text-base sm:text-xl font-bold text-[#2F6F4E] capitalize">
                    {trek.difficulty}
                  </div>
                </div>
                <div className="bg-[#F0F9F7] rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-[#6B7280] mb-1">
                    Altitude
                  </div>
                  <div className="text-base sm:text-xl font-bold text-[#2F6F4E]">
                    {trek.altitude}m
                  </div>
                </div>
                <div className="bg-[#F0F9F7] rounded-lg p-4">
                  <div className="text-sm text-[#6B7280] mb-1">Best Season</div>
                  <div className="text-sm font-bold text-[#2F6F4E]">
                    {trek.bestSeasons?.slice(0, 2).join(', ') || 'Mar - May'}
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleViewOperators}
                  className="flex-1 bg-[#2F6F4E] text-white py-2.5 sm:py-3 rounded-lg font-bold hover:bg-[#265940] transition-colors text-sm sm:text-base"
                >
                  View Operators ↓
                </button>
                <button
                  onClick={handleShareTrek}
                  className="flex-1 border-2 border-[#2F6F4E] text-[#2F6F4E] py-2.5 sm:py-3 rounded-lg font-bold hover:bg-[#F0F9F7] transition-colors text-sm sm:text-base"
                >
                  Share Trek
                </button>
              </div>
            </motion.div>

            {/* RIGHT: Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3 sm:space-y-4"
            >
              {/* Main Image */}
              <div className="relative w-full h-56 sm:h-80 rounded-lg sm:rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={displayImages[imageCarouselIndex] || trek.mainImage}
                  alt={trek.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() =>
                    setImageCarouselIndex(
                      imageCarouselIndex === 0
                        ? displayImages.length - 1
                        : imageCarouselIndex - 1,
                    )
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  ←
                </button>
                <button
                  onClick={() =>
                    setImageCarouselIndex(
                      (imageCarouselIndex + 1) % displayImages.length,
                    )
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  →
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm bg-black/50 text-white px-3 py-1 rounded-full">
                  {imageCarouselIndex + 1} / {displayImages.length}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {displayImages.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {displayImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setImageCarouselIndex(idx)}
                      className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        imageCarouselIndex === idx
                          ? 'border-[#2F6F4E]'
                          : 'border-transparent hover:border-[#2F6F4E]'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${trek.title} - ${idx}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        {/* TABS SECTION */}
        <div className="mb-12">
          {/* Tab Navigation */}
          <div className="sticky top-15 z-30 bg-[#F7F8F5] py-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="flex gap-2 border-b-2 border-[#E5E7EB] overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: Leaf },
                { id: 'story', label: 'Story', icon: Users },
                { id: 'seasons', label: 'Best Seasons', icon: Calendar },
                { id: 'fitness', label: 'Fitness', icon: Users },
                { id: 'faqs', label: 'FAQs', icon: MessageCircle },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`py-4 px-6 font-semibold transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-[#2F6F4E] border-b-4 border-[#2F6F4E]'
                      : 'text-[#6B7280] hover:text-[#1C1E1A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                    Trek Overview
                  </h3>
                  <p className="text-base leading-relaxed text-[#4B5563]">
                    {trek.description}
                  </p>
                </div>

                {trek.highlights && trek.highlights.length > 0 && (
                  <div>
                    <h3 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                      Highlights
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {trek.highlights.map((highlight, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-3 p-4 bg-white rounded-lg border border-green-100"
                        >
                          <span className="text-green-600 font-bold text-xl">
                            ✓
                          </span>
                          <p className="text-[#4B5563]">{highlight}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Story Tab */}
            {activeTab === 'story' && (
              <div>
                <h3 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                  Story & History
                </h3>
                <p className="text-base leading-relaxed text-[#4B5563]">
                  {trek.story || 'No story available for this trek.'}
                </p>
              </div>
            )}

            {/* Seasons Tab */}
            {activeTab === 'seasons' && (
              <div className="space-y-6">
                {trek.seasonGuide &&
                Object.keys(trek.seasonGuide).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(trek.seasonGuide).map(
                      ([season, guide]: [string, any]) => (
                        <motion.div
                          key={season}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white rounded-lg border border-[#E5E7EB] p-6 hover:shadow-lg transition-shadow"
                        >
                          <h4 className="text-xl font-bold text-[#1C1E1A] capitalize mb-4">
                            {season}
                          </h4>
                          <p className="text-[#4B5563] mb-4">
                            {guide.description}
                          </p>
                          {guide.temperature && (
                            <div className="flex items-center gap-2 mb-3">
                              <Thermometer className="w-5 h-5 text-orange-500" />
                              <span className="text-sm font-semibold text-[#1C1E1A]">
                                {guide.temperature}
                              </span>
                            </div>
                          )}
                          {guide.highlights && guide.highlights.length > 0 && (
                            <div>
                              <p className="text-sm font-semibold text-[#6B7280] mb-2">
                                Highlights:
                              </p>
                              <ul className="space-y-1">
                                {guide.highlights.map(
                                  (highlight: string, idx: number) => (
                                    <li
                                      key={idx}
                                      className="text-sm text-[#4B5563] flex items-center gap-2"
                                    >
                                      <span className="text-[#2F6F4E]">•</span>
                                      {highlight}
                                    </li>
                                  ),
                                )}
                              </ul>
                            </div>
                          )}
                        </motion.div>
                      ),
                    )}
                  </div>
                ) : (
                  <p className="text-[#6B7280]">No seasonal guide available.</p>
                )}
              </div>
            )}

            {/* Fitness Tab */}
            {activeTab === 'fitness' && (
              <div>
                {trek.fitnessLevel ? (
                  <div>
                    <p className="text-base leading-relaxed text-[#4B5563] mb-6">
                      {trek.fitnessLevel.description}
                    </p>
                    {trek.fitnessLevel.requirements && (
                      <div>
                        <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">
                          Requirements
                        </h4>
                        <ul className="space-y-3">
                          {trek.fitnessLevel.requirements.map(
                            (req: string, idx: number) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-[#4B5563]"
                              >
                                <span className="text-[#2F6F4E] font-bold text-lg">
                                  ✓
                                </span>
                                {req}
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-[#6B7280]">
                    No fitness requirements specified.
                  </p>
                )}
              </div>
            )}

            {/* FAQs Tab */}
            {activeTab === 'faqs' && (
              <div className="space-y-4">
                {trek.faqs && trek.faqs.length > 0 ? (
                  trek.faqs.map((faq: any, idx: number) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white rounded-lg border border-[#E5E7EB] p-6 hover:border-[#2F6F4E] transition-colors"
                    >
                      <h4 className="font-bold text-[#1C1E1A] mb-2">
                        {faq.question}
                      </h4>
                      <p className="text-[#4B5563] text-sm">{faq.answer}</p>
                    </motion.div>
                  ))
                ) : (
                  <p className="text-[#6B7280]">No FAQs available.</p>
                )}
              </div>
            )}
          </motion.div>
        </div>

        {/* Offerings Section */}
        <motion.div
          ref={offeringsRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Available Operators
            </h2>
            <p className="text-gray-600 text-lg">
              Choose from {offeringsList.length} verified operators offering
              this trek
            </p>
          </div>

          {/* Date Filter */}
          <div className="bg-[#F0F9F7] border border-[#D1E7DD] rounded-lg p-4 mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <span className="text-sm font-medium text-[#1C1E1A] whitespace-nowrap">
                Filter by dates:
              </span>
              <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full">
                <input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={e => {
                    const newStartDate = e.target.value
                    setStartDate(newStartDate)
                    // If end date is set and exceeds 90 days from new start date, clear it
                    if (endDate && newStartDate) {
                      const maxEnd = getMaxEndDate(newStartDate)
                      if (maxEnd && endDate > maxEnd) {
                        setEndDate('')
                      }
                    }
                  }}
                  min={todayString}
                  max={maxStartDateString}
                  className="flex-1 px-3 py-2 text-sm border border-[#D1E7DD] bg-white rounded-md focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent outline-none transition-all"
                  placeholder="Start date"
                />
                <span className="hidden sm:block text-[#6B7280] self-center">
                  to
                </span>
                <input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-[#D1E7DD] bg-white rounded-md focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent outline-none transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
                  placeholder="End date"
                  min={startDate || undefined}
                  max={getMaxEndDate(startDate)}
                  disabled={!startDate}
                />
              </div>
              {(startDate || endDate) && (
                <button
                  onClick={() => {
                    setStartDate('')
                    setEndDate('')
                  }}
                  className="px-4 py-2 text-sm text-[#2F6F4E] font-medium hover:bg-white/50 rounded-md transition-colors whitespace-nowrap"
                >
                  Clear
                </button>
              )}
            </div>
            {dateFilterError && (
              <div className="mt-2 flex items-center gap-2 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{dateFilterError}</span>
              </div>
            )}
          </div>

          {offeringsList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offeringsList.map((offering: any, idx: number) => (
                <motion.div
                  key={offering.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  <SimpleOfferingCard
                    id={offering.id}
                    operatorName={offering.operatorName}
                    operatorLogo={offering.operatorLogo}
                    price={offering.price}
                    rating={offering.rating}
                    nextDepartureDate={offering.nextDeparture}
                    groupSizeMin={offering.groupSizeMin}
                    groupSizeMax={offering.groupSizeMax}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-16 text-center">
              <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                Operators coming soon
              </h3>
              <p className="text-gray-600">
                Check back soon for offerings for this trek.
              </p>
            </div>
          )}
        </motion.div>

        {/* Floating Compare Button */}
        {offeringsList.length > 0 && (
          <div className="fixed bottom-6 right-6 z-50">
            <Button
              onClick={() => {
                // Use first offering as default for compare
                setSelectedOfferingForCompare(offeringsList[0])
                setShowCompareModal(true)
              }}
              className="shadow-xl px-8! py-5!"
            >
              Confused? Click here to compare
            </Button>
          </div>
        )}

        {/* Compare Modal */}
        {showCompareModal && selectedOfferingForCompare && (
          <CompareModal
            open={showCompareModal}
            onClose={() => {
              setShowCompareModal(false)
              setSelectedOfferingForCompare(null)
            }}
            currentOffering={selectedOfferingForCompare}
          />
        )}

        {/* Reviews Section */}
        {reviews && reviews.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Traveller Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.slice(0, 6).map((review: any, idx: number) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-gray-900">
                        {review.userName}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString(
                          'en-IN',
                          {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          },
                        )}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  {review.comment && (
                    <p className="text-gray-700 text-sm line-clamp-3">
                      {review.comment}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <CommunityPostsSection trekId={trek.id} />

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}
