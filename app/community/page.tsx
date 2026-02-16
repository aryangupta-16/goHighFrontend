'use client'

import { PostCard } from '@/app/components/community/PostCard'
import { TypeBadge } from '@/app/components/community/TypeBadge'
import { EmptyState } from '@/app/components/ui/EmptyState'
import { SkeletonCard } from '@/app/components/ui/SkeletonCard'
import type { CommunityPostType, PostSortType } from '@/app/lib/api/types'
import { usePosts, useSearchPosts } from '@/app/lib/hooks/community'
import {
  AddRounded,
  CloseRounded,
  FilterListRounded,
  SearchRounded,
} from '@mui/icons-material'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import React, { useState } from 'react'

export default function CommunityPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<PostSortType>('new')
  const [filterType, setFilterType] = useState<CommunityPostType | ''>('')
  const [page, setPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)

  const limit = 20

  // Use search or regular posts query
  const shouldSearch = searchQuery.trim().length > 0
  const searchResults = useSearchPosts({ query: searchQuery, page, limit })
  const postsResults = usePosts({
    sort: sortBy,
    type: filterType || undefined,
    page,
    limit,
  })

  const { data, isLoading, isError } = shouldSearch
    ? searchResults
    : postsResults

  const posts = data?.posts || []
  const pagination = data?.pagination

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
  }

  const handleSortChange = (newSort: PostSortType) => {
    setSortBy(newSort)
    setPage(1)
  }

  const handleTypeFilter = (type: CommunityPostType | '') => {
    setFilterType(type)
    setPage(1)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSortBy('new')
    setFilterType('')
    setPage(1)
    setShowFilters(false)
  }

  const activeFiltersCount = (filterType ? 1 : 0) + (sortBy !== 'new' ? 1 : 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-white to-[#E6F2EC]">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1D4830] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-4xl md:text-5xl font-bold">Community</h1>
            <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
              Share your adventures, ask questions, and connect with fellow
              trekkers
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mt-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 sm:pl-6 flex items-center pointer-events-none">
                  <SearchRounded className="text-gray-400 w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search by title, content, or author..."
                  className="w-full pl-12 sm:pl-16 pr-12 py-3 sm:py-5 rounded-xl sm:rounded-2xl text-sm sm:text-lg bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-[#2F6F4E] focus:outline-none shadow-2xl transition-all placeholder:text-gray-400 text-gray-800"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 sm:pr-6 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <CloseRounded className="w-5 h-5" />
                  </button>
                )}
              </div>
            </form>

            {/* Create Post Button */}
            <div className="pt-4">
              <Link
                href="/community/new"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#2F6F4E] rounded-xl font-semibold hover:bg-green-50 transition-all shadow-lg hover:shadow-xl"
              >
                <AddRounded />
                Create Post
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 space-y-4">
          {/* Mobile Filter Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-between px-4 py-2 bg-gray-100 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <FilterListRounded />
                <span className="font-medium">Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-[#2F6F4E] text-white text-xs px-2 py-0.5 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </div>
              {showFilters ? <CloseRounded /> : null}
            </button>
          </div>

          {/* Filters Content */}
          <div
            className={`${
              showFilters ? 'block' : 'hidden'
            } space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4`}
          >
            {/* Sort By */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-gray-700">Sort:</span>
              {(['new', 'trending', 'unanswered'] as PostSortType[]).map(
                sort => (
                  <button
                    key={sort}
                    onClick={() => handleSortChange(sort)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      sortBy === sort
                        ? 'bg-[#2F6F4E] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {sort === 'new' && 'New'}
                    {sort === 'trending' && 'Trending'}
                    {sort === 'unanswered' && 'Unanswered'}
                  </button>
                ),
              )}
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-gray-700">Type:</span>
              <button
                onClick={() => handleTypeFilter('')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  filterType === ''
                    ? 'bg-[#2F6F4E] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {(
                ['question', 'win', 'tip', 'discussion'] as CommunityPostType[]
              ).map(type => (
                <button
                  key={type}
                  onClick={() => handleTypeFilter(type)}
                  className={filterType === type ? '' : 'opacity-70'}
                >
                  <TypeBadge type={type} size="sm" />
                </button>
              ))}
            </div>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-gray-600 hover:text-gray-800 underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Posts Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : isError ? (
          <EmptyState
            title="Failed to load posts"
            description="Something went wrong. Please try again later."
          />
        ) : posts.length === 0 ? (
          <EmptyState
            title={searchQuery ? 'No posts found' : 'No posts yet'}
            description={
              searchQuery
                ? 'Try adjusting your search or filters'
                : 'Be the first to create a post!'
            }
            actionLabel="Create Post"
            actionHref="/community/new"
          />
        ) : (
          <>
            {/* Results Info */}
            <div className="mb-4 text-sm text-gray-600">
              Showing {posts.length} of {pagination?.total || 0} posts
              {searchQuery && ` for "${searchQuery}"`}
            </div>

            {/* Posts Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.05,
                  },
                },
              }}
            >
              <AnimatePresence mode="popLayout">
                {posts.map(post => (
                  <motion.div
                    key={post.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.3 }}
                    layout
                  >
                    <PostCard post={post} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-sm text-gray-700">
                  Page {page} of {pagination.totalPages}
                </span>
                <button
                  onClick={() =>
                    setPage(p => Math.min(pagination.totalPages, p + 1))
                  }
                  disabled={page === pagination.totalPages}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
