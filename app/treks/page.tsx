'use client'

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TrekHero from '../components/treks/TrekHero'
import TrekFilterSidebar, {
  TrekFilterState,
} from '../components/treks/TrekFilterSidebar'
import TrekMobileFilterDrawer from '../components/treks/TrekMobileFilterDrawer'
import TrekListCard from '../components/treks/TrekListCard'
import { featuredTreks } from '../data/treks'
import { useTreks } from '@/app/lib/hooks/treks/useTreks'

type SortOption =
  | 'recommended'
  | 'price-low'
  | 'price-high'
  | 'duration-short'
  | 'difficulty'
  | 'rating'
  | 'popular'

export default function TreksPage() {
  const { data: apiTreks, isLoading, isError } = useTreks()
  // Use only API data
  const allTreks = apiTreks || []
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('recommended')
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

  console.log('Treks fetched:', allTreks)
  const [filters, setFilters] = useState<TrekFilterState>({
    regions: [],
    difficulty: [],
    duration: [],
    priceRange: [],
    rating: 'All',
    bestSeasons: [],
    trekType: [],
    experienceStyle: [],
  })

  // Filter logic
  const filteredAndSortedTreks = useMemo(() => {
    let result = [...allTreks]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        trek =>
          trek.title.toLowerCase().includes(query) ||
          trek.location.toLowerCase().includes(query) ||
          trek.difficulty.toLowerCase().includes(query) ||
          ((trek as any).tags &&
            (trek as any).tags.some((tag: string) =>
              tag.toLowerCase().includes(query),
            )),
      )
    }

    // Region filter
    if (filters.regions.length > 0) {
      result = result.filter(trek =>
        filters.regions.some(region => trek.location.includes(region)),
      )
    }

    // Difficulty filter
    if (filters.difficulty.length > 0) {
      result = result.filter(trek =>
        filters.difficulty.includes(trek.difficulty),
      )
    }

    // Duration filter
    if (filters.duration.length > 0) {
      result = result.filter(trek => {
        const days = parseInt(trek.duration)
        return filters.duration.some(range => {
          if (range === 'Weekend (1-3 days)') return days <= 3
          if (range === 'Short (4-6 days)') return days >= 4 && days <= 6
          if (range === 'Medium (7-10 days)') return days >= 7 && days <= 10
          if (range === 'Long (11+ days)') return days >= 11
          return false
        })
      })
    }

    // Rating filter removed - rating doesn't exist on TrekResponseDto

    // Best Season filter
    if (
      filters.bestSeasons.length > 0 &&
      !filters.bestSeasons.includes('All year')
    ) {
      result = result.filter(
        trek =>
          (trek as any).bestSeasons &&
          filters.bestSeasons.some((season: string) =>
            (trek as any).bestSeasons!.includes(season),
          ),
      )
    }

    // Trek type filter
    if (filters.trekType.length > 0) {
      result = result.filter(
        trek =>
          (trek as any).trekType &&
          filters.trekType.some((type: string) =>
            (trek as any).trekType!.includes(type),
          ),
      )
    }

    // Experience style filter
    if (filters.experienceStyle.length > 0) {
      result = result.filter(
        trek =>
          (trek as any).experienceStyle &&
          filters.experienceStyle.includes((trek as any).experienceStyle),
      )
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
      case 'price-high':
        // Price sorting removed - price doesn't exist on TrekResponseDto
        break
      case 'duration-short':
        result.sort((a, b) => parseInt(a.duration) - parseInt(b.duration))
        break
      case 'difficulty':
        const difficultyOrder = { easy: 1, moderate: 2, hard: 3, expert: 4 }
        result.sort(
          (a, b) =>
            difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty],
        )
        break
      case 'rating':
        // Rating sorting removed - rating doesn't exist on TrekResponseDto
        break
      case 'popular':
        result.sort(
          (a, b) =>
            ((b as any).isPopular ? 1 : 0) - ((a as any).isPopular ? 1 : 0),
        )
        break
      default: // recommended
        // Keep default order (manually curated)
        break
    }

    return result
  }, [searchQuery, filters, sortBy])

  const handleResetFilters = () => {
    setFilters({
      regions: [],
      difficulty: [],
      duration: [],
      priceRange: [],
      rating: 'All',
      bestSeasons: [],
      trekType: [],
      experienceStyle: [],
    })
  }

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (filters.regions.length > 0) count += filters.regions.length
    if (filters.difficulty.length > 0) count += filters.difficulty.length
    if (filters.duration.length > 0) count += filters.duration.length
    if (filters.priceRange.length > 0) count += filters.priceRange.length
    if (filters.rating !== 'All') count += 1
    if (filters.bestSeasons.length > 0) count += filters.bestSeasons.length
    if (filters.trekType.length > 0) count += filters.trekType.length
    if (filters.experienceStyle.length > 0)
      count += filters.experienceStyle.length
    return count
  }, [filters])

  const removeFilter = (category: keyof TrekFilterState, value: string) => {
    if (category === 'rating') {
      setFilters({ ...filters, rating: 'All' })
    } else {
      const currentValues = filters[category] as string[]
      setFilters({
        ...filters,
        [category]: currentValues.filter(v => v !== value),
      })
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section with Search */}
      <TrekHero searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <TrekFilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onReset={handleResetFilters}
            />
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Header Bar */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              {/* Results Count & Mobile Filter Button */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                >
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
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                    />
                  </svg>
                  <span className="font-medium">Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="bg-[#2F6F4E] text-white text-xs px-2 py-0.5 rounded-full">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <h2 className="text-2xl font-bold text-[#1C1E1A]">
                  {filteredAndSortedTreks.length} Trek
                  {filteredAndSortedTreks.length !== 1 ? 's' : ''} Found
                </h2>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-600 font-medium hidden sm:block">
                  Sort by:
                </label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortOption)}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#2F6F4E] transition-colors shadow-sm cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="duration-short">
                    Duration: Shortest First
                  </option>
                  <option value="difficulty">Difficulty: Easy to Hard</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Active Filters Chips */}
            {activeFilterCount > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {filters.regions.map(region => (
                  <motion.button
                    key={region}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => removeFilter('regions', region)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#2F6F4E] text-white rounded-full text-sm hover:bg-[#265940] transition-colors"
                  >
                    {region}
                    <svg
                      className="w-4 h-4"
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
                  </motion.button>
                ))}
                {filters.difficulty.map(diff => (
                  <motion.button
                    key={diff}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => removeFilter('difficulty', diff)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#2F6F4E] text-white rounded-full text-sm hover:bg-[#265940] transition-colors"
                  >
                    {diff}
                    <svg
                      className="w-4 h-4"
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
                  </motion.button>
                ))}
                {/* Add other filter chips similarly */}
                {activeFilterCount > 0 && (
                  <button
                    onClick={handleResetFilters}
                    className="px-3 py-1.5 text-[#2F6F4E] text-sm font-medium hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>
            )}

            {/* Trek Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-96 bg-white rounded-2xl animate-pulse"
                  />
                ))}
              </div>
            ) : filteredAndSortedTreks.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredAndSortedTreks.map((trek, index) => (
                    <TrekListCard key={trek.id} trek={trek} index={index} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <svg
                  className="w-24 h-24 mx-auto mb-6 text-gray-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No treks found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your filters or search terms
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-3 bg-[#2F6F4E] text-white rounded-xl font-medium hover:bg-[#265940] transition-colors"
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <TrekMobileFilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={filters}
        onFilterChange={setFilters}
        onReset={handleResetFilters}
        onApply={() => setIsFilterDrawerOpen(false)}
      />
    </div>
  )
}
