'use client'

import React, { useState } from 'react'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { StatusBadge } from '@/app/components/admin/StatusBadge'
import { useAdminOfferings, useUpdateOfferingStatus } from '@/app/lib/hooks'
import type { OfferingItem } from '@/app/lib/api/types'
import { Visibility } from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'

export default function AdminOfferingsPage() {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<string>('')

  const {
    data: offeringsData,
    isLoading,
    error,
  } = useAdminOfferings({
    page,
    limit,
    search: search || undefined,
    status: (status as any) || undefined,
  })

  const columns: DataTableColumn<OfferingItem>[] = [
    {
      id: 'trekTitle',
      label: 'Trek',
      render: offering => (
        <div>
          <p className="font-medium text-[#1C1E1A]">{offering.trekTitle}</p>
          <p className="text-sm text-[#6B7280]">{offering.operatorName}</p>
        </div>
      ),
    },
    {
      id: 'price',
      label: 'Price',
      render: offering => (
        <span className="font-medium text-[#1C1E1A]">
          ₹{offering.price.toLocaleString()}
        </span>
      ),
    },
    {
      id: 'groupSize',
      label: 'Group Size',
      render: offering => (
        <span className="text-sm text-[#6B7280]">
          {offering.groupSizeMin}-{offering.groupSizeMax}
        </span>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: offering => <StatusBadge status={offering.status as any} />,
    },
    {
      id: 'bookings',
      label: 'Bookings',
      render: offering => (
        <span className="text-sm text-[#6B7280]">{offering.bookingCount}</span>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: offering => (
        <Button variant="secondary" className="gap-2 text-xs">
          <Visibility className="h-4 w-4" />
          View
        </Button>
      ),
    },
  ]

  if (error) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Offerings" subtitle="Manage all trek offerings" />
        <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
          Failed to load offerings. Please try again.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Offerings"
        subtitle="Manage trek offerings and availability"
      />

      {/* Filters */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Input
            label="Search"
            placeholder="Trek title"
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
              { value: 'active', label: 'Active' },
              { value: 'draft', label: 'Draft' },
              { value: 'paused', label: 'Paused' },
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

      {/* Offerings Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
        <DataTable
          columns={columns}
          rows={offeringsData?.data || []}
          paginated={true}
          initialRowsPerPage={limit}
        />
      </div>
    </div>
  )
}
