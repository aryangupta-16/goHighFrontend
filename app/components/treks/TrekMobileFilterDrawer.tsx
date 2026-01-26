'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrekFilterState } from './TrekFilterSidebar'

interface TrekMobileFilterDrawerProps {
  isOpen: boolean
  onClose: () => void
  filters: TrekFilterState
  onFilterChange: (filters: TrekFilterState) => void
  onReset: () => void
  onApply: () => void
}

const regions = [
  'Uttarakhand',
  'Himachal Pradesh',
  'Ladakh',
  'Kashmir',
  'Sikkim',
  'North East',
  'Spiti',
  'West Bengal',
]
const difficultyLevels = ['Easy', 'Moderate', 'Hard', 'Expert']
const durations = [
  'Weekend (1-3 days)',
  'Short (4-6 days)',
  'Medium (7-10 days)',
  'Long (11+ days)',
]
const priceRanges = [
  'Under ₹10,000',
  '₹10,000 - ₹15,000',
  '₹15,000 - ₹20,000',
  '₹20,000+',
]
const ratingOptions = ['4.5+ only', '4.0+ only', 'All']
const seasons = ['Spring', 'Summer', 'Monsoon', 'Autumn', 'Winter', 'All year']
const trekTypes = [
  'High altitude',
  'Valley trek',
  'Lake trek',
  'Pass crossing',
  'Glacier trek',
  'Summit trek',
  'Cultural',
  'Scenic',
]
const experienceStyles = ['Camping', 'Homestay', 'Mix']

export default function TrekMobileFilterDrawer({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onReset,
  onApply,
}: TrekMobileFilterDrawerProps) {
  const handleCheckboxChange = (
    category: keyof TrekFilterState,
    value: string,
  ) => {
    const currentValues = filters[category] as string[]
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value]

    onFilterChange({ ...filters, [category]: newValues })
  }

  const handleRadioChange = (
    category: keyof TrekFilterState,
    value: string,
  ) => {
    onFilterChange({ ...filters, [category]: value })
  }

  const hasActiveFilters = () => {
    return (
      filters.regions.length > 0 ||
      filters.difficulty.length > 0 ||
      filters.duration.length > 0 ||
      filters.priceRange.length > 0 ||
      filters.rating !== 'All' ||
      filters.bestSeasons.length > 0 ||
      filters.trekType.length > 0 ||
      filters.experienceStyle.length > 0
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed left-0 top-0 bottom-0 w-80 bg-white z-50 lg:hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-[#1C1E1A]">Filters</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Filters Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              {/* Region Filter */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Region
                </h3>
                <div className="space-y-2">
                  {regions.map(region => (
                    <label
                      key={region}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.regions.includes(region)}
                        onChange={() => handleCheckboxChange('regions', region)}
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {region}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Difficulty Filter */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Difficulty Level
                </h3>
                <div className="space-y-2">
                  {difficultyLevels.map(level => (
                    <label
                      key={level}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.difficulty.includes(level)}
                        onChange={() =>
                          handleCheckboxChange('difficulty', level)
                        }
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {level}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Duration
                </h3>
                <div className="space-y-2">
                  {durations.map(duration => (
                    <label
                      key={duration}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.duration.includes(duration)}
                        onChange={() =>
                          handleCheckboxChange('duration', duration)
                        }
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {duration}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Price Range
                </h3>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <label
                      key={range}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.priceRange.includes(range)}
                        onChange={() =>
                          handleCheckboxChange('priceRange', range)
                        }
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {range}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Minimum Rating
                </h3>
                <div className="space-y-2">
                  {ratingOptions.map(option => (
                    <label
                      key={option}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.rating === option}
                        onChange={() => handleRadioChange('rating', option)}
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Best Season Filter */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Best Season
                </h3>
                <div className="space-y-2">
                  {seasons.map(season => (
                    <label
                      key={season}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.bestSeasons.includes(season)}
                        onChange={() =>
                          handleCheckboxChange('bestSeasons', season)
                        }
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {season}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Trek Type Filter */}
              <div className="mb-6 pb-6 border-b border-gray-100">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Trek Type
                </h3>
                <div className="space-y-2">
                  {trekTypes.map(type => (
                    <label
                      key={type}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.trekType.includes(type)}
                        onChange={() => handleCheckboxChange('trekType', type)}
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Style */}
              <div className="mb-6">
                <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
                  Experience Style
                </h3>
                <div className="space-y-2">
                  {experienceStyles.map(style => (
                    <label
                      key={style}
                      className="flex items-center cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.experienceStyle.includes(style)}
                        onChange={() =>
                          handleCheckboxChange('experienceStyle', style)
                        }
                        className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
                      />
                      <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                        {style}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-gray-100 space-y-3">
              {hasActiveFilters() && (
                <button
                  onClick={onReset}
                  className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Reset Filters
                </button>
              )}
              <button
                onClick={onApply}
                className="w-full py-3 bg-[#2F6F4E] text-white rounded-xl font-medium hover:bg-[#265940] transition-colors"
              >
                Apply Filters
              </button>
            </div>

            <style jsx>{`
              .custom-scrollbar::-webkit-scrollbar {
                width: 4px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                background: #f1f1f1;
                border-radius: 10px;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #2f6f4e;
                border-radius: 10px;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                background: #265940;
              }
            `}</style>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
