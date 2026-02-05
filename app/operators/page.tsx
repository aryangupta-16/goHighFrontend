'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { featuredOperators } from '@/app/data/operators'
import { useOperators } from '@/app/lib/hooks/operators/useOperators'
import FilterSidebar, {
  FilterState,
} from '@/app/components/operators/FilterSidebar'
import MobileFilterDrawer from '@/app/components/operators/MobileFilterDrawer'
import OperatorListCard from '@/app/components/operators/OperatorListCard'
import { trackOperatorListingViewed } from '@/app/lib/utils/analytics'

type SortOption = 'recommended' | 'rating' | 'experience' | 'trips'

export default function OperatorsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('recommended')
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)

  // Track operator listing viewed
  useEffect(() => {
    trackOperatorListingViewed()
  }, [])

  // Stabilize params to prevent query key changes
  const queryParams = useMemo(() => ({ status: 'approved' as const }), [])

  // Fetch operators from API
  const { data: apiOperators, isLoading, isError } = useOperators(queryParams)
  // Use only API data
  const allOperators = apiOperators?.operators || []

  console.log('Operators fetched:', allOperators, isLoading, isError)
  const [filters, setFilters] = useState<FilterState>({
    regions: [],
    rating: 'All',
  })

  // Reset filters
  const handleResetFilters = () => {
    setFilters({
      regions: [],
      rating: 'All',
    })
  }

  // Filter and sort operators
  const filteredAndSortedOperators = useMemo(() => {
    let result = [...allOperators]

    // Search filter
    if (searchQuery) {
      result = result.filter(
        op =>
          op.operatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (op.operatingRegion &&
            op.operatingRegion
              .toLowerCase()
              .includes(searchQuery.toLowerCase())),
      )
    }

    // Region filter
    if (filters.regions.length > 0) {
      result = result.filter(
        op =>
          op.operatingRegion != null &&
          filters.regions.some(region =>
            op.operatingRegion!.includes(region),
          ),
      )
    }

    // Rating filter
    if (filters.rating === '4.5+ only') {
      result = result.filter(op => op.averageRating >= 4.5)
    } else if (filters.rating === '4.0+ only') {
      result = result.filter(op => op.averageRating >= 4.0)
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.averageRating - a.averageRating
        case 'experience':
          // Sort by established year (older = more experience)
          const aYear = a.established ? parseInt(a.established) : 9999
          const bYear = b.established ? parseInt(b.established) : 9999
          return aYear - bYear
        case 'trips':
          return b.totalOfferings - a.totalOfferings
        case 'recommended':
        default:
          return (
            b.averageRating * b.totalReviews - a.averageRating * a.totalReviews
          ) // Weighted by reviews
      }
    })

    return result
  }, [allOperators, searchQuery, filters, sortBy]) // ✅ Added allOperators dependency

  // Count active filters
  const activeFilterCount = useMemo(() => {
    return (
      filters.regions.length +
      (filters.rating !== 'All' ? 1 : 0)
    )
  }, [filters])

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">
              Verified Operators
            </h1>
            <p className="text-sm sm:text-lg text-white/90">
              Discover trusted trek operators across India
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onReset={handleResetFilters}
            />
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Search and Controls */}
            <div className="mb-4 sm:mb-6">
              {/* Search Bar */}
              <div className="relative mb-3 sm:mb-4">
                <input
                  type="text"
                  placeholder="Search operators..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent transition-all text-sm sm:text-base"
                />
                <svg
                  className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>

              {/* Controls Bar */}
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 sm:px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm text-sm sm:text-base"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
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
                    <span className="bg-[#2F6F4E] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {/* Results Count */}
                <div className="text-sm text-gray-600">
                  {isLoading ? (
                    <span className="text-gray-400">Loading operators...</span>
                  ) : (
                    <>
                      Showing{' '}
                      <span className="font-semibold text-[#1C1E1A]">
                        {filteredAndSortedOperators.length}
                      </span>{' '}
                      operators
                    </>
                  )}
                </div>

                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortOption)}
                  className="px-4 py-2 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] text-sm font-medium cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest Rated</option>
                  <option value="experience">Most Experienced</option>
                  <option value="trips">Most Trips</option>
                </select>
              </div>

              {/* Active Filter Chips */}
              {activeFilterCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex flex-wrap gap-2 mt-4"
                >
                  {filters.regions.map(region => (
                    <span
                      key={region}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-sm border border-gray-200"
                    >
                      {region}
                      <button
                        onClick={() =>
                          setFilters({
                            ...filters,
                            regions: filters.regions.filter(r => r !== region),
                          })
                        }
                        className="hover:text-red-500"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </span>
                  ))}
                  {filters.rating !== 'All' && (
                    <span
                      key="rating"
                      className="inline-flex items-center gap-1 px-3 py-1 bg-white rounded-full text-sm border border-gray-200"
                    >
                      {filters.rating}
                      <button
                        onClick={() =>
                          setFilters({
                            ...filters,
                            rating: 'All',
                          })
                        }
                        className="hover:text-red-500"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </span>
                  )}
                </motion.div>
              )}
            </div>

            {/* Operators Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-80 sm:h-96 bg-white rounded-2xl animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <AnimatePresence mode="wait">
                {filteredAndSortedOperators.length > 0 ? (
                  <motion.div
                    key="operators-grid"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
                  >
                    {filteredAndSortedOperators.map((operator, index) => (
                      <OperatorListCard
                        key={operator.id}
                        operator={operator}
                        index={index}
                      />
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="no-results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-16"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
                      <svg
                        className="w-10 h-10 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-[#1C1E1A] mb-2">
                      No operators found
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Try adjusting your filters or search terms
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="px-6 py-2 bg-[#2F6F4E] text-white rounded-lg font-medium hover:bg-[#265940] transition-colors"
                    >
                      Reset Filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={() => setIsFilterDrawerOpen(false)}
        filters={filters}
        onFilterChange={setFilters}
        onReset={handleResetFilters}
      />
    </div>
  )
}
