'use client'

import { motion } from 'framer-motion'
import { Calendar, Check, Minus, Plus } from 'lucide-react'
import { useState } from 'react'

interface OfferingBookingSidebarProps {
  price: number
  rating?: number
  nextDeparture?: string
  duration?: string
  groupSizeMin?: number
  groupSizeMax?: number
  onBook?: (participants: number, selectedDate: string) => void
}

export default function OfferingBookingSidebar({
  price,
  rating,
  nextDeparture,
  duration,
  groupSizeMin,
  groupSizeMax,
  onBook,
}: OfferingBookingSidebarProps) {
  const [participants, setParticipants] = useState(1)
  const [selectedDate, setSelectedDate] = useState(nextDeparture || '')

  const totalPrice = price * participants

  // Calculate min and max dates (today and 90 days from now)
  const today = new Date()
  const minDate = today.toISOString().split('T')[0]
  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 90)
  const maxDateStr = maxDate.toISOString().split('T')[0]

  const handleIncrement = () => {
    if (groupSizeMax && participants < groupSizeMax) {
      setParticipants(participants + 1)
    }
  }

  const handleDecrement = () => {
    if (participants > 1) {
      setParticipants(participants - 1)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-32 bg-white rounded-2xl shadow-xl p-6 space-y-6"
    >
      {/* Price Section */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
        <p className="text-sm text-gray-600 mb-2">Price per person</p>
        <p className="text-4xl font-bold text-[#2F6F4E] mb-2">
          ₹{price.toLocaleString('en-IN')}
        </p>
        <p className="text-xs text-gray-600">{duration} trek</p>
      </div>

      {/* Date Selector */}
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-3">
          Select Departure Date
        </label>
        <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3 border border-gray-200">
          <Calendar className="w-5 h-5 text-[#2F6F4E]" />
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            min={minDate}
            max={maxDateStr}
            className="flex-1 bg-transparent text-gray-900 font-semibold outline-none"
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {nextDeparture
            ? `Next available: ${new Date(nextDeparture).toLocaleDateString('en-IN')}`
            : 'Check availability'}
          {' • '}Book up to 90 days in advance
        </p>
      </div>

      {/* Participants Selector */}
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-3">
          Number of Participants
        </label>
        <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4 border border-gray-200">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDecrement}
            disabled={participants <= 1}
            className="p-2 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Minus className="w-5 h-5 text-gray-700" />
          </motion.button>

          <span className="text-2xl font-bold text-gray-900 w-12 text-center">
            {participants}
          </span>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleIncrement}
            disabled={!groupSizeMax || participants >= groupSizeMax}
            className="p-2 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-5 h-5 text-gray-700" />
          </motion.button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Group size: {groupSizeMin}-{groupSizeMax} people
        </p>
      </div>

      {/* Pricing Breakdown */}
      <div className="bg-gray-50 rounded-lg p-4 space-y-2 border border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">
            ₹{price.toLocaleString('en-IN')} × {participants} person
            {participants > 1 ? 's' : ''}
          </span>
          <span className="font-semibold text-gray-900">
            ₹{totalPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="border-t border-gray-200 pt-2 mt-2">
          <div className="flex justify-between">
            <span className="font-bold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-[#2F6F4E]">
              ₹{totalPrice.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      {/* Book Now Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onBook?.(participants, selectedDate)}
        className="w-full px-6 py-4 bg-gradient-to-r from-[#2F6F4E] to-[#1e4d38] text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
      >
        Book Now
      </motion.button>

      {/* Trust Badges */}
      <div className="space-y-3 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-3 text-sm">
          <div className="p-2 bg-green-100 rounded-lg">
            <Check className="w-4 h-4 text-green-600" />
          </div>
          <span className="text-gray-700">48-hour free cancellation</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="p-2 bg-green-100 rounded-lg">
            <Check className="w-4 h-4 text-green-600" />
          </div>
          <span className="text-gray-700">Money-back guarantee</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="p-2 bg-green-100 rounded-lg">
            <Check className="w-4 h-4 text-green-600" />
          </div>
          <span className="text-gray-700">24/7 expert support</span>
        </div>
      </div>

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        className="w-full px-6 py-3 bg-white border-2 border-gray-300 text-gray-900 font-bold rounded-lg hover:border-[#2F6F4E] hover:text-[#2F6F4E] transition-all"
      >
        ♥ Save for Later
      </motion.button>
    </motion.div>
  )
}
