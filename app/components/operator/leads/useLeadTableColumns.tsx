'use client'

import { Button } from '@/app/components/ui/Button'
import { DataTableColumn } from '@/app/components/ui/Table'
import type { LeadResponseDto } from '@/app/lib/api/types'
import { ContentCopy, Visibility } from '@mui/icons-material'
import { LeadStatusBadge } from '../LeadStatusBadge'

interface UseLeadTableColumnsProps {
  onCopy: (text: string, label: string) => void
  onViewLead: (leadId: string) => void
}

export function useLeadTableColumns({
  onCopy,
  onViewLead,
}: UseLeadTableColumnsProps): DataTableColumn<LeadResponseDto>[] {
  return [
    {
      id: 'name',
      label: 'Name',
      render: row => (
        <span className="font-semibold text-[#1C1E1A]">{row.name}</span>
      ),
    },
    {
      id: 'phone',
      label: 'Phone',
      render: row => (
        <div className="flex items-center gap-2">
          <span className="text-sm">{row.phone}</span>
          <button
            onClick={e => {
              e.stopPropagation()
              onCopy(row.phone, 'Phone')
            }}
            className="text-[#6B7280] hover:text-[#2F6F4E]"
          >
            <ContentCopy className="h-4 w-4" />
          </button>
        </div>
      ),
    },
    {
      id: 'email',
      label: 'Email',
      render: row =>
        row.email ? (
          <div className="flex items-center gap-2">
            <span className="text-sm">{row.email}</span>
            <button
              onClick={e => {
                e.stopPropagation()
                onCopy(row.email!, 'Email')
              }}
              className="text-[#6B7280] hover:text-[#2F6F4E]"
            >
              <ContentCopy className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <span className="text-[#9CA3AF]">-</span>
        ),
    },
    {
      id: 'trek',
      label: 'Trek',
      render: row => (
        <span className="text-sm">
          {row.trek?.title || <span className="text-[#9CA3AF]">-</span>}
        </span>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: row => <LeadStatusBadge status={row.status} />,
    },
    {
      id: 'followUpDate',
      label: 'Follow-up',
      render: row => {
        if (!row.followUpDate) {
          return <span className="text-[#9CA3AF]">-</span>
        }
        const date = new Date(row.followUpDate)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const followUp = new Date(row.followUpDate)
        followUp.setHours(0, 0, 0, 0)
        const isToday = followUp.getTime() === today.getTime()

        return (
          <span
            className={`text-sm ${isToday ? 'font-bold text-[#DC2626]' : ''}`}
          >
            {date.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        )
      },
    },
    {
      id: 'actions',
      label: 'Actions',
      render: row => (
        <Button
          variant="outline"
          onClick={e => {
            e.stopPropagation()
            onViewLead(row.id)
          }}
          className="gap-1"
        >
          <Visibility className="h-4 w-4" />
          View
        </Button>
      ),
    },
  ]
}
