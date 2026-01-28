'use client'

import React, { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { StatusBadge } from '@/app/components/admin/StatusBadge'
import { ApprovalModal } from '@/app/components/admin/ApprovalModal'
import { CreateTrekModal } from '@/app/components/admin/CreateTrekModal'
import { useAdminTreks, useUpdateTrekStatus, useCreateTrek } from '@/app/lib/hooks'
import type { TrekItem, AdminCreateTrekDto } from '@/app/lib/api/types'
import { Visibility, TrendingUp, Check, Close, Add } from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'
import { Toast } from '@/app/components/ui/Toast'

export default function AdminTreksPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [status, setStatus] = useState<string>(searchParams.get('status') || '')
  const [difficulty, setDifficulty] = useState<string>(
    searchParams.get('difficulty') || '',
  )
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [approvalModal, setApprovalModal] = useState<{
    isOpen: boolean
    trekId: string | null
    trekName: string | null
    type: 'approve' | 'reject'
  }>({
    isOpen: false,
    trekId: null,
    trekName: null,
    type: 'reject',
  })
  const [toast, setToast] = useState<{
    message: string
    type: 'success' | 'error'
  } | null>(null)

  const {
    data: treksData,
    isLoading,
    error,
    refetch,
  } = useAdminTreks({
    page,
    limit,
    search: search || undefined,
    status: (status as any) || undefined,
    difficulty: (difficulty as any) || undefined,
  })

  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useUpdateTrekStatus()

  const { mutate: createTrek, isPending: isCreating } = useCreateTrek()

  const columns: DataTableColumn<TrekItem>[] = [
    {
      id: 'title',
      label: 'Trek',
      render: trek => (
        <div>
          <p className="font-medium text-[#1C1E1A]">{trek.title}</p>
          <p className="text-sm text-[#6B7280]">{trek.location}</p>
        </div>
      ),
    },
    {
      id: 'difficulty',
      label: 'Difficulty',
      render: trek => (
        <span className="capitalize text-[#4B5563]">{trek.difficulty}</span>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: trek => <StatusBadge status={trek.status as any} />,
    },
    {
      id: 'stats',
      label: 'Stats',
      render: trek => (
        <div className="text-sm text-[#6B7280]">
          <p>{trek.bookingCount} bookings</p>
        </div>
      ),
    },
    {
      id: 'rating',
      label: 'Rating',
      render: trek => (
        <div className="flex items-center gap-1">
          <TrendingUp className="h-4 w-4 text-[#F59E0B]" />
          <span className="font-medium text-[#1C1E1A]">
            {trek.rating ? trek.rating.toFixed(1) : 'N/A'}
          </span>
        </div>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      render: trek => (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => router.push(`/admin/treks/${trek.id}`)}
            className="gap-2 text-xs"
          >
            <Visibility className="h-4 w-4" />
            View
          </Button>
          {trek.status === 'pending' && (
            <>
              <Button
                variant="primary"
                onClick={() =>
                  setApprovalModal({
                    isOpen: true,
                    trekId: trek.id,
                    trekName: trek.title,
                    type: 'approve',
                  })
                }
                disabled={isUpdatingStatus}
                className="gap-2 text-xs bg-[#2F6F4E] hover:bg-[#1F5139]"
              >
                <Check className="h-4 w-4" />
                Approve
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  setApprovalModal({
                    isOpen: true,
                    trekId: trek.id,
                    trekName: trek.title,
                    type: 'reject',
                  })
                }
                disabled={isUpdatingStatus}
                className="gap-2 text-xs text-[#DC2626]"
              >
                <Close className="h-4 w-4" />
                Reject
              </Button>
            </>
          )}
        </div>
      ),
    },
  ]

  const handleCreateTrek = (data: AdminCreateTrekDto) => {
    createTrek(data, {
      onSuccess: result => {
        setToast({
          message: `Trek created successfully! ID: ${result.trekId}`,
          type: 'success',
        })
        setCreateModalOpen(false)
        refetch()
      },
      onError: (error: any) => {
        setToast({
          message: error.response?.data?.message || 'Failed to create trek',
          type: 'error',
        })
      },
    })
  }

  if (error) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Treks" subtitle="Manage all treks" />
        <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
          Failed to load treks. Please try again.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <AdminHeader
        title="Treks"
        subtitle="Manage and approve all trek listings"
      >
        <Button
          variant="primary"
          onClick={() => setCreateModalOpen(true)}
          className="gap-2"
        >
          <Add />
          Create Trek
        </Button>
      </AdminHeader>

      {toast && (
        <Toast
          message={toast.message}
          variant={toast.type as any}
          onClose={() => setToast(null)}
        />
      )}

      {/* Filters */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          <Input
            label="Search"
            placeholder="Trek title or location"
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
              { value: 'approved', label: 'Approved' },
              { value: 'rejected', label: 'Rejected' },
              { value: 'suspended', label: 'Suspended' },
            ]}
          />
          <Select
            label="Difficulty"
            value={difficulty}
            onChange={value => {
              setDifficulty(value)
              setPage(1)
            }}
            options={[
              { value: '', label: 'All Levels' },
              { value: 'easy', label: 'Easy' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'hard', label: 'Hard' },
              { value: 'expert', label: 'Expert' },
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

      {/* Treks Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
        <DataTable
          columns={columns}
          rows={treksData?.data || []}
          paginated={true}
          initialRowsPerPage={limit}
        />
      </div>

      {/* Approval/Rejection Modal */}
      <ApprovalModal
        isOpen={approvalModal.isOpen}
        title={
          approvalModal.type === 'approve' ? 'Approve Trek' : 'Reject Trek'
        }
        itemName={approvalModal.trekName || ''}
        itemType="trek"
        type={approvalModal.type}
        onApprove={() => {
          if (approvalModal.trekId) {
            updateStatus(
              {
                id: approvalModal.trekId,
                data: { status: 'approved' },
              },
              {
                onSuccess: () => {
                  setToast({
                    message: 'Trek approved successfully',
                    type: 'success',
                  })
                  setApprovalModal({
                    isOpen: false,
                    trekId: null,
                    trekName: null,
                    type: 'reject',
                  })
                  refetch()
                },
                onError: () => {
                  setToast({
                    message: 'Failed to approve trek',
                    type: 'error',
                  })
                },
              },
            )
          }
        }}
        onReject={reason => {
          if (approvalModal.trekId) {
            updateStatus(
              {
                id: approvalModal.trekId,
                data: { status: 'rejected', rejectionReason: reason },
              },
              {
                onSuccess: () => {
                  setToast({ message: 'Trek rejected', type: 'success' })
                  setApprovalModal({
                    isOpen: false,
                    trekId: null,
                    trekName: null,
                    type: 'reject',
                  })
                  refetch()
                },
                onError: () => {
                  setToast({ message: 'Failed to reject trek', type: 'error' })
                },
              },
            )
          }
        }}
        isLoading={isUpdatingStatus}
        onClose={() =>
          setApprovalModal({
            isOpen: false,
            trekId: null,
            trekName: null,
            type: 'reject',
          })
        }
      />

      {/* Create Trek Modal */}
      <CreateTrekModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateTrek}
        isSubmitting={isCreating}
      />
    </div>
  )
}
