'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { notFound } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import OfferingHeroCarousel from '@/app/components/offering/OfferingHeroCarousel'
import OfferingHeaderCard from '@/app/components/offering/OfferingHeaderCard'
import OfferingBookingSidebar from '@/app/components/offering/OfferingBookingSidebar'
import OfferingReviews from '@/app/components/offering/OfferingReviews'
import ExpandableSection from '@/app/components/treks/ExpandableSection'
import { useOffering } from '@/app/lib/hooks/offerings/useOfferings'
import { useOfferingDates } from '@/app/lib/hooks/offerings/useOfferings'
import { useOfferingImages } from '@/app/lib/hooks/offering-images/useOfferingImages'

interface Params {
  id: string
}

interface OfferingPageProps {
  params: Promise<Params>
}



export default function OfferingPage({ params }: OfferingPageProps) {
  const { id } = React.use(params)
  const [showStickyBar, setShowStickyBar] = useState(false)

  // API Calls
  const { data: offering, isLoading, isError } = useOffering(id)
  const { data: offeringDates } = useOfferingDates(id)
  const { data: imagesData } = useOfferingImages(id, { limit: 10 })

  const offeringImages = imagesData?.images || []
  const nextDeparture = offeringDates?.[0]?.departureDate

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (isError && !isLoading) {
    notFound()
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 border-4 border-[#2F6F4E] border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (!offering) return null

  // Parse itinerary - handle both array and object formats
  let itinerary: any[] = []
  if (offering.itinerary) {
    if (Array.isArray(offering.itinerary)) {
      itinerary = offering.itinerary
    } else if (typeof offering.itinerary === 'string') {
      const parsed = JSON.parse(offering.itinerary)
      itinerary = Array.isArray(parsed) 
        ? parsed 
        : Object.entries(parsed).map(([key, value]: [string, any]) => ({
            day: parseInt(key.replace(/\D/g, '')) || 0,
            ...value
          }))
    } else if (typeof offering.itinerary === 'object') {
      // Convert object format { day1: {...}, day2: {...} } to array
      itinerary = Object.entries(offering.itinerary).map(([key, value]: [string, any]) => ({
        day: parseInt(key.replace(/\D/g, '')) || 0,
        ...value
      }))
    }
  }

  // Build carousel images array
  const carouselImages =
    offeringImages.length > 0
      ? offeringImages.map((img: any) => img.imageUrl)
      : offering.trekMainImage
      ? [offering.trekMainImage]
      : ['/assets/hero_background.jpg']

  return (
    <div className="bg-[#F7F8F5] min-h-screen">
      {/* Hero Section */}
      <OfferingHeroCarousel
        images={carouselImages}
        operatorName={offering.operatorName}
        operatorLogo={offering.operatorLogo}
        operatorReviewCount={offering.reviewCount || 0}
        price={offering.price}
      />

      {/* Sticky Bar on Scroll */}
      {showStickyBar && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900 text-lg">{offering.trekTitle}</h2>
              <p className="text-sm text-gray-600">{offering.operatorName}</p>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-gray-600">Starting from</p>
                <p className="text-2xl font-bold text-[#2F6F4E]">
                  ₹{offering.price.toLocaleString('en-IN')}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] text-white font-bold rounded-lg"
              >
                Book Now
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Card */}
          <OfferingHeaderCard
            title={offering.trekTitle}
            reviewCount={offering.reviewCount || 0}
            difficulty={offering.trekDifficulty as any}
            duration={`${Math.ceil((itinerary.length || 6))} Days`}
            groupSize={`${offering.groupSizeMin}-${offering.groupSizeMax} people`}
            accommodation={offering.stayType || 'Camps & Lodges'}
            operator={{
              name: offering.operatorName,
              logo: offering.operatorLogo,
            }}
          />

          {/* Itinerary Section */}
          {itinerary.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Itinerary</h2>
              <div className="space-y-4">
                {itinerary.map((day: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="border-l-4 border-[#2F6F4E] pl-6 py-4 hover:bg-gray-50 rounded-r-lg transition-colors cursor-default"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-[#2F6F4E]">
                        Day {day.day}: {day.title}
                      </h3>
                    </div>
                    <p className="text-gray-700">{day.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Inclusions & Exclusions */}
          {(offering.inclusions?.length > 0 || offering.exclusions?.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offering.inclusions && offering.inclusions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-md"
                >
                  <h3 className="text-xl font-bold text-green-700 mb-4">✓ What's Included</h3>
                  <ul className="space-y-3">
                    {offering.inclusions.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-gray-700">
                        <span className="text-green-600 font-bold mt-1">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {offering.exclusions && offering.exclusions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-md"
                >
                  <h3 className="text-xl font-bold text-red-700 mb-4">✗ What's Not Included</h3>
                  <ul className="space-y-3">
                    {offering.exclusions.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-gray-700">
                        <span className="text-red-600 font-bold mt-1">✗</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          )}

          {/* Reviews Section */}
          <OfferingReviews offeringId={id} />
        </div>

        {/* Right Column - Sticky Booking Sidebar */}
        <div className="lg:col-span-1">
          <OfferingBookingSidebar
            price={offering.price}
            nextDeparture={nextDeparture}
            duration={`${Math.ceil((itinerary.length || 6))} Days`}
            groupSizeMin={offering.groupSizeMin}
            groupSizeMax={offering.groupSizeMax}
          />
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] py-12 mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready for an adventure?</h2>
          <p className="text-lg text-green-100 mb-8">
            Join hundreds of travelers who've experienced this amazing trek
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white text-[#2F6F4E] font-bold rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
          >
            Book Your Adventure Today
          </motion.button>
        </div>
      </motion.div>

      {/* Safe Spacing */}
      <div className="h-12" />
    </div>
  )
}
