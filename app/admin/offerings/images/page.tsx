'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  DeleteOutline,
  FilterListRounded,
  SearchRounded,
  ImageRounded,
} from '@mui/icons-material'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { Input } from '@/app/components/ui/Input'
import { MonthSelector } from '@/app/components/ui/MonthSelector'
import { ConfirmModal } from '@/app/components/common/ConfirmModal'
import {
  useAdminAllOfferingImages,
  useAdminDeleteOfferingImage,
} from '@/app/lib/hooks/offering-images'
import type { OfferingImageResponseDto } from '@/app/lib/api/types'
import Image from 'next/image'

export default function AdminOfferingImagesPage() {
  const router = useRouter()
  const [page, setPage] = useState(1)
  const [limit] = useState(12)
  const [selectedMonth, setSelectedMonth] = useState<number | undefined>()
  const [search, setSearch] = useState('')
  const [imageToDelete, setImageToDelete] =
    useState<OfferingImageResponseDto | null>(null)

  const {
    data: imagesData,
    isLoading,
    error,
  } = useAdminAllOfferingImages({
    page,
    limit,
    month: selectedMonth,
    sortBy: 'createdAt',
    order: 'desc',
  })

  const deleteImage = useAdminDeleteOfferingImage()

  const handleDelete = async () => {
    if (!imageToDelete) return

    try {
      await deleteImage.mutateAsync(imageToDelete.id)
      setImageToDelete(null)
    } catch (error) {
      console.error('Failed to delete image:', error)
    }
  }

  // Filter images by search
  const filteredImages = useMemo(() => {
    if (!imagesData?.images) return []
    if (!search) return imagesData.images

    const searchLower = search.toLowerCase()
    return imagesData.images.filter(
      image =>
        image.trek?.title.toLowerCase().includes(searchLower) ||
        image.uploadedBy?.name.toLowerCase().includes(searchLower) ||
        image.caption?.toLowerCase().includes(searchLower),
    )
  }, [imagesData?.images, search])

  const columns: DataTableColumn<OfferingImageResponseDto>[] = useMemo(
    () => [
      {
        id: 'image',
        label: 'Image',
        render: row => (
          <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-gray-200">
            <Image
              src={row.imageUrl}
              alt={row.caption || 'Trek image'}
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
        ),
      },
      {
        id: 'trek',
        label: 'Trek',
        render: row => (
          <div>
            <p className="font-semibold text-[#1C1E1A]">
              {row.trek?.title || 'N/A'}
            </p>
            <p className="text-sm text-gray-600">{row.trek?.location}</p>
          </div>
        ),
      },
      {
        id: 'operator',
        label: 'Operator',
        render: row => (
          <span className="text-sm text-gray-700">
            {row.uploadedBy?.name || 'N/A'}
          </span>
        ),
      },
      {
        id: 'month',
        label: 'Month',
        render: row => {
          if (!row.month) return <span className="text-gray-400">—</span>
          const monthNames = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
          ]
          return (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-[#E6F2EC] text-[#2F6F4E]">
              {monthNames[row.month - 1]}
            </span>
          )
        },
      },
      {
        id: 'caption',
        label: 'Caption',
        render: row => (
          <p className="text-sm text-gray-700 max-w-xs truncate">
            {row.caption || (
              <span className="text-gray-400 italic">No caption</span>
            )}
          </p>
        ),
      },
      {
        id: 'uploadedAt',
        label: 'Uploaded',
        render: row => (
          <span className="text-sm text-gray-600">
            {new Date(row.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        ),
      },
      {
        id: 'actions',
        label: 'Actions',
        render: row => (
          <button
            onClick={() => setImageToDelete(row)}
            disabled={deleteImage.isPending}
            className="px-3 py-1 text-sm text-[#DC2626] border-2 border-[#DC2626] rounded-lg hover:bg-[#FEE2E2] transition-colors disabled:opacity-50"
          >
            <DeleteOutline fontSize="small" className="mr-1" />
            Delete
          </button>
        ),
      },
    ],
    [deleteImage.isPending],
  )

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ImageRounded className="text-[#2F6F4E]" />
            <p className="text-sm font-semibold text-[#2F6F4E]">
              Image Management
            </p>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A]">
            Offering Images
          </h1>
          <p className="text-[#6B7280] mt-1">
            Manage and moderate all trek images uploaded by operators
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <FilterListRounded className="text-[#2F6F4E]" />
            <h2 className="text-lg font-semibold text-[#1C1E1A]">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <SearchRounded className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by trek, operator, or caption..."
                className="pl-10"
              />
            </div>
          </div>

          <MonthSelector
            value={selectedMonth}
            onChange={setSelectedMonth}
            label="Filter by Month"
            allowClear
          />
        </div>

        {/* Stats */}
        {imagesData && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="text-sm text-gray-600 mb-1">Total Images</p>
              <p className="text-3xl font-bold text-[#2F6F4E]">
                {imagesData.total}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="text-sm text-gray-600 mb-1">Current Page</p>
              <p className="text-3xl font-bold text-[#1C1E1A]">
                {page} / {imagesData.totalPages}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="text-sm text-gray-600 mb-1">Showing</p>
              <p className="text-3xl font-bold text-[#1C1E1A]">
                {filteredImages.length}
              </p>
            </div>
          </div>
        )}

        {/* Images Table */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto mb-4"></div>
                <p className="text-gray-600">Loading images...</p>
              </div>
            </div>
          ) : error ? (
            <div className="text-center py-24">
              <p className="text-lg text-[#DC2626] mb-4">
                Failed to load images
              </p>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-24">
              <ImageRounded className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg text-gray-700 mb-2">No images found</p>
              <p className="text-gray-600">
                {search || selectedMonth
                  ? 'Try adjusting your filters'
                  : 'Images will appear here once operators upload them'}
              </p>
            </div>
          ) : (
            <>
              <DataTable columns={columns as any} rows={filteredImages} />

              {/* Pagination */}
              {imagesData && imagesData.totalPages > 1 && (
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-gray-700">
                    Page {page} of {imagesData.totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setPage(p => Math.min(imagesData.totalPages, p + 1))
                    }
                    disabled={page === imagesData.totalPages}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={!!imageToDelete}
        onClose={() => setImageToDelete(null)}
        onConfirm={handleDelete}
        title="Delete Image"
        description={`Are you sure you want to delete this image${imageToDelete?.trek ? ` from ${imageToDelete.trek.title}` : ''}? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </div>
  )
}
