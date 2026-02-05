'use client'

import React, { useState, use, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { notFound } from 'next/navigation'
import { useOperator } from '@/app/lib/hooks/operators/useOperators'
import { useReviewsByOperator } from '@/app/lib/hooks/reviews/useReviews'
import { useOfferingsByOperator } from '@/app/lib/hooks/offerings/useOfferings'
import OperatorTrekCard from '@/app/components/operators/OperatorTrekCard'
import OperatorContactInfo from '@/app/components/operator/OperatorContactInfo'
import { trackOperatorViewed } from '@/app/lib/utils/analytics'

export default function OperatorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { data: apiOperator, isLoading: operatorLoading } = useOperator(id)
  const { data: reviews } = useReviewsByOperator(id)
  const { data: offerings, isLoading: offeringsLoading } =
    useOfferingsByOperator(id)

  // Track operator viewed
  useEffect(() => {
    if (apiOperator) {
      trackOperatorViewed(apiOperator.id, apiOperator.operatorName)
    }
  }, [apiOperator?.id])

  // Use only API data
  const operator = apiOperator
  
  const [imageError, setImageError] = useState(false)

  const isLoading = operatorLoading || offeringsLoading

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2F6F4E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading operator details...</p>
        </div>
      </div>
    )
  }

  if (!operator) {
    notFound()
  }

  // Use offerings from API - each offering includes trek details
  const operatorOfferings = offerings || []

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <Link
            href="/operators"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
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
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>Back to All Operators</span>
          </Link>

          {/* Operator Summary */}
          <div className="flex items-start gap-4 sm:gap-6 flex-wrap">
            {/* Logo */}
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-xl">
              {!imageError ? (
                <Image
                  src={operator.operatorLogo || '/placeholder-logo.png'}
                  alt={operator.operatorName}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2F6F4E] to-[#1C4532]">
                  <span className="text-white font-bold text-4xl">
                    {operator.operatorName.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">{operator.operatorName}</h1>
                {operator.verifiedAt && (
                  <span className="bg-white text-[#2F6F4E] px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 text-white/90 mb-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold text-lg">
                    {operator.averageRating.toFixed(1)}
                  </span>
                  <span>({operator.totalReviews} reviews)</span>
                </div>
                {operator.operatingRegion && (
                  <>
                    <span>•</span>
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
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
                      <span>{operator.operatingRegion}</span>
                    </div>
                  </>
                )}
                {operator.established && (
                  <>
                    <span>•</span>
                    <span>Established {operator.established}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        {/* Contact Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-16"
        >
          <OperatorContactInfo
            email={operator.email}
            phoneNumbers={operator.phoneNumbers}
            website={operator.website}
            instagram={operator.instagram}
            showLabel={true}
          />
        </motion.div>

        {/* Trips/Treks Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
              Trips by {operator.operatorName}
            </h2>
            <p className="text-gray-600">
              Explore {operatorOfferings.length} amazing{' '}
              {operatorOfferings.length === 1 ? 'experience' : 'experiences'}{' '}
              offered by this operator.
            </p>
          </div>

          {operatorOfferings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {operatorOfferings.map((offering: any, index: number) => {
                // Map offering data to trek format for OperatorTrekCard
                const trekData = {
                  id: offering.trekId,
                  title: offering.trekTitle,
                  mainImage: offering.trekMainImage,
                  location: offering.trekLocation,
                  difficulty: offering.trekDifficulty,
                  duration: '', // Not provided in offering response
                  altitude: 0, // Not provided in offering response
                  description: '', // Not provided in offering response
                  status: 'approved' as const,
                  createdAt: offering.createdAt,
                  updatedAt: offering.updatedAt,
                }
                return (
                  <OperatorTrekCard
                    key={offering.id}
                    trek={trekData as any}
                    operatorPrice={offering.price}
                    offeringId={offering.id}
                    index={index}
                  />
                )
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                No trips available yet
              </h3>
              <p className="text-gray-600">
                Check back soon for trip offerings from this operator.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
