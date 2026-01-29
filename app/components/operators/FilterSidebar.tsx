'use client'

import React from 'react'
import { motion } from 'framer-motion'

export interface FilterState {
  regions: string[]
  rating: string
}

interface FilterSidebarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  onReset: () => void
}

const regions = [
  'Uttarakhand',
  'Himachal Pradesh',
  'Ladakh',
  'Spiti',
  'Kashmir',
  'Sikkim',
  'North East',
]
const ratingOptions = ['4.5+ only', '4.0+ only', 'All']

export default function FilterSidebar({
  filters,
  onFilterChange,
  onReset,
}: FilterSidebarProps) {
  const handleCheckboxChange = (category: keyof FilterState, value: string) => {
    const currentValues = filters[category] as string[]
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value]

    onFilterChange({ ...filters, [category]: newValues })
  }

  const handleRadioChange = (category: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [category]: value })
  }

  const hasActiveFilters = () => {
    return (
      filters.regions.length > 0 ||
      filters.rating !== 'All'
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-[#1C1E1A]">Filters</h2>
        {hasActiveFilters() && (
          <button
            onClick={onReset}
            className="text-sm text-[#2F6F4E] hover:underline font-medium"
          >
            Reset All
          </button>
        )}
      </div>

      {/* Region Filter */}
      <div className="mb-6 pb-6 border-b border-gray-100">
        <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
          Region of Operation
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

      {/* Rating Filter */}
      <div className="mb-6">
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
    </div>
  )
}
