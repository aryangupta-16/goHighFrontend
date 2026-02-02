'use client'

import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { useState } from 'react'
import { Star, Reply as ReplyIcon } from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'
import { Textarea } from '@/app/components/ui/Textarea'
import { useOperatorProfile } from '@/app/lib/hooks/operators/useOperators'
import {
  useReviewsByOperator,
  useRespondToReview,
} from '@/app/lib/hooks/reviews/useReviews'
import type { ReviewResponseDto } from '@/app/lib/api/types'

export default function OperatorReviewsPage() {
  return (
    <OperatorOnboardingGuard>
      <OperatorReviewsContent />
    </OperatorOnboardingGuard>
  )
}

function OperatorReviewsContent() {
  const [respondingTo, setRespondingTo] = useState<string | null>(null)
  const [responseText, setResponseText] = useState('')

  const { data: profile } = useOperatorProfile()
  const {
    data: reviews = [],
    isLoading,
    error,
  } = useReviewsByOperator(profile?.operatorId || '')
  const respondToReview = useRespondToReview()

  const handleSubmitResponse = async (reviewId: string) => {
    if (!responseText.trim()) return

    try {
      await respondToReview.mutateAsync({
        reviewId,
        data: { operatorResponse: responseText },
      })
      setRespondingTo(null)
      setResponseText('')
    } catch (error) {
      console.error('Failed to respond to review:', error)
    }
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? 'text-[#FFA500]' : 'text-[#E5E7EB]'
            }`}
            sx={{ fill: i < rating ? '#FFA500' : '#E5E7EB' }}
          />
        ))}
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            Reviews Management
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
            Customer Reviews
          </h1>
          <p className="text-[#6B7280] mt-1">
            View and respond to reviews from your customers.
          </p>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-12 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
              <p className="text-[#6B7280] mt-4">Loading reviews...</p>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-12 text-center">
              <p className="text-lg text-[#DC2626]">Failed to load reviews</p>
              <p className="text-sm text-[#6B7280] mt-2">
                {error instanceof Error
                  ? error.message
                  : 'Please try again later'}
              </p>
              <Button className="mt-4" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-12 text-center">
              <p className="text-lg text-[#6B7280]">No reviews yet</p>
              <p className="text-sm text-[#6B7280] mt-2">
                Reviews from your customers will appear here.
              </p>
            </div>
          ) : (
            reviews.map(review => (
              <div
                key={review.id}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm space-y-4"
              >
                {/* Review Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-semibold text-[#1C1E1A]">
                        {review.userName}
                      </p>
                      {renderStars(review.rating)}
                    </div>
                    <p className="text-sm text-[#6B7280]">
                      {review.trekTitle} •{' '}
                      {new Date(review.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                {/* Review Content */}
                <div>
                  <p className="text-[#4B5563] leading-relaxed">
                    {review.comment || 'No comment provided'}
                  </p>
                </div>

                {/* Operator Response */}
                {review.operatorResponse ? (
                  <div className="bg-[#F9FAFB] rounded-xl p-4 border-l-4 border-[#2F6F4E]">
                    <div className="flex items-center gap-2 mb-2">
                      <ReplyIcon className="w-4 h-4 text-[#2F6F4E]" />
                      <p className="text-sm font-semibold text-[#2F6F4E]">
                        Your Response
                      </p>
                    </div>
                    <p className="text-[#4B5563] text-sm leading-relaxed">
                      {review.operatorResponse}
                    </p>
                  </div>
                ) : respondingTo === review.id ? (
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Write your response..."
                      value={responseText}
                      onChange={e => setResponseText(e.target.value)}
                      rows={4}
                      className="w-full"
                    />
                    <div className="flex items-center gap-2">
                      <Button
                        variant="secondary"
                        onClick={() => handleSubmitResponse(review.id)}
                        disabled={
                          !responseText.trim() || respondToReview.isPending
                        }
                      >
                        {respondToReview.isPending
                          ? 'Submitting...'
                          : 'Submit Response'}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setRespondingTo(null)
                          setResponseText('')
                        }}
                        disabled={respondToReview.isPending}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="px-4 py-2"
                    onClick={() => setRespondingTo(review.id)}
                  >
                    <ReplyIcon className="w-4 h-4 mr-2" />
                    Respond to Review
                  </Button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
