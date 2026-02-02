'use client'

import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { useMemo, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  AddRounded,
  CalendarMonthRounded,
  DeleteOutline,
  VisibilityOutlined,
  SearchRounded,
} from '@mui/icons-material'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { ConfirmModal } from '@/app/components/common/ConfirmModal'
import {
  useMyOfferings,
  useDeleteOffering,
} from '@/app/lib/hooks/offerings/useOfferings'
import type { OfferingResponseDto } from '@/app/lib/api/types'
import { trackTrekManagementViewed } from '@/app/lib/utils/analytics'

export default function TreksInventoryPage() {
  return (
    <OperatorOnboardingGuard>
      <TreksInventoryContent />
    </OperatorOnboardingGuard>
  )
}

function TreksInventoryContent() {
  const router = useRouter()
  const [offeringToDelete, setOfferingToDelete] =
    useState<OfferingResponseDto | null>(null)

  // Track trek management viewed
  useEffect(() => {
    trackTrekManagementViewed()
  }, [])

  // Filter and pagination state
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [status, setStatus] = useState<'active' | 'draft' | 'paused' | ''>(
    'active',
  )
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1) // Reset to first page on search
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  const {
    data: offerings = [],
    isLoading,
    error,
  } = useMyOfferings({
    page,
    limit,
    status: status || undefined,
    search: debouncedSearch || undefined,
  })

  const deleteOffering = useDeleteOffering()

  const handleDelete = async () => {
    if (!offeringToDelete) return

    try {
      await deleteOffering.mutateAsync(offeringToDelete.id)
      setOfferingToDelete(null)
    } catch (error) {
      console.error('Failed to delete offering:', error)
    }
  }

  const offeringColumns: DataTableColumn<OfferingResponseDto>[] = useMemo(
    () => [
      {
        id: 'trekTitle',
        label: 'Trek Name',
        render: row => (
          <div>
            <p className="font-semibold text-[#1C1E1A]">{row.trekTitle}</p>
            <p className="text-sm text-[#6B7280]">{row.trekLocation}</p>
          </div>
        ),
      },
      {
        id: 'price',
        label: 'Price',
        render: row => (
          <span className="font-semibold text-[#2F6F4E]">
            ₹{row.price.toLocaleString()}
          </span>
        ),
      },
      {
        id: 'groupSizeMax',
        label: 'Group Size',
        render: row => <span>Max {row.groupSizeMax}</span>,
      },
      {
        id: 'status',
        label: 'Status',
        render: row => {
          const statusConfig = {
            active: {
              bg: 'bg-[#E6F2EC]',
              text: 'text-[#2F6F4E]',
              label: 'Active',
            },
            draft: {
              bg: 'bg-[#F3F4F6]',
              text: 'text-[#6B7280]',
              label: 'Draft',
            },
            paused: {
              bg: 'bg-[#FEF3C7]',
              text: 'text-[#92400E]',
              label: 'Paused',
            },
          }
          const config =
            statusConfig[row.status as keyof typeof statusConfig] ||
            statusConfig.draft

          return (
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${config.bg} ${config.text}`}
            >
              {config.label}
            </span>
          )
        },
      },
      {
        id: 'actions',
        label: 'Actions',
        render: row => (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="px-3 py-1 text-sm"
              onClick={() => router.push(`/operator/offerings/${row.id}`)}
            >
              <VisibilityOutlined fontSize="small" className="mr-1" />
              View Trek
            </Button>
            <Button
              variant="outline"
              className="px-3 py-1 text-sm text-[#2F6F4E] border-[#2F6F4E] hover:bg-[#E6F2EC]"
              onClick={() =>
                router.push(`/operator/offerings/${row.id}/manage-dates`)
              }
            >
              <CalendarMonthRounded fontSize="small" className="mr-1" />
              Manage Dates
            </Button>
            <Button
              variant="outline"
              className="px-3 py-1 text-sm text-[#DC2626] border-[#DC2626] hover:bg-[#FEE2E2]"
              onClick={() => setOfferingToDelete(row)}
              disabled={deleteOffering.isPending}
            >
              <DeleteOutline fontSize="small" className="mr-1" />
              Delete
            </Button>
          </div>
        ),
      },
    ],
    [router, deleteOffering.isPending],
  )

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              Trek Offerings
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              Manage Your Offerings
            </h1>
            <p className="text-[#6B7280] mt-1">
              View and manage all your trek offerings.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              className="px-6 py-3 flex items-center gap-2"
              onClick={() => router.push('/operator/treks/request')}
            >
              <AddRounded className="w-5 h-5" />
              Request a Trek
            </Button>
            <Button
              variant="outline"
              className="px-6 py-3 flex items-center gap-2"
              onClick={() => router.push('/operator/treks/add')}
            >
              <AddRounded className="w-5 h-5" />
              Add New Offering
            </Button>
          </div>
        </div>

        {/* Offerings Table */}
        <div className="rounded-2xl bg-white p-5 shadow-sm space-y-4">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
              <p className="text-[#6B7280] mt-4">Loading offerings...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-lg text-[#DC2626]">Failed to load offerings</p>
              <p className="text-sm text-[#6B7280] mt-2">
                {error instanceof Error
                  ? error.message
                  : 'Please try again later'}
              </p>
              <Button className="mt-4" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#1C1E1A]">
                  All Offerings
                </h3>
                {/* Filters and search */}
                <div className="rounded-2xl bg-white ">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                      <div className="relative">
                        <SearchRounded className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                        <Input
                          type="text"
                          placeholder="Search by trek name..."
                          value={search}
                          onChange={e => setSearch(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    {/* Status Filter */}
                    <Select
                      options={[
                        { value: '', label: 'All Statuses' },
                        { value: 'active', label: 'Active' },
                        { value: 'draft', label: 'Draft' },
                        { value: 'paused', label: 'Paused' },
                      ]}
                      value={status}
                      onChange={value => {
                        setStatus(value as 'active' | 'draft' | 'paused' | '')
                        setPage(1) // Reset to first page on filter change
                      }}
                    />
                  </div>
                </div>
              </div>
              <DataTable
                columns={offeringColumns}
                rows={offerings}
                paginated={false}
                emptyMessage="No offerings found. Try adjusting your filters or create your first offering!"
              />

              {/* Server-side Pagination Controls */}
              {offerings.length > 0 && (
                <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#6B7280]">
                      Rows per page:
                    </span>
                    <Select
                      options={[
                        { value: '5', label: '5' },
                        { value: '10', label: '10' },
                        { value: '25', label: '25' },
                        { value: '50', label: '50' },
                      ]}
                      value={limit.toString()}
                      onChange={value => {
                        setLimit(Number(value))
                        setPage(1)
                      }}
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm text-[#6B7280]">Page {page}</span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="px-3 py-1.5"
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        className="px-3 py-1.5"
                        onClick={() => setPage(p => p + 1)}
                        disabled={offerings.length < limit}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(offeringToDelete)}
        title="Delete Offering?"
        description={
          offeringToDelete
            ? `Are you sure you want to delete the offering for ${offeringToDelete.trekTitle}? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={handleDelete}
        onClose={() => setOfferingToDelete(null)}
      />
    </div>
  )
}
