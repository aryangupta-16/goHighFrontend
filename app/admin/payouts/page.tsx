'use client'

import React, { useState } from 'react'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { StatusBadge } from '@/app/components/admin/StatusBadge'
import {
  useAdminPayouts,
  useUpdatePayoutStatus,
  useProcessPayout,
} from '@/app/lib/hooks'
import type { PayoutItem } from '@/app/lib/api/types'
import { Visibility, Send } from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'

export default function AdminPayoutsPage() {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<string>('')

  const {
    data: payoutsData,
    isLoading,
    error,
  } = useAdminPayouts({
    page,
    limit,
    status: (status as any) || undefined,
  })

  const { mutate: updateStatus } = useUpdatePayoutStatus()
  const { mutate: processPayout } = useProcessPayout()

  const columns: DataTableColumn<PayoutItem>[] = [
    {
      id: 'operatorName',
      label: 'Operator',
      render: payout => (
        <div>
          <p className="font-medium text-[#1C1E1A]">{payout.operatorName}</p>
          <p className="text-sm text-[#6B7280]">{payout.period}</p>
        </div>
      ),
    },
    {
      id: 'amount',
      label: 'Amount',
      render: payout => (
        <span className="font-medium text-[#1C1E1A]">
          ₹{payout.amount.toLocaleString()}
        </span>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: payout => <StatusBadge status={payout.status as any} />,
    },
    {
      id: 'createdAt',
      label: 'Created',
      render: payout => (
        <span className="text-sm text-[#6B7280]">
          {new Date(payout.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: payout => (
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="gap-2 text-xs">
            <Visibility className="h-4 w-4" />
            View
          </Button>
          {payout.status === 'pending' && (
            <Button
              variant="primary"
              onClick={() =>
                processPayout({
                  id: payout.id,
                  data: {
                    transactionId: `TXN_${Date.now()}`,
                  },
                })
              }
              className="gap-2 text-xs"
            >
              <Send className="h-4 w-4" />
              Process
            </Button>
          )}
        </div>
      ),
    },
  ]

  if (error) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Payouts" subtitle="Manage operator payouts" />
        <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
          Failed to load payouts. Please try again.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Payouts"
        subtitle="Process and track operator payments"
      />

      {/* Filters */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Input
            label="Search"
            placeholder="Operator name"
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
          <Select
            label="Status"
            value={status}
            onChange={value => {
              setStatus(value)
              setPage(1)
            }}
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'pending', label: 'Pending' },
              { value: 'processing', label: 'Processing' },
              { value: 'completed', label: 'Completed' },
              { value: 'failed', label: 'Failed' },
            ]}
          />
          <Select
            label="Per Page"
            value={limit.toString()}
            onChange={value => {
              setLimit(parseInt(value))
              setPage(1)
            }}
            options={[
              { value: '10', label: '10' },
              { value: '25', label: '25' },
              { value: '50', label: '50' },
            ]}
          />
        </div>
      </div>

      {/* Payouts Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
        <DataTable
          columns={columns}
          rows={payoutsData?.data || []}
          paginated={true}
          initialRowsPerPage={limit}
        />
      </div>
    </div>
  )
}
