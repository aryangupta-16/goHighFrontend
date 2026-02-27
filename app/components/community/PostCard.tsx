'use client'

import type { CommunityPost } from '@/app/lib/api/types'
import {
  ChatBubbleOutlineRounded,
  PersonOutlineRounded,
  ThumbUpAltOutlined,
  VisibilityOutlined,
} from '@mui/icons-material'
import { formatDistanceToNow } from 'date-fns'
import Link from 'next/link'

interface PostCardProps {
  post: CommunityPost
  className?: string
}

export function PostCard({ post, className = '' }: PostCardProps) {
  const firstImage = post.images?.[0]
  const hasMultipleImages = (post.images?.length || 0) > 1

  return (
    <Link
      href={`/community/${post.slug}`}
      className={`flex flex-col bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group h-full ${className}`}
    >
      {/* Thumbnail Image (if available) */}
      {firstImage ? (
        <div className="relative w-full h-48 bg-gray-200 shrink-0">
          <img
            src={firstImage.imageUrl}
            alt={firstImage.caption || post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {hasMultipleImages && (
            <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">
              +{(post.images?.length || 1) - 1} more
            </div>
          )}
        </div>
      ) : (
        <div className="relative w-full h-48 bg-gradient-to-br from-[#E6F2EC] to-[#F7F8F5] shrink-0 flex items-center justify-center">
          <div className="text-[#2F6F4E]/20">
            <ChatBubbleOutlineRounded className="w-16 h-16" />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 space-y-3">
        {/* Header: Author */}
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          {post.author.avatar ? (
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-5 h-5 rounded-full"
            />
          ) : (
            <PersonOutlineRounded className="w-5 h-5" />
          )}
          <span className="line-clamp-1">{post.author.name}</span>
        </div>

        {/* Trek and Operator Tags */}
        {(post.trek || post.operator) && (
          <div className="flex flex-wrap gap-2">
            {post.trek && (
              <div className="flex items-start gap-1 px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md max-w-full">
                <span className="shrink-0">📍</span>
                <span className="font-medium line-clamp-2 break-words">
                  {post.trek.title}
                </span>
              </div>
            )}
            {post.operator && (
              <div className="flex items-start gap-1 px-2 py-1 bg-green-50 text-green-700 text-xs rounded-md max-w-full">
                <span className="shrink-0">🏢</span>
                <span className="font-medium line-clamp-2 break-words">
                  {post.operator.operatorName}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Title */}
        <h3 className="text-lg font-bold text-[#1C1E1A] line-clamp-2 break-words group-hover:text-[#2F6F4E] transition-colors min-h-[3.5rem]">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed flex-1">
          {post.content}
        </p>

        {/* Footer: Stats + Time */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <ThumbUpAltOutlined className="w-4 h-4" />
              <span>{post.upvoteCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <ChatBubbleOutlineRounded className="w-4 h-4" />
              <span>{post.commentCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <VisibilityOutlined className="w-4 h-4" />
              <span>{post.viewCount}</span>
            </div>
          </div>
          <span className="text-xs text-gray-500 shrink-0">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>
    </Link>
  )
}
