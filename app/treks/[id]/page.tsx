'use client'

import React, { useState, use } from 'react'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Heart,
  Share2,
  Leaf,
  Users,
  MessageCircle,
  AlertCircle,
} from 'lucide-react'
import TrekHeroCarousel from '@/app/components/treks/TrekHeroCarousel'
import StickyInfoBar from '@/app/components/treks/StickyInfoBar'
import TrekHeaderCard from '@/app/components/treks/TrekHeaderCard'
import ExpandableSection from '@/app/components/treks/ExpandableSection'
import SimpleOfferingCard from '@/app/components/treks/SimpleOfferingCard'
import { useTrek } from '@/app/lib/hooks/treks/useTreks'
import { useOfferingsByTrek } from '@/app/lib/hooks/offerings/useOfferings'
import { useReviewsByTrek } from '@/app/lib/hooks/reviews/useReviews'
import { useTrekImages } from '@/app/lib/hooks/offering-images'

// Note: All data now comes from API - sections are hidden if data not available

interface TrekDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default function TrekDetailPage({ params }: TrekDetailPageProps) {
  const { id } = use(params)
  const [stickyBarVisible, setStickyBarVisible] = useState(false)

  // Set up scroll listener hook at the top (must be before early returns)
  React.useEffect(() => {
    const handleScroll = () => {
      setStickyBarVisible(window.scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // API Calls
  const { data: apiTrek, isLoading: trekLoading, isError: trekError } = useTrek(id)
  const { data: offerings, isLoading: offeringsLoading } = useOfferingsByTrek(id)
  const { data: reviews } = useReviewsByTrek(id)
  const { data: trekImagesData } = useTrekImages(id, { limit: 20 })

  const trek = apiTrek
  const offeringsList = offerings || []
  const trekImages = trekImagesData?.images || []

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

  // Calculate rating and review count from reviews if not provided by API
  const reviewCount = trek.reviewCount ?? reviews?.length ?? 0
  const rating =
    trek.rating ??
    (reviews && reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null) ??
    0

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Sticky Info Bar */}
      <StickyInfoBar
        trekName={trek.title}
        difficulty={trek.difficulty}
        duration={trek.duration}
        location={trek.location}
        isVisible={stickyBarVisible}
      />

      {/* Hero Carousel Section */}
      <TrekHeroCarousel
        images={
          trekImages && trekImages.length > 0
            ? trekImages.map((img: any) => img.imageUrl || img)
            : [(trek as any).mainImage || '/assets/hero_background.jpg']
        }
        trekName={trek.title}
        location={trek.location}
        rating={Number(rating)}
        reviewCount={reviewCount}
      />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Trek Header Card */}
        <TrekHeaderCard
          title={trek.title}
          location={trek.location}
          difficulty={trek.difficulty}
          duration={trek.duration}
          altitude={(trek as any).altitude || 4000}
          rating={Number(rating)}
          reviewCount={reviewCount}
          isPopular={(trek as any).isPopular || false}
          bestSeason={(trek as any).bestSeasons?.join(', ') || 'Mar - May'}
        />

        {/* Expandable Sections Container */}
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-bold text-gray-900 mb-8"
          >
            About This Trek
          </motion.h2>

          {/* About the Trek Section */}
          <ExpandableSection
            title="Trek Overview"
            icon={
              <Leaf className="w-6 h-6" />
            }
            defaultOpen={true}
          >
            <p className="text-base leading-relaxed">{trek.description}</p>
          </ExpandableSection>

          {/* Highlights Section - Show only if available from API */}
          {trek.highlights && trek.highlights.length > 0 && (
            <ExpandableSection
              title="Highlights & Inclusions"
              icon={
                <Heart className="w-6 h-6" />
              }
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trek.highlights.map((highlight, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-100"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-600 font-bold">
                        ✓
                      </span>
                    </div>
                    <p className="text-gray-700">{highlight}</p>
                  </motion.div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* Fitness Requirements Section - Show only if available from API */}
          {trek.fitnessLevel && (
            <ExpandableSection
              title="Fitness Level & Requirements"
              icon={
                <Users className="w-6 h-6" />
              }
            >
              <div className="space-y-6">
                {/* Difficulty Meter */}
                <div>
                  <p className="font-bold text-gray-900 mb-3">Difficulty Level</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">Moderate</span>
                      <span className="text-xs text-gray-500">Grade 3/5</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '60%' }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                {trek.fitnessLevel?.description && (
                  <p className="text-gray-700 leading-relaxed">
                    {trek.fitnessLevel.description}
                  </p>
                )}

                {/* Requirements/Checklist */}
                {trek.fitnessLevel?.requirements && Array.isArray(trek.fitnessLevel.requirements) && (
                  <div>
                    <p className="font-bold text-gray-900 mb-3">What You Should Be Able To Do:</p>
                    <div className="space-y-2">
                      {trek.fitnessLevel.requirements.map((item: any, idx: number) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-3 p-2"
                        >
                          <span className="text-green-600 font-bold">✓</span>
                          <span className="text-gray-700">{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ExpandableSection>
          )}

          {/* FAQs Section - Show only if available from API */}
          {trek.faqs && Array.isArray(trek.faqs) && trek.faqs.length > 0 && (
            <ExpandableSection
              title="Frequently Asked Questions"
              icon={
                <MessageCircle className="w-6 h-6" />
              }
              badgeText={trek.faqs.length.toString()}
            >
              <div className="space-y-4">
                {trek.faqs.map((faq: any, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 bg-white rounded-lg border border-gray-200 hover:border-[#2F6F4E] transition-colors"
                  >
                    <p className="font-bold text-gray-900 mb-2">{faq.question}</p>
                    <p className="text-gray-700 text-sm">{faq.answer}</p>
                  </motion.div>
                ))}
              </div>
            </ExpandableSection>
          )}
        </div>

        {/* Offerings Section */}
        <motion.div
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
              Choose from {offeringsList.length} verified operators offering this trek
            </p>
          </div>

          {offeringsList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offeringsList.map((offering: any, idx: number) => (
                <motion.div
                  key={offering.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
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
                No operators available yet
              </h3>
              <p className="text-gray-600">Check back soon for offerings for this trek.</p>
            </div>
          )}
        </motion.div>

        {/* Reviews Section - if available */}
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
    </div>
  )
}
