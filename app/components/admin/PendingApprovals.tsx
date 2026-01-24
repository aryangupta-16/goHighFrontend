'use client'

import React from 'react'
import { Info as InfoIcon, TrendingUp } from '@mui/icons-material'
import { useAdminDashboard } from '@/app/lib/hooks'
import { Button } from '@/app/components/ui/Button'
import Link from 'next/link'

export function PendingApprovals() {
  const { data: dashboard, isLoading } = useAdminDashboard()

  if (isLoading) {
    return (
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="h-40 animate-pulse bg-[#E5E7EB] rounded-lg" />
      </div>
    )
  }

  const pendingItems = [
    {
      label: 'Pending Operators',
      count: dashboard?.pendingOperators || 0,
      href: '/admin/operators?status=pending',
      color: 'text-[#F59E0B]',
      bgColor: 'bg-[#FEF3C7]',
    },
    {
      label: 'Pending Treks',
      count: dashboard?.pendingTreks || 0,
      href: '/admin/treks?status=pending',
      color: 'text-[#F59E0B]',
      bgColor: 'bg-[#FEF3C7]',
    },
  ]

  const totalPending = pendingItems.reduce((sum, item) => sum + item.count, 0)

  if (totalPending === 0) {
    return (
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7]">
            <TrendingUp className="h-6 w-6 text-[#10B981]" />
          </div>
          <p className="mt-4 text-sm font-medium text-[#1C1E1A]">
            All Caught Up!
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            No pending approvals at the moment
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-[#FEF3C7] bg-[#FFFAED] p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF3C7]">
          <InfoIcon className="h-6 w-6 text-[#F59E0B]" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-[#1C1E1A]">Pending Approvals</h3>
          <p className="mt-1 text-sm text-[#6B7280]">
            You have {totalPending} item{totalPending !== 1 ? 's' : ''} waiting
            for approval
          </p>

          <div className="mt-4 space-y-2">
            {pendingItems.map(item => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg bg-white p-3"
              >
                <span className="text-sm text-[#4B5563]">
                  {item.label}:{' '}
                  <span className={`font-bold ${item.color}`}>
                    {item.count}
                  </span>
                </span>
                {item.count > 0 && (
                  <Link href={item.href}>
                    <Button variant="secondary">Review</Button>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PendingApprovals
