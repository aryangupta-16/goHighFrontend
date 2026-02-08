'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Star, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface SimpleOfferingCardProps {
  id: string
  operatorName: string
  operatorLogo?: string
  price: number
  rating?: number
  nextDepartureDate?: string
  groupSizeMin?: number
  groupSizeMax?: number
  heroImage?: string
}

export default function SimpleOfferingCard({
  id,
  operatorName,
  operatorLogo,
  price,
  rating = 4.5,
  nextDepartureDate,
  groupSizeMin = 6,
  groupSizeMax = 15,
  heroImage,
}: SimpleOfferingCardProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Contact for dates'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
    >
      {/* Hero Image */}
      <div className="relative h-40 sm:h-48 bg-gray-200 overflow-hidden">
        {heroImage ? (
          <Image
            src={heroImage}
            alt={operatorName}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
            <span className="text-gray-600 text-sm">No image available</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5 space-y-3 sm:space-y-4">
        {/* Operator Info */}
        <div className="flex items-center gap-2 sm:gap-3">
          {operatorLogo ? (
            (console.log(operatorLogo),
            (
              <Image
                src={operatorLogo}
                alt={operatorName}
                width={32}
                height={32}
                className="sm:w-10 sm:h-10 rounded-full object-cover"
              />
            ))
          ) : (
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-xs font-bold text-gray-600">OP</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-bold text-gray-900 text-xs sm:text-sm truncate">
              {operatorName}
            </p>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-semibold text-gray-900">
                {rating}
              </span>
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="border-t border-gray-100 pt-3 sm:pt-4">
          <p className="text-xs text-gray-600 mb-1">Price per person</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900">
            ₹{price.toLocaleString('en-IN')}
          </p>
        </div>

        {/* Key Info */}
        <div className="space-y-2 sm:space-y-3 border-t border-gray-100 pt-3 sm:pt-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
            <Calendar className="w-4 h-4 text-[#2F6F4E]" />
            <span>{formatDate(nextDepartureDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Users className="w-4 h-4 text-[#2F6F4E]" />
            <span>
              Group Size: {groupSizeMin}-{groupSizeMax} pax
            </span>
          </div>
        </div>

        {/* CTA Button */}
        <Link href={`/offering/${id}`} className="block pt-2">
          <motion.button
            whileHover={{ gap: 8 }}
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-[#2F6F4E] text-[#2F6F4E] font-bold rounded-lg hover:bg-[#2F6F4E] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  )
}
