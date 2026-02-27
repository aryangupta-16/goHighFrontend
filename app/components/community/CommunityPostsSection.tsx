'use client'

import { PostCard } from '@/app/components/community/PostCard'
import { usePosts } from '@/app/lib/hooks/community/useCommunity'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface CommunityPostsSectionProps {
  trekId?: string
  operatorId?: string
  offeringId?: string
}

export function CommunityPostsSection({
  trekId,
  operatorId,
  offeringId,
}: CommunityPostsSectionProps) {
  const { data, isLoading } = usePosts({
    trekId,
    operatorId,
    offeringId,
    limit: 3,
  })

  const posts = data?.posts ?? []

  // Build the "View all" link with the right filter
  const viewAllHref = (() => {
    if (trekId) return `/community?trekId=${trekId}`
    if (operatorId) return `/community?operatorId=${operatorId}`
    if (offeringId) return `/community?offeringId=${offeringId}`
    return '/community'
  })()

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 my-10">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="h-5 w-24 bg-gray-200 rounded-full animate-pulse mb-4" />
          <div className="h-7 w-64 bg-gray-200 rounded animate-pulse mb-2" />
          <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="rounded-xl overflow-hidden shadow-md">
                <div className="w-full h-48 bg-gray-200 animate-pulse" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-32 bg-gray-200 rounded animate-pulse" />
                  <div className="h-5 w-full bg-gray-200 rounded animate-pulse" />
                  <div className="h-5 w-3/4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                  <div className="h-3 w-5/6 bg-gray-200 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (posts.length === 0) return null

  return (
    <div className="max-w-7xl mx-auto px-4 my-10">
      <div className="bg-white rounded-2xl shadow-sm p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-3 py-1 bg-[#E6F2EC] text-[#2F6F4E] text-xs font-semibold rounded-full mb-3">
              Community
            </span>
            <h2 className="text-2xl font-bold text-[#1C1E1A]">
              From the Community
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              See what fellow trekkers have to say
            </p>
          </div>
          <Link
            href={viewAllHref}
            className="flex items-center gap-1.5 text-sm text-[#2F6F4E] font-medium hover:text-[#1a4029] transition-colors shrink-0 mt-1"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  )
}
