'use client'

import type { GetOfferingReviewsParams } from '@/app/lib/api/types'
import { useOfferingReviews } from '@/app/lib/hooks/reviews/useReviews'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { useState } from 'react'

interface OfferingReviewsProps {
  offeringId: string
  onShareExperience?: () => void
}

export default function OfferingReviews({
  offeringId,
  onShareExperience,
}: OfferingReviewsProps) {
  const [sortBy] = useState<'helpful' | 'recent'>('recent')
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [currentPage, setCurrentPage] = useState(1)

  // Ensure offeringId is a valid string
  if (!offeringId || typeof offeringId !== 'string') {
    return (
      <motion.div
        className="bg-white rounded-2xl p-8 shadow-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center py-12">
          <p className="text-gray-600">
            Unable to load reviews - Invalid offering ID
          </p>
        </div>
      </motion.div>
    )
  }

  // Build params based on filters
  const params: GetOfferingReviewsParams = {
    sortBy: sortBy === 'helpful' ? 'mostHelpful' : 'recent',
    ...(selectedRating && {
      minRating: selectedRating,
      maxRating: selectedRating,
    }),
    page: currentPage,
    limit: 10,
  }

  // Fetch reviews
  const {
    data: reviewData,
    isLoading,
    isError,
  } = useOfferingReviews(
    offeringId,
    Object.keys(params).length > 0 ? params : undefined,
  )

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  }

  // Error state (only show error if not loading and there's actually an error)
  if (isError || (!isLoading && !reviewData)) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white rounded-2xl p-8 shadow-md"
      >
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">Unable to load reviews</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-[#2F6F4E] text-white rounded-lg font-semibold"
          >
            Try Again
          </motion.button>
        </div>
      </motion.div>
    )
  }

  const summary = reviewData?.summary ?? {
    totalReviews: 0,
    averageRating: 0,
    ratingDistribution: {},
    reviewsWithResponse: 0,
    verifiedPercentage: 0,
  }

  const reviews = reviewData?.reviews ?? []

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-2xl p-8 shadow-md relative"
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 border-2 border-[#2F6F4E] border-t-transparent rounded-full"
          />
        </div>
      )}

      {/* Header */}
      <motion.div variants={itemVariants} className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Traveler Reviews
        </h2>

        {/* Rating Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Overall Rating */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <p className="text-gray-600 text-sm font-semibold mb-2">
              Average Rating
            </p>
            <div className="flex items-center gap-4">
              <div>
                <p className="text-5xl font-bold text-[#2F6F4E]">
                  {Number(summary.averageRating || 0).toFixed(1)}
                </p>
                <p className="text-sm text-gray-600">out of 5</p>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < Math.floor(summary.averageRating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              Based on {summary.totalReviews} reviews (
              {summary.verifiedPercentage}% verified)
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map(rating => {
              const count = summary.ratingDistribution?.[rating.toString()] || 0
              const percentage =
                summary.totalReviews > 0
                  ? ((count / summary.totalReviews) * 100).toFixed(0)
                  : '0'

              return (
                <motion.div
                  key={rating}
                  whileHover={{ scale: 1.02 }}
                  onClick={() =>
                    setSelectedRating(selectedRating === rating ? null : rating)
                  }
                  className={`flex items-center gap-3 cursor-pointer p-2 rounded-lg transition-colors ${
                    selectedRating === rating
                      ? 'bg-green-50'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-1 w-24">
                    <span className="text-sm font-semibold text-gray-700">
                      {rating}
                    </span>
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-yellow-400 h-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {count}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          {selectedRating && (
            <button
              onClick={() => setSelectedRating(null)}
              className="text-sm text-[#2F6F4E] hover:underline font-semibold"
            >
              Clear filter
            </button>
          )}
        </div>
      </motion.div>

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <motion.div variants={itemVariants} className="space-y-4">
          {reviews.map(review => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              {/* Review Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={
                      review.reviewer.avatar ||
                      `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.reviewer.name}`
                    }
                    alt={review.reviewer.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">
                        {review.reviewer.name}
                      </h3>
                      {review.isVerified && (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-600">
                        {new Date(review.createdAt).toLocaleDateString(
                          'en-IN',
                          {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          },
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {review.comment}
                </p>
              </div>

              {/* Operator Response */}
              {(() => {
                if (!review.operatorResponse) return null

                const operatorResponse =
                  typeof review.operatorResponse === 'string'
                    ? {
                        response: review.operatorResponse,
                        respondedAt: review.createdAt,
                      }
                    : review.operatorResponse

                return (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 pl-4 border-l-2 border-[#2F6F4E] bg-green-50 rounded-r-lg p-4"
                  >
                    <p className="text-xs font-bold text-[#2F6F4E] mb-2">
                      Operator Response
                    </p>
                    <p className="text-sm text-gray-700 mb-1">
                      {operatorResponse.response}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(
                        operatorResponse.respondedAt || review.createdAt,
                      ).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </motion.div>
                )
              })()}
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="text-center py-12">
          <p className="text-gray-600 mb-4">No reviews yet</p>
          <p className="text-sm text-gray-500">
            Be the first to share your experience
          </p>
        </motion.div>
      )}

      {/* Pagination */}
      {reviewData?.totalPages && reviewData.totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mt-8 pt-8 border-t border-gray-200 flex items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200"
          >
            Previous
          </motion.button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {reviewData.totalPages}
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              setCurrentPage(p => Math.min(reviewData?.totalPages || p, p + 1))
            }
            disabled={!reviewData?.hasNextPage}
            className="px-4 py-2 bg-[#2F6F4E] text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#1e4d38]"
          >
            Next
          </motion.button>
        </motion.div>
      )}

      {/* Write Review CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mt-8 pt-8 border-t border-gray-200 text-center"
      >
        <p className="text-gray-600 mb-4">Have you been on this trek?</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onShareExperience}
          className="px-8 py-3 bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all"
        >
          Share Your Experience
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
