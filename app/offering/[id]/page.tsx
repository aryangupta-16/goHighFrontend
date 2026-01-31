'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { notFound } from 'next/navigation'
import OperatorContactInfo from '@/app/components/operator/OperatorContactInfo'
import OfferingReviews from '@/app/components/offering/OfferingReviews'
import { Toast } from '@/app/components/ui/Toast'
import { useOffering, useOfferingDates } from '@/app/lib/hooks/offerings/useOfferings'
import { useOfferingImages } from '@/app/lib/hooks/offering-images/useOfferingImages'
import { useAuthStore } from '@/app/lib/store'

interface Params {
  id: string
}

interface OfferingPageProps {
  params: Promise<Params>
}



export default function OfferingPage({ params }: OfferingPageProps) {
  const { id } = React.use(params)
  const [showStickyBar, setShowStickyBar] = useState(false)
  const [toast, setToast] = useState<{ message: string; variant: 'success' | 'error' | 'info' } | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Auth and API Calls
  const { isAuthenticated, user, _hasHydrated } = useAuthStore()
  const { data: offering, isLoading, isError } = useOffering(id)
  const { data: offeringDates } = useOfferingDates(id)
  const { data: imagesData } = useOfferingImages(id, { limit: 10 })

  const offeringImages = imagesData?.images || []
  const upcomingDates = offeringDates?.filter((d: any) => d.isAvailable && new Date(d.departureDate) > new Date()).sort((a: any, b: any) => new Date(a.departureDate).getTime() - new Date(b.departureDate).getTime()).slice(0, 5) || []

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

  const handleBookingInquiry = async () => {
    // Wait for auth store to hydrate before checking authentication
    if (!_hasHydrated) {
      setToast({ message: 'Loading authentication...', variant: 'info' })
      return
    }

    // Check authentication
    if (!isAuthenticated) {
      setToast({ message: 'Please login to inquire about booking', variant: 'info' })
      return
    }

    // Temporarily skip API call
    setToast({
      message: 'Inquiry sent. We will contact you soon.',
      variant: 'success',
    })
  }

  const handleShareExperience = () => {
    const subject = `Review submission: ${offering.trekTitle}`
    const body = encodeURIComponent([
      'Hi GoHigh team,',
      '',
      `I'd like to share my experience for ${offering.trekTitle}.`,
      `Offering ID: ${offering.id}`,
      '',
      'My review:',
      '',
      'Rating (1-5):',
      'Comments:',
    ].join('\n'))

    window.location.href = `mailto:support@gohigh.com?subject=${encodeURIComponent(subject)}&body=${body}`
    setToast({ message: 'Opening review email...', variant: 'info' })
  }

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

  // Build gallery images array
  const galleryImages =
    offeringImages.length > 0
      ? offeringImages.map((img: any) => img.imageUrl)
      : offering.trekMainImage
      ? [offering.trekMainImage]
      : ['/assets/hero_background.jpg']

  return (
    <div className="bg-[#F7F8F5] min-h-screen">
      {/* Hero Section with Info */}
      {/* Hero Section - Title & Images */}
      <div className="relative w-full bg-gradient-to-b from-white to-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          {/* Breadcrumb */}
          <p className="text-sm text-gray-500 mb-4">
            Trek › {offering.trekLocation} › {offering.trekTitle}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Column - Title & Quick Info */}
            <div className="flex flex-col justify-between space-y-6 min-h-[500px]">
              {/* Title & Operator */}
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  {offering.trekTitle}
                </h1>
                <div className="flex items-center gap-4 flex-wrap mb-6">
                  <div className="flex items-center gap-2">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shadow-sm">
                      {offering.operatorLogo && (
                        <img
                          src={offering.operatorLogo}
                          alt={offering.operatorName}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{offering.operatorName}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span className="font-medium">{offering.reviewCount || 0} reviews</span>
                  </div>
                </div>
              </div>

              {/* Key Details Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-5 h-5 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Duration</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{Math.ceil((itinerary.length || 6))} days</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-5 h-5 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Difficulty</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900 capitalize">{offering.trekDifficulty}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-5 h-5 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Group size</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{offering.groupSizeMin}-{offering.groupSizeMax}</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-5 h-5 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Stay type</p>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{offering.stayType || 'Camps'}</p>
                </div>
              </div>
            </div>

            {/* Right Column - Image Carousel */}
            <div className="h-full min-h-[500px]">
              <div className="rounded-2xl overflow-hidden shadow-xl h-full relative group">
                {/* Main Image */}
                <div className="h-full bg-gray-100">
                  <img 
                    src={galleryImages[currentImageIndex]} 
                    alt={`${offering.trekTitle} - Image ${currentImageIndex + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Navigation Arrows - Only show if more than 1 image */}
                {galleryImages.length > 1 && (
                  <>
                    {/* Previous Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </motion.button>

                    {/* Next Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setCurrentImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.button>

                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {currentImageIndex + 1} / {galleryImages.length}
                    </div>

                    {/* Dot Indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {galleryImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            index === currentImageIndex 
                              ? 'bg-white w-8' 
                              : 'bg-white/50 hover:bg-white/75'
                          }`}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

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
                onClick={handleBookingInquiry}
                className="px-6 py-2 bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] text-white font-bold rounded-lg"
              >
                Book Now
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Detailed Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* Upcoming Dates */}
            {upcomingDates.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
              >
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Upcoming Departures</h2>
                <div className="space-y-3">
                  {upcomingDates.map((date: any) => {
                    const departureDate = new Date(date.departureDate)
                    return (
                      <div key={date.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="bg-[#2F6F4E] text-white rounded-xl px-4 py-3 text-center min-w-[70px] shadow-sm">
                            <p className="text-xs font-semibold uppercase tracking-wide">{departureDate.toLocaleString('en-US', { month: 'short' })}</p>
                            <p className="text-2xl font-bold">{departureDate.getDate()}</p>
                          </div>
                          <div>
                            <p className="text-base font-semibold text-gray-900">
                              {departureDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              {date.availableSeats} / {date.totalSeats} seats available
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#2F6F4E] bg-green-50 px-4 py-2 rounded-full border border-green-200">
                          Available
                        </span>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Itinerary Section */}
            {itinerary.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
              >
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Daily Itinerary</h2>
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
                        <h3 className="text-lg font-semibold text-[#2F6F4E]">
                          Day {day.day}: {day.title}
                        </h3>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{day.description}</p>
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
                    className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">What's included</h3>
                    <ul className="space-y-3">
                      {offering.inclusions.map((item: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-gray-700">
                          <span className="text-[#2F6F4E] font-bold mt-1">•</span>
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
                    className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">What's not included</h3>
                    <ul className="space-y-3">
                      {offering.exclusions.map((item: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 text-gray-700">
                          <span className="text-gray-400 font-bold mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            )}

            {/* Reviews Section */}
            <OfferingReviews offeringId={id} onShareExperience={handleShareExperience} />
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {/* Pricing & Booking CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#2F6F4E] to-[#1a4029] rounded-2xl p-6 text-white shadow-lg"
              >
                <p className="text-sm text-green-100 mb-2">Starting from</p>
                <h3 className="text-4xl font-bold mb-1">₹{offering.price.toLocaleString('en-IN')}</h3>
                <p className="text-sm text-green-100 mb-6">per person</p>
                
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBookingInquiry}
                  className="w-full px-6 py-4 bg-white text-[#2F6F4E] font-bold rounded-xl shadow-md hover:shadow-xl transition-all text-lg"
                >
                  Inquire About Booking
                </motion.button>
                
                <div className="mt-6 pt-6 border-t border-white/20 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Free cancellation up to 7 days</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Instant booking confirmation</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-green-200" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Expert local guides included</span>
                  </div>
                </div>
              </motion.div>

              {/* Operator Contact Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-5">Trek Operator</h3>
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                  {offering.operatorLogo && (
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-[#2F6F4E] to-[#1C4532] flex-shrink-0 shadow-sm">
                      <img
                        src={offering.operatorLogo}
                        alt={offering.operatorName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).src = '/placeholder-logo.png'
                        }}
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-base mb-1">
                      {offering.operatorName}
                    </h4>
                    <a
                      href={`/operators/${offering.operatorId}`}
                      className="text-sm text-[#2F6F4E] hover:underline font-medium inline-flex items-center gap-1"
                    >
                      View profile
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
                <OperatorContactInfo
                  email={offering.operatorEmail}
                  phoneNumbers={offering.operatorPhoneNumbers}
                  website={offering.operatorWebsite}
                  instagram={offering.operatorInstagram}
                  showLabel={true}
                />
              </motion.div>

              {/* Help Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-blue-50 rounded-xl p-5 border border-blue-200"
              >
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-blue-900 mb-1">Need assistance?</p>
                    <p className="text-sm text-blue-800">
                      Contact the operator directly for custom itineraries, gear advice, and special requests.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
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
            onClick={handleBookingInquiry}
            className="px-10 py-4 bg-white text-[#2F6F4E] font-bold rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
          >
            Book Your Adventure Today
          </motion.button>
        </div>
      </motion.div>

      {/* Safe Spacing */}
      <div className="h-12" />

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
