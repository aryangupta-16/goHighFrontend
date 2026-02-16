'use client'

import type { CommunityPostType } from '@/app/lib/api/types'
import {
  EmojiEventsRounded,
  ForumRounded,
  HelpOutlineRounded,
  LightbulbRounded,
} from '@mui/icons-material'

interface TypeBadgeProps {
  type: CommunityPostType
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
  className?: string
}

const typeConfig = {
  question: {
    label: 'Question',
    icon: HelpOutlineRounded,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-200',
  },
  win: {
    label: 'Win',
    icon: EmojiEventsRounded,
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    borderColor: 'border-green-200',
  },
  tip: {
    label: 'Tip',
    icon: LightbulbRounded,
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    borderColor: 'border-orange-200',
  },
  discussion: {
    label: 'Discussion',
    icon: ForumRounded,
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-700',
    borderColor: 'border-purple-200',
  },
}

const sizeClasses = {
  sm: {
    container: 'px-2 py-0.5 text-xs',
    icon: 'w-3 h-3',
  },
  md: {
    container: 'px-3 py-1 text-sm',
    icon: 'w-4 h-4',
  },
  lg: {
    container: 'px-4 py-1.5 text-base',
    icon: 'w-5 h-5',
  },
}

export function TypeBadge({
  type,
  size = 'md',
  showIcon = true,
  className = '',
}: TypeBadgeProps) {
  const config = typeConfig[type]
  const Icon = config.icon
  const sizes = sizeClasses[size]

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold border
        ${config.bgColor} ${config.textColor} ${config.borderColor} 
        ${sizes.container} ${className}`}
    >
      {showIcon && <Icon className={sizes.icon} />}
      <span>{config.label}</span>
    </span>
  )
}
