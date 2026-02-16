'use client'

import { ThumbUpAltOutlined, ThumbUpAltRounded } from '@mui/icons-material'
import React, { useState } from 'react'

interface UpvoteButtonProps {
  upvoteCount: number
  hasUserReacted: boolean
  onToggle: () => Promise<void>
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'compact'
  className?: string
}

const sizeClasses = {
  sm: {
    button: 'px-2 py-1 text-xs gap-1',
    icon: 'w-3.5 h-3.5',
  },
  md: {
    button: 'px-3 py-1.5 text-sm gap-1.5',
    icon: 'w-4 h-4',
  },
  lg: {
    button: 'px-4 py-2 text-base gap-2',
    icon: 'w-5 h-5',
  },
}

export function UpvoteButton({
  upvoteCount,
  hasUserReacted,
  onToggle,
  disabled = false,
  size = 'md',
  variant = 'default',
  className = '',
}: UpvoteButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [localCount, setLocalCount] = useState(upvoteCount)
  const [localUpvoted, setLocalUpvoted] = useState(hasUserReacted)

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isLoading || disabled) return

    // Optimistic update
    const wasUpvoted = localUpvoted
    setLocalUpvoted(!wasUpvoted)
    setLocalCount(prev => (wasUpvoted ? prev - 1 : prev + 1))
    setIsLoading(true)

    try {
      await onToggle()
    } catch (error) {
      // Rollback on error
      setLocalUpvoted(wasUpvoted)
      setLocalCount(prev => (wasUpvoted ? prev + 1 : prev - 1))
      console.error('Failed to toggle upvote:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const sizes = sizeClasses[size]

  if (variant === 'compact') {
    return (
      <button
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={`inline-flex items-center justify-center transition-all ${
          localUpvoted ? 'text-[#2F6F4E]' : 'text-gray-600 hover:text-[#2F6F4E]'
        } disabled:opacity-50 ${className}`}
        aria-label="Upvote"
      >
        {localUpvoted ? (
          <ThumbUpAltRounded className={sizes.icon} />
        ) : (
          <ThumbUpAltOutlined className={sizes.icon} />
        )}
        <span className={`ml-1 font-medium`}>{localCount}</span>
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`inline-flex items-center rounded-lg font-semibold transition-all
        ${
          localUpvoted
            ? 'bg-[#2F6F4E] text-white hover:bg-[#25573D]'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizes.button} ${className}`}
      aria-label={localUpvoted ? 'Remove upvote' : 'Upvote'}
    >
      {localUpvoted ? (
        <ThumbUpAltRounded className={sizes.icon} />
      ) : (
        <ThumbUpAltOutlined className={sizes.icon} />
      )}
      <span>{localCount}</span>
      {isLoading && (
        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current ml-1" />
      )}
    </button>
  )
}
