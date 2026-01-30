import type { LeadStatus } from '@/app/lib/api/types'

export function getLeadStatusColor(status: LeadStatus): string {
  switch (status) {
    case 'NEW':
      return 'bg-[#FEF3C7] text-[#D97706]'
    case 'CONTACTED':
      return 'bg-[#DBEAFE] text-[#1D4ED8]'
    case 'INTERESTED':
      return 'bg-[#E6F2EC] text-[#2F6F4E]'
    case 'NOT_INTERESTED':
      return 'bg-[#FEE2E2] text-[#DC2626]'
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

interface LeadStatusBadgeProps {
  status: LeadStatus
  className?: string
}

export function LeadStatusBadge({
  status,
  className = '',
}: LeadStatusBadgeProps) {
  if (!status) return null

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getLeadStatusColor(status)} ${className}`}
    >
      {status.replace('_', ' ')}
    </span>
  )
}
