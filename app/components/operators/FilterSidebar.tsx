'use client'

import React from 'react'
import { motion } from 'framer-motion'

export interface FilterState {
  regions: string[]
  experienceType: string[]
  rating: string
  difficultyFocus: string[]
  groupSize: string[]
  tripStyle: string[]
  yearsExperience: string[]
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
const experienceTypes = ['Trekking', 'Road Trips', 'Both']
const ratingOptions = ['4.5+ only', '4.0+ only', 'All']
const difficultyLevels = ['Beginner', 'Moderate', 'Advanced', 'Mixed']
const groupSizes = ['Small (≤15)', 'Medium (15-25)', 'Large (25+)']
const tripStyles = ['Budget', 'Comfort', 'Premium']
const experienceYears = ['1-3 years', '3-7 years', '7+ years']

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
      filters.experienceType.length > 0 ||
      filters.rating !== 'All' ||
      filters.difficultyFocus.length > 0 ||
      filters.groupSize.length > 0 ||
      filters.tripStyle.length > 0 ||
      filters.yearsExperience.length > 0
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

      {/* Experience Type */}
      <div className="mb-6 pb-6 border-b border-gray-100">
        <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
          Experience Type
        </h3>
        <div className="space-y-2">
          {experienceTypes.map(type => (
            <label
              key={type}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.experienceType.includes(type)}
                onChange={() => handleCheckboxChange('experienceType', type)}
                className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
              />
              <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                {type}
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

      {/* Difficulty Focus */}
      <div className="mb-6 pb-6 border-b border-gray-100">
        <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
          Experience Level Focus
        </h3>
        <div className="space-y-2">
          {difficultyLevels.map(level => (
            <label
              key={level}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.difficultyFocus.includes(level)}
                onChange={() => handleCheckboxChange('difficultyFocus', level)}
                className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
              />
              <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                {level}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Group Size */}
      <div className="mb-6 pb-6 border-b border-gray-100">
        <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
          Group Size Preference
        </h3>
        <div className="space-y-2">
          {groupSizes.map(size => (
            <label
              key={size}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.groupSize.includes(size)}
                onChange={() => handleCheckboxChange('groupSize', size)}
                className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
              />
              <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                {size}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Trip Style */}
      <div className="mb-6 pb-6 border-b border-gray-100">
        <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
          Trip Style
        </h3>
        <div className="space-y-2">
          {tripStyles.map(style => (
            <label
              key={style}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.tripStyle.includes(style)}
                onChange={() => handleCheckboxChange('tripStyle', style)}
                className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
              />
              <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                {style}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Years of Experience */}
      <div className="mb-6">
        <h3 className="font-semibold text-[#1C1E1A] mb-3 text-sm">
          Years of Experience
        </h3>
        <div className="space-y-2">
          {experienceYears.map(years => (
            <label
              key={years}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.yearsExperience.includes(years)}
                onChange={() => handleCheckboxChange('yearsExperience', years)}
                className="w-4 h-4 text-[#2F6F4E] border-gray-300 rounded focus:ring-[#2F6F4E]"
              />
              <span className="ml-2 text-sm text-gray-700 group-hover:text-[#2F6F4E] transition-colors">
                {years}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
