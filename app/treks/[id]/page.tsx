'use client'

import React, { useState, use, useRef, useEffect } from 'react'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Leaf,
  Users,
  MessageCircle,
  AlertCircle,
  Calendar,
  Thermometer,
} from 'lucide-react'
import Image from 'next/image'
import StickyInfoBar from '@/app/components/treks/StickyInfoBar'
import SimpleOfferingCard from '@/app/components/treks/SimpleOfferingCard'
import { Toast } from '@/app/components/ui/Toast'
import { useTrek } from '@/app/lib/hooks/treks/useTreks'
import { useOfferingsByTrek } from '@/app/lib/hooks/offerings/useOfferings'
import { useReviewsByTrek } from '@/app/lib/hooks/reviews/useReviews'
import type { TrekResponseDto } from '@/app/lib/api/types'
import { shareOrCopy } from '@/app/lib/utils/share'
import { trackTrekViewed } from '@/app/lib/utils/analytics'

interface TrekDetailPageProps {
  params: Promise<{
    id: string
  }>
}

type TabType = 'overview' | 'story' | 'seasons' | 'fitness' | 'faqs'

export default function TrekDetailPage({ params }: TrekDetailPageProps) {
  const { id } = use(params)
  const [stickyBarVisible, setStickyBarVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [imageCarouselIndex, setImageCarouselIndex] = useState(0)
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' | 'info' } | null>(null)
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [showCompareModal, setShowCompareModal] = useState(false)
  const offeringsRef = useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    const handleScroll = () => {
      setStickyBarVisible(window.scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleCompare = (offeringId: string) => {
    setCompareIds(prev => {
      if (prev.includes(offeringId)) {
        return prev.filter(id => id !== offeringId)
      }
      if (prev.length < 3) {
        return [...prev, offeringId]
      }
      return prev
    })
  }

  const { data: apiTrek, isLoading: trekLoading, isError: trekError } = useTrek(id)
  const { data: offerings } = useOfferingsByTrek(id)
  const { data: reviews } = useReviewsByTrek(id)

  const trek = apiTrek as TrekResponseDto | undefined
  const offeringsList = offerings || []
  const trekImages = trek?.images || []

  // Track trek viewed
  useEffect(() => {
    if (trek) {
      trackTrekViewed(trek.id, trek.title)
    }
  }, [trek?.id])

  if (trekError && !trekLoading) {
    notFound()
  }

  if (trekLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2F6F4E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-semibold">Loading trek details...</p>
        </div>
      </div>
    )
  }

  if (!trek) return null

  const reviewCount = trek.reviewCount ?? reviews?.length ?? 0
  const rating = trek.rating ?? (reviews && reviews.length > 0 ? (reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / reviews.length).toFixed(1) : null) ?? 0

  const displayImages = trekImages.length > 0 ? trekImages.map(img => img.imageUrl) : [trek.mainImage]

  const handleViewOperators = () => {
    offeringsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleShareTrek = async () => {
    if (typeof window === 'undefined') return

    const url = window.location.href
    const result = await shareOrCopy({
      title: `${trek.title} | gokredo`,
      text: trek.tagline || `Check out ${trek.title} on gokredo`,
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
                  <p className="text-base sm:text-xl text-[#6B7280]">{trek.tagline}</p>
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
                  <span className="text-[#6B7280]">({reviewCount} reviews)</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-[#F0F9F7] rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-[#6B7280] mb-1">Duration</div>
                  <div className="text-base sm:text-xl font-bold text-[#2F6F4E]">{trek.duration}</div>
                </div>
                <div className="bg-[#F0F9F7] rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-[#6B7280] mb-1">Difficulty</div>
                  <div className="text-base sm:text-xl font-bold text-[#2F6F4E] capitalize">
                    {trek.difficulty}
                  </div>
                </div>
                <div className="bg-[#F0F9F7] rounded-lg p-3 sm:p-4">
                  <div className="text-xs sm:text-sm text-[#6B7280] mb-1">Altitude</div>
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
                        : imageCarouselIndex - 1
                    )
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  ←
                </button>
                <button
                  onClick={() =>
                    setImageCarouselIndex(
                      (imageCarouselIndex + 1) % displayImages.length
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
          <div className="flex gap-2 border-b-2 border-[#E5E7EB] mb-8 overflow-x-auto">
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

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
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
                {trek.seasonGuide && Object.keys(trek.seasonGuide).length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(trek.seasonGuide).map(([season, guide]: [string, any]) => (
                      <motion.div
                        key={season}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-lg border border-[#E5E7EB] p-6 hover:shadow-lg transition-shadow"
                      >
                        <h4 className="text-xl font-bold text-[#1C1E1A] capitalize mb-4">
                          {season}
                        </h4>
                        <p className="text-[#4B5563] mb-4">{guide.description}</p>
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
                              {guide.highlights.map((highlight: string, idx: number) => (
                                <li
                                  key={idx}
                                  className="text-sm text-[#4B5563] flex items-center gap-2"
                                >
                                  <span className="text-[#2F6F4E]">•</span>
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    ))}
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
                            )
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
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Available Operators
              </h2>
              <p className="text-gray-600 text-lg">
                Choose from {offeringsList.length} verified operators offering this trek
              </p>
            </div>
            {compareIds.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCompareModal(true)}
                className="px-6 py-3 bg-[#2F6F4E] text-white rounded-lg font-bold hover:bg-[#265940] transition-colors flex items-center gap-2"
              >
                <span>Compare ({compareIds.length}/3)</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </motion.button>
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
                  <div className="absolute top-4 right-4 z-10">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleCompare(offering.id)}
                      className={`p-2 rounded-full transition-all ${
                        compareIds.includes(offering.id)
                          ? 'bg-[#2F6F4E] text-white shadow-lg'
                          : 'bg-white/90 text-gray-700 hover:bg-white'
                      }`}
                      title={compareIds.includes(offering.id) ? 'Remove from comparison' : 'Add to comparison'}
                    >
                      <svg className="w-6 h-6" fill={compareIds.includes(offering.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3" />
                      </svg>
                    </motion.button>
                  </div>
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
                No operators available yet
              </h3>
              <p className="text-gray-600">
                Check back soon for offerings for this trek.
              </p>
            </div>
          )}
        </motion.div>

        {/* Compare Modal */}
        {showCompareModal && compareIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowCompareModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white p-6 flex items-center justify-between border-b">
                <div>
                  <h2 className="text-2xl font-bold">Compare Operators</h2>
                  <p className="text-white/80 text-sm">{compareIds.length} operator(s) selected</p>
                </div>
                <button
                  onClick={() => setShowCompareModal(false)}
                  className="text-white/70 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Comparison Table */}
              <div className="p-6 overflow-x-auto">
                <table className="w-full">
                  <tbody>
                    {/* Operator Row */}
                    <tr className="border-b">
                      <td className="py-4 px-4 font-semibold text-gray-900 bg-gray-50">Operator</td>
                      {compareIds.map(offeringId => {
                        const offering = offeringsList.find((o: any) => o.id === offeringId)
                        return (
                          <td key={offeringId} className="py-4 px-4 text-center">
                            <div className="flex flex-col items-center gap-2">
                              {offering?.operatorLogo && (
                                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                                  <Image
                                    src={offering.operatorLogo}
                                    alt={offering.operatorName}
                                    width={48}
                                    height={48}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              )}
                              <p className="font-semibold text-sm text-gray-900">{offering?.operatorName}</p>
                            </div>
                          </td>
                        )
                      })}
                    </tr>

                    {/* Price Row */}
                    <tr className="border-b">
                      <td className="py-4 px-4 font-semibold text-gray-900 bg-gray-50">Price per person</td>
                      {compareIds.map(offeringId => {
                        const offering = offeringsList.find((o: any) => o.id === offeringId)
                        return (
                          <td key={offeringId} className="py-4 px-4 text-center">
                            <p className="font-bold text-[#2F6F4E] text-lg">₹{offering?.price.toLocaleString()}</p>
                          </td>
                        )
                      })}
                    </tr>

                    {/* Rating Row */}
                    <tr className="border-b">
                      <td className="py-4 px-4 font-semibold text-gray-900 bg-gray-50">Rating</td>
                      {compareIds.map(offeringId => {
                        const offering = offeringsList.find((o: any) => o.id === offeringId)
                        return (
                          <td key={offeringId} className="py-4 px-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <span className="text-yellow-400">★</span>
                              <p className="font-bold text-gray-900">N/A</p>
                            </div>
                          </td>
                        )
                      })}
                    </tr>

                    {/* Group Size Row */}
                    <tr className="border-b">
                      <td className="py-4 px-4 font-semibold text-gray-900 bg-gray-50">Group Size</td>
                      {compareIds.map(offeringId => {
                        const offering = offeringsList.find((o: any) => o.id === offeringId)
                        return (
                          <td key={offeringId} className="py-4 px-4 text-center">
                            <p className="text-gray-700">{offering?.groupSizeMin}-{offering?.groupSizeMax} people</p>
                          </td>
                        )
                      })}
                    </tr>

                    {/* Next Departure Row */}
                    <tr>
                      <td className="py-4 px-4 font-semibold text-gray-900 bg-gray-50">Next Departure</td>
                      {compareIds.map(offeringId => {
                        const offering = offeringsList.find((o: any) => o.id === offeringId)
                        // Get next departure from offering dates (if available from API)
                        // For now, using static "Contact for dates" since departure dates are fetched separately
                        return (
                          <td key={offeringId} className="py-4 px-4 text-center">
                            <p className="text-gray-700">Contact for dates</p>
                          </td>
                        )
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Reviews Section */}
        {reviews && reviews.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Traveller Reviews</h2>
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
                      <h4 className="font-bold text-gray-900">{review.userName}</h4>
                      <p className="text-xs text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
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
                    <p className="text-gray-700 text-sm line-clamp-3">{review.comment}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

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
