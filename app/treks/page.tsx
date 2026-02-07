'use client'

import React, { useState, useMemo, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import TrekHero from '../components/treks/TrekHero'
import TrekFilterSidebar, {
  TrekFilterState,
} from '../components/treks/TrekFilterSidebar'
import TrekMobileFilterDrawer from '../components/treks/TrekMobileFilterDrawer'
import TrekListCard from '../components/treks/TrekListCard'
import { featuredTreks } from '../data/treks'
import { useTreks } from '@/app/lib/hooks/treks/useTreks'
import { trackTrekListingViewed } from '@/app/lib/utils/analytics'
import { matchesSeasonFilter } from '@/app/lib/utils/seasonMapping'

type SortOption =
  | 'recommended'
  | 'price-low'
  | 'price-high'
  | 'duration-short'
  | 'difficulty'
  | 'rating'
  | 'popular'

function TreksPageContent() {
  const searchParams = useSearchParams()
  const { data: apiTreks, isLoading, isError, isFetching } = useTreks()
  // Use only API data
  const allTreks = apiTreks || []
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('recommended')
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

  const [filters, setFilters] = useState<TrekFilterState>({
    regions: [],
    difficulty: [],
    duration: [],
    bestSeasons: [],
  })

  // Handle URL parameters on initial load
  useEffect(() => {
    const query = searchParams.get('q')
    const difficulty = searchParams.get('difficulty')
    const region = searchParams.get('region')
    const season = searchParams.get('season')

    if (query) {
      setSearchQuery(query)
    }

    const newFilters: TrekFilterState = {
      regions: region && region !== 'all' ? [region] : [],
      difficulty: difficulty && difficulty !== 'all' ? [difficulty.charAt(0).toUpperCase() + difficulty.slice(1)] : [],
      duration: [],
      bestSeasons: season && season !== 'all' ? [season.charAt(0).toUpperCase() + season.slice(1)] : [],
    }

    if (newFilters.regions.length > 0 || newFilters.difficulty.length > 0 || newFilters.bestSeasons.length > 0) {
      setFilters(newFilters)
    }
  }, [searchParams])

  // Filter logic
  const filteredAndSortedTreks = useMemo(() => {
    let result = [...allTreks]

    if (allTreks.length > 0 && (filters.regions.length > 0 || filters.difficulty.length > 0 || filters.duration.length > 0 || filters.bestSeasons.length > 0) === false) {
      console.log('[TREK] No filters applied, showing all treks:', result.length)
    }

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
      result = result.filter(trek => {
        // Convert both to lowercase for case-insensitive comparison
        const trekDifficulty = trek.difficulty.toLowerCase()
        const matches = filters.difficulty.some(
          d => d.toLowerCase() === trekDifficulty
        )
        return matches
      })
    }

    // Duration filter
    if (filters.duration.length > 0) {
      result = result.filter(trek => {
        // Parse duration string format: "8 days / 7 nights" → extract 8
        const match = trek.duration.match(/^(\d+)\s+days?/)
        const days = match ? parseInt(match[1]) : 0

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

    // Best Season filter - supports both months and seasons
    if (filters.bestSeasons.length > 0) {
      result = result.filter(trek =>
        matchesSeasonFilter((trek as any).bestSeasons, filters.bestSeasons)
      )
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
      case 'price-high':
        // Price sorting removed - price doesn't exist on TrekResponseDto
        break
      case 'duration-short':
        result.sort((a, b) => {
          const aMatch = a.duration.match(/^(\d+)\s+days?/)
          const bMatch = b.duration.match(/^(\d+)\s+days?/)
          const aDays = aMatch ? parseInt(aMatch[1]) : 0
          const bDays = bMatch ? parseInt(bMatch[1]) : 0
          return aDays - bDays
        })
        break
      case 'difficulty':
        const difficultyOrder = { easy: 1, moderate: 2, hard: 3, expert: 4 }
        result.sort(
          (a, b) =>
            (difficultyOrder[a.difficulty as keyof typeof difficultyOrder] || 0) -
            (difficultyOrder[b.difficulty as keyof typeof difficultyOrder] || 0),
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
  }, [allTreks, searchQuery, filters, sortBy])

  // Debug logging - only on important data changes
  useEffect(() => {
    console.log('[TREK DEBUG] Data state:', {
      isLoading,
      isFetching,
      allTreksCount: allTreks.length,
      filteredCount: filteredAndSortedTreks.length,
      activeFilters: filters,
    })
  }, [allTreks, isLoading, isFetching, filteredAndSortedTreks, filters])

  // Track trek listing viewed
  useEffect(() => {
    trackTrekListingViewed()
  }, [])

  const handleResetFilters = () => {
    setFilters({
      regions: [],
      difficulty: [],
      duration: [],
      bestSeasons: [],
    })
  }

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (filters.regions.length > 0) count += filters.regions.length
    if (filters.difficulty.length > 0) count += filters.difficulty.length
    if (filters.duration.length > 0) count += filters.duration.length
    if (filters.bestSeasons.length > 0) count += filters.bestSeasons.length
    return count
  }, [filters])

  const removeFilter = (category: keyof TrekFilterState, value: string) => {
    const currentValues = filters[category] as string[]
    setFilters({
      ...filters,
      [category]: currentValues.filter(v => v !== value),
    })
  }

  // Handle quick filter buttons from TrekHero
  const handleQuickFilter = (filterType: string, value: string) => {
    switch (filterType) {
      case 'altitude':
        // Filter by high altitude (> 15000 ft)
        setSearchQuery('high altitude')
        break
      case 'season':
        // Add season to bestSeasons filter
        setFilters(prev => ({
          ...prev,
          bestSeasons: prev.bestSeasons.includes(value)
            ? prev.bestSeasons
            : [...prev.bestSeasons, value]
        }))
        break
      case 'popular':
        // Sort by popular
        setSortBy('popular')
        break
      case 'difficulty':
        // Add difficulty filter
        setFilters(prev => ({
          ...prev,
          difficulty: prev.difficulty.includes(value)
            ? prev.difficulty
            : [...prev.difficulty, value]
        }))
        break
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section with Search */}
      <TrekHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onQuickFilter={handleQuickFilter}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        <div className="flex gap-6 sm:gap-8">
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
            <div className="flex items-center justify-between mb-4 sm:mb-6 flex-wrap gap-3 sm:gap-4">
              {/* Results Count & Mobile Filter Button */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 sm:px-4 py-2 bg-white border border-gray-200 rounded-lg sm:rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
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
                  <span className="text-sm sm:text-base font-medium">Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="bg-[#2F6F4E] text-white text-xs px-2 py-0.5 rounded-full">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <h2 className="text-lg sm:text-2xl font-bold text-[#1C1E1A]">
                  {isLoading ? (
                    <span className="text-gray-400">Loading treks...</span>
                  ) : (
                    <>
                      {filteredAndSortedTreks.length} Trek
                      {filteredAndSortedTreks.length !== 1 ? 's' : ''} Found
                    </>
                  )}
                </h2>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 sm:gap-3">
                <label className="text-xs sm:text-sm text-gray-600 font-medium hidden sm:block">
                  Sort by:
                </label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortOption)}
                  className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-white border border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:border-[#2F6F4E] transition-colors shadow-sm cursor-pointer"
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
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-80 sm:h-96 bg-white rounded-2xl animate-pulse"
                  />
                ))}
              </div>
            ) : filteredAndSortedTreks.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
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

// Wrap with Suspense to handle useSearchParams
export default function TreksPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E]"></div>
          <p className="mt-4 text-gray-600">Loading treks...</p>
        </div>
      </div>
    }>
      <TreksPageContent />
    </Suspense>
  )
}
