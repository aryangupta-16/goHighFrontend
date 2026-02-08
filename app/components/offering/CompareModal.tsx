'use client'

import { Button } from '@/app/components/ui/Button'
import type { OfferingResponseDto } from '@/app/lib/api/types'
import { useOfferingsByTrek } from '@/app/lib/hooks/offerings/useOfferings'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus, X } from 'lucide-react'
import { useState } from 'react'

interface CompareModalProps {
  open: boolean
  onClose: () => void
  currentOffering: OfferingResponseDto
}

export default function CompareModal({
  open,
  onClose,
  currentOffering,
}: CompareModalProps) {
  const [selectedOfferings, setSelectedOfferings] = useState<
    OfferingResponseDto[]
  >([currentOffering])
  const [showOperatorList, setShowOperatorList] = useState(false)

  // Fetch other offerings for the same trek
  const { data: trekOfferings = [] } = useOfferingsByTrek(
    currentOffering.trekId,
  )

  // Filter out current offering and already selected offerings
  const availableOfferings = trekOfferings.filter(
    offering =>
      offering.id !== currentOffering.id &&
      !selectedOfferings.find(s => s.id === offering.id),
  )

  const handleAddOffering = (offering: OfferingResponseDto) => {
    if (selectedOfferings.length < 3) {
      setSelectedOfferings([...selectedOfferings, offering])
      setShowOperatorList(false)
    }
  }

  const handleRemoveOffering = (offeringId: string) => {
    // Don't allow removing the current offering (first one)
    if (offeringId === currentOffering.id) return
    setSelectedOfferings(selectedOfferings.filter(o => o.id !== offeringId))
  }

  // Parse itinerary to get duration
  const getItineraryDays = (offering: OfferingResponseDto) => {
    try {
      if (Array.isArray(offering.itinerary)) {
        return offering.itinerary.length
      } else if (typeof offering.itinerary === 'object') {
        return Object.keys(offering.itinerary).length
      }
    } catch (e) {
      return 0
    }
    return 0
  }

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] p-6 text-white flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">Compare Offerings</h2>
              <p className="text-green-100 text-sm">
                {currentOffering.trekTitle}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Render selected offerings */}
              {selectedOfferings.map((offering, index) => (
                <motion.div
                  key={offering.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative border-2 rounded-xl p-6 ${
                    offering.id === currentOffering.id
                      ? 'border-[#2F6F4E] bg-green-50'
                      : 'border-gray-200'
                  }`}
                >
                  {/* Remove button (not for current offering) */}
                  {offering.id !== currentOffering.id && (
                    <button
                      onClick={() => handleRemoveOffering(offering.id)}
                      className="absolute top-3 right-3 p-1.5 bg-red-100 hover:bg-red-200 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4 text-red-600" />
                    </button>
                  )}

                  {/* Current badge */}
                  {offering.id === currentOffering.id && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-[#2F6F4E] text-white text-xs font-bold rounded-full">
                      Current
                    </div>
                  )}

                  {/* Operator Info */}
                  <div className="flex items-center gap-3 mb-6 mt-6">
                    {offering.operatorLogo && (
                      <img
                        src={offering.operatorLogo}
                        alt={offering.operatorName}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-sm">
                        {offering.operatorName}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {offering.reviewCount || 0} reviews
                      </p>
                    </div>
                  </div>

                  {/* Comparison Fields */}
                  <div className="space-y-4">
                    {/* Price */}
                    <div className="border-b border-gray-200 pb-3">
                      <p className="text-xs text-gray-500 mb-1">Price</p>
                      <p className="text-2xl font-bold text-[#2F6F4E]">
                        ₹{offering.price.toLocaleString('en-IN')}
                      </p>
                      <p className="text-xs text-gray-500">per person</p>
                    </div>

                    {/* Duration */}
                    <div className="border-b border-gray-200 pb-3">
                      <p className="text-xs text-gray-500 mb-1">Duration</p>
                      <p className="text-lg font-bold text-gray-900">
                        {getItineraryDays(offering)} days
                      </p>
                    </div>

                    {/* Group Size */}
                    <div className="border-b border-gray-200 pb-3">
                      <p className="text-xs text-gray-500 mb-1">Group Size</p>
                      <p className="text-lg font-bold text-gray-900">
                        {offering.groupSizeMin} - {offering.groupSizeMax} people
                      </p>
                    </div>

                    {/* Stay Type */}
                    <div className="border-b border-gray-200 pb-3">
                      <p className="text-xs text-gray-500 mb-1">Stay Type</p>
                      <p className="text-lg font-bold text-gray-900 capitalize">
                        {offering.stayType || 'Camps'}
                      </p>
                    </div>

                    {/* Difficulty */}
                    <div className="border-b border-gray-200 pb-3">
                      <p className="text-xs text-gray-500 mb-1">Difficulty</p>
                      <p className="text-lg font-bold text-gray-900 capitalize">
                        {offering.trekDifficulty}
                      </p>
                    </div>

                    {/* Inclusions Count */}
                    <div className="border-b border-gray-200 pb-3">
                      <p className="text-xs text-gray-500 mb-1">
                        Inclusions ({offering.inclusions?.length || 0})
                      </p>
                      <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                        {offering.inclusions?.slice(0, 5).map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-xs text-gray-700"
                          >
                            <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="line-clamp-2">{item}</span>
                          </div>
                        ))}
                        {offering.inclusions?.length > 5 && (
                          <p className="text-xs text-gray-500 italic">
                            +{offering.inclusions.length - 5} more
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Exclusions Count */}
                    <div className="pb-3">
                      <p className="text-xs text-gray-500 mb-1">
                        Exclusions ({offering.exclusions?.length || 0})
                      </p>
                      <div className="mt-2 space-y-1 max-h-32 overflow-y-auto">
                        {offering.exclusions?.slice(0, 3).map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-xs text-gray-700"
                          >
                            <X className="w-3 h-3 text-red-600 flex-shrink-0 mt-0.5" />
                            <span className="line-clamp-2">{item}</span>
                          </div>
                        ))}
                        {offering.exclusions?.length > 3 && (
                          <p className="text-xs text-gray-500 italic">
                            +{offering.exclusions.length - 3} more
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Booking Count */}
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500 mb-1">
                        Total Bookings
                      </p>
                      <p className="text-xl font-bold text-gray-900">
                        {offering.bookingCount || 0}
                      </p>
                    </div>

                    {/* View Details Button */}
                    <Button
                      variant="outline"
                      fullWidth
                      onClick={() =>
                        window.open(`/offering/${offering.id}`, '_blank')
                      }
                      className="!py-2 !text-xs"
                    >
                      View Details
                    </Button>
                  </div>
                </motion.div>
              ))}

              {/* Add Offering Card */}
              {selectedOfferings.length < 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center min-h-[400px] relative"
                >
                  {!showOperatorList ? (
                    <button
                      onClick={() => setShowOperatorList(true)}
                      disabled={availableOfferings.length === 0}
                      className="flex flex-col items-center gap-4 text-gray-400 hover:text-[#2F6F4E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                        <Plus className="w-8 h-8" />
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-lg mb-1">
                          Add Offering
                        </p>
                        <p className="text-sm">
                          {availableOfferings.length === 0
                            ? 'No other offerings available'
                            : `${availableOfferings.length} operators available`}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div className="w-full">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-900">
                          Select Operator
                        </h3>
                        <button
                          onClick={() => setShowOperatorList(false)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {availableOfferings.map(offering => (
                          <motion.button
                            key={offering.id}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => handleAddOffering(offering)}
                            className="w-full p-4 border border-gray-200 rounded-lg hover:border-[#2F6F4E] hover:bg-green-50 transition-all text-left"
                          >
                            <div className="flex items-center gap-3 mb-2">
                              {offering.operatorLogo && (
                                <img
                                  src={offering.operatorLogo}
                                  alt={offering.operatorName}
                                  className="w-10 h-10 rounded-lg object-cover"
                                />
                              )}
                              <div className="flex-1">
                                <p className="font-semibold text-gray-900 text-sm">
                                  {offering.operatorName}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {offering.reviewCount || 0} reviews
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-gray-600">
                                ₹{offering.price.toLocaleString('en-IN')}
                              </span>
                              <span className="text-gray-600">
                                {getItineraryDays(offering)} days
                              </span>
                              <span className="text-gray-600">
                                {offering.groupSizeMin}-{offering.groupSizeMax}{' '}
                                pax
                              </span>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-4 bg-gray-50 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Comparing {selectedOfferings.length} of {trekOfferings.length}{' '}
              available offerings
            </p>
            <Button onClick={onClose} variant="outline">
              Close
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
