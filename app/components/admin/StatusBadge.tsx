'use client'

import React from 'react'
import {
  CheckCircle,
  Cancel,
  Schedule,
  Error as ErrorIcon,
} from '@mui/icons-material'

export type StatusType =
  | 'approved'
  | 'pending'
  | 'rejected'
  | 'suspended'
  | 'active'
  | 'inactive'
  | 'completed'
  | 'confirmed'
  | 'cancelled'
  | 'processing'
  | 'failed'

const statusConfig: Record<
  StatusType,
  { color: string; bgColor: string; icon: React.ReactNode }
> = {
  approved: { color: '#10B981', bgColor: '#DCFCE7', icon: <CheckCircle /> },
  active: { color: '#10B981', bgColor: '#DCFCE7', icon: <CheckCircle /> },
  completed: { color: '#10B981', bgColor: '#DCFCE7', icon: <CheckCircle /> },
  confirmed: { color: '#3B82F6', bgColor: '#DBEAFE', icon: <CheckCircle /> },
  pending: { color: '#F59E0B', bgColor: '#FEF3C7', icon: <Schedule /> },
  processing: { color: '#3B82F6', bgColor: '#DBEAFE', icon: <Schedule /> },
  rejected: { color: '#DC2626', bgColor: '#FEE2E2', icon: <Cancel /> },
  suspended: { color: '#EF4444', bgColor: '#FEE2E2', icon: <ErrorIcon /> },
  inactive: { color: '#9CA3AF', bgColor: '#F3F4F6', icon: <Cancel /> },
  cancelled: { color: '#6B7280', bgColor: '#F3F4F6', icon: <Cancel /> },
  failed: { color: '#DC2626', bgColor: '#FEE2E2', icon: <Cancel /> },
}

interface StatusBadgeProps {
  status: StatusType
  className?: string
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    color: '#6B7280',
    bgColor: '#F3F4F6',
    icon: <span>-</span>,
  }

  return (
    <div
      className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${className}`}
      style={{
        backgroundColor: config.bgColor,
        color: config.color,
      }}
    >
      <div
        className="flex h-4 w-4 items-center justify-center"
        style={{ color: config.color }}
      >
        {config.icon}
      </div>
      <span className="capitalize">{status}</span>
    </div>
  )
}

export default StatusBadge
