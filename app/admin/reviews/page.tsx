'use client'

import React, { useState } from 'react'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { StatusBadge } from '@/app/components/admin/StatusBadge'
import {
  useAdminReviews,
  useVerifyReview,
  useUpdateReviewVisibility,
} from '@/app/lib/hooks'
import type { ReviewItem } from '@/app/lib/api/types'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'

export default function AdminReviewsPage() {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState('')
  const [isVerified, setIsVerified] = useState<string>('')
  const [isVisible, setIsVisible] = useState<string>('')

  const {
    data: reviewsData,
    isLoading,
    error,
  } = useAdminReviews({
    page,
    limit,
    search: search || undefined,
    isVerified: isVerified ? isVerified === 'true' : undefined,
    isVisible: isVisible ? isVisible === 'true' : undefined,
  })

  const { mutate: verifyReview } = useVerifyReview()
  const { mutate: updateVisibility } = useUpdateReviewVisibility()

  const columns: DataTableColumn<ReviewItem>[] = [
    {
      id: 'trek',
      label: 'Trek & Traveler',
      render: review => (
        <div>
          <p className="font-medium text-[#1C1E1A]">{review.trekTitle}</p>
          <p className="text-sm text-[#6B7280]">by {review.travelerName}</p>
        </div>
      ),
    },
    {
      id: 'rating',
      label: 'Rating',
      render: review => (
        <span className="font-medium text-[#1C1E1A]">
          {'⭐'.repeat(Math.round(review.rating))}
        </span>
      ),
    },
    {
      id: 'verified',
      label: 'Verified',
      render: review => (
        <StatusBadge status={review.isVerified ? 'approved' : 'pending'} />
      ),
    },
    {
      id: 'visibility',
      label: 'Visibility',
      render: review => (
        <StatusBadge status={review.isVisible ? 'active' : 'inactive'} />
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: review => (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() =>
              verifyReview({
                id: review.id,
                data: { isVerified: !review.isVerified },
              })
            }
            className="gap-1 text-xs"
          >
            {review.isVerified ? 'Unverify' : 'Verify'}
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              updateVisibility({
                id: review.id,
                data: { isVisible: !review.isVisible },
              })
            }
            className="gap-1 text-xs"
          >
            {review.isVisible ? (
              <VisibilityOff className="h-4 w-4" />
            ) : (
              <Visibility className="h-4 w-4" />
            )}
          </Button>
        </div>
      ),
    },
  ]

  if (error) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Reviews" subtitle="Manage trek reviews" />
        <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
          Failed to load reviews. Please try again.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Reviews"
        subtitle="Moderate and verify trek reviews"
      />

      {/* Filters */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          <Input
            label="Search"
            placeholder="Trek or traveler name"
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
          <Select
            label="Verification"
            value={isVerified}
            onChange={value => {
              setIsVerified(value)
              setPage(1)
            }}
            options={[
              { value: '', label: 'All' },
              { value: 'true', label: 'Verified' },
              { value: 'false', label: 'Not Verified' },
            ]}
          />
          <Select
            label="Visibility"
            value={isVisible}
            onChange={value => {
              setIsVisible(value)
              setPage(1)
            }}
            options={[
              { value: '', label: 'All' },
              { value: 'true', label: 'Visible' },
              { value: 'false', label: 'Hidden' },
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

      {/* Reviews Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
        <DataTable
          columns={columns}
          rows={reviewsData?.data || []}
          paginated={true}
          initialRowsPerPage={limit}
        />
      </div>
    </div>
  )
}
