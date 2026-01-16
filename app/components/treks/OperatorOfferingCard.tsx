'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { TrekOperatorOffering } from '@/app/data/trek-operators';
import { Operator } from '@/app/data/operators';

interface OperatorOfferingCardProps {
  offering: TrekOperatorOffering;
  operator: Operator;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function OperatorOfferingCard({
  offering,
  operator,
  isExpanded,
  onToggle
}: OperatorOfferingCardProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [imageError, setImageError] = useState(false);

  const getNextAvailableDate = () => {
    if (offering.availableDates.length > 0) {
      return new Date(offering.availableDates[0].date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short'
      });
    }
    return 'No dates';
  };

  return (
    <motion.div
      layout
      className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-[#2F6F4E] transition-colors"
    >
      {/* Card Header - Always Visible */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          {/* Operator Logo & Info */}
          <div className="flex items-start gap-4 flex-1">
            {/* Logo */}
            <div className="relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-[#2F6F4E] to-[#1C4532]">
              {!imageError ? (
                <Image
                  src={operator.operatorLogo || ''}
                  alt={operator.operatorName}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl">
                  {operator.operatorName.charAt(0)}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-[#1C1E1A] truncate">{operator.operatorName}</h3>
                {operator.isVerified && (
                  <span className="text-[#2F6F4E]" title="Verified Operator">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold">{offering.rating}</span>
                  <span>({operator.totalReviews})</span>
                </div>
                <span>•</span>
                <span>Est. {operator.established || 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Price & CTA */}
          <div className="text-right flex-shrink-0">
            <div className="text-sm text-gray-600 mb-1">Starting from</div>
            <div className="text-2xl font-bold text-[#2F6F4E] mb-2">
              ₹{offering.price.toLocaleString('en-IN')}
            </div>
            <button
              onClick={onToggle}
              className="px-5 py-2 bg-[#2F6F4E] text-white rounded-xl font-medium hover:bg-[#265940] transition-all text-sm"
            >
              {isExpanded ? 'Hide Details' : 'View Details'}
            </button>
          </div>
        </div>

        {/* Quick Info - Always Visible */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Next Date</div>
            <div className="text-sm font-semibold text-[#1C1E1A]">{getNextAvailableDate()}</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Group Size</div>
            <div className="text-sm font-semibold text-[#1C1E1A]">
              {offering.groupSize.min}-{offering.groupSize.max} people
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Stay Type</div>
            <div className="text-sm font-semibold text-[#1C1E1A] truncate">{offering.stayType}</div>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-100 overflow-hidden"
          >
            <div className="p-6 space-y-6">
              {/* Itinerary */}
              <div>
                <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">Day-wise Itinerary</h4>
                <div className="space-y-3">
                  {offering.itinerary.map((day) => (
                    <div key={day.day} className="border-l-4 border-[#2F6F4E] pl-4 py-2">
                      <div className="font-semibold text-[#1C1E1A] mb-1">
                        Day {day.day}: {day.title}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{day.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {day.activities.map((activity, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-3">✅ Inclusions</h4>
                  <ul className="space-y-2">
                    {offering.inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-3">❌ Exclusions</h4>
                  <ul className="space-y-2">
                    {offering.exclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-red-500 mt-1">✕</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Cancellation Policy */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-semibold text-[#1C1E1A] mb-2">📋 Cancellation Policy</h4>
                <p className="text-sm text-gray-700">{offering.cancellationPolicy}</p>
              </div>

              {/* Date Selection & Booking */}
              <div className="bg-[#F7F8F5] rounded-xl p-6">
                <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">Select Date & Book</h4>
                <div className="space-y-4">
                  {/* Date Dropdown */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Choose a Date
                    </label>
                    <select
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#2F6F4E] transition-colors"
                    >
                      <option value="">Select a date</option>
                      {offering.availableDates.map((dateInfo, idx) => (
                        <option key={idx} value={dateInfo.date}>
                          {new Date(dateInfo.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                          {' '}
                          ({dateInfo.availableSeats} seats available)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Book Button */}
                  <button
                    disabled={!selectedDate}
                    className="w-full py-4 bg-[#2F6F4E] text-white rounded-xl font-bold text-lg hover:bg-[#265940] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {selectedDate ? `Book Now for ₹${offering.price.toLocaleString('en-IN')}` : 'Select a date to book'}
                  </button>
                </div>
              </div>

              {/* Reviews */}
              {offering.reviews.length > 0 && (
                <div>
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">Reviews</h4>
                  <div className="space-y-3">
                    {offering.reviews.map((review) => (
                      <div key={review.id} className="bg-white border border-gray-200 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-semibold text-[#1C1E1A]">{review.userName}</div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, idx) => (
                              <svg
                                key={idx}
                                className={`w-4 h-4 ${
                                  idx < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">{review.comment}</p>
                        <div className="text-xs text-gray-500 mt-2">
                          {new Date(review.date).toLocaleDateString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
