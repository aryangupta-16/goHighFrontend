'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { DeleteOutline, EditRounded } from '@mui/icons-material'
import { getMonthName, getMonthBadgeColor } from './MonthSelector'
import type { OfferingImageResponseDto } from '@/app/lib/api/types'

interface ImageCardProps {
  image: OfferingImageResponseDto
  onDelete?: (imageId: string) => void
  onEditCaption?: (imageId: string, caption: string) => void
  showOperator?: boolean
  isDeleting?: boolean
  className?: string
}

export function ImageCard({
  image,
  onDelete,
  onEditCaption,
  showOperator = false,
  isDeleting = false,
  className = '',
}: ImageCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isEditingCaption, setIsEditingCaption] = useState(false)
  const [captionText, setCaptionText] = useState(image.caption || '')

  const handleSaveCaption = () => {
    if (onEditCaption) {
      onEditCaption(image.id, captionText)
      setIsEditingCaption(false)
    }
  }

  return (
    <div
      className={`relative group rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-video w-full bg-gray-200">
        <Image
          src={image.imageUrl}
          alt={image.caption || 'Trek image'}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Month Badge */}
        {image.month && (
          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border-2 ${getMonthBadgeColor(image.month)}`}
            >
              {getMonthName(image.month, 'short')}
            </span>
          </div>
        )}

        {/* Hover Overlay with Actions */}
        {(onDelete || onEditCaption) && isHovered && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-3 transition-opacity">
            {onEditCaption && !isEditingCaption && (
              <button
                onClick={() => setIsEditingCaption(true)}
                className="bg-white text-[#2F6F4E] p-3 rounded-full hover:bg-[#F7F8F5] transition-colors shadow-lg"
                title="Edit caption"
              >
                <EditRounded />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(image.id)}
                disabled={isDeleting}
                className="bg-white text-[#DC2626] p-3 rounded-full hover:bg-[#FEE2E2] transition-colors shadow-lg disabled:opacity-50"
                title="Delete image"
              >
                <DeleteOutline />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Image Info */}
      <div className="p-4">
        {/* Caption */}
        {isEditingCaption ? (
          <div className="space-y-2">
            <textarea
              value={captionText}
              onChange={e => setCaptionText(e.target.value)}
              maxLength={200}
              rows={2}
              className="w-full px-3 py-2 border-2 border-[#E5E7EB] rounded-lg text-sm focus:border-[#2F6F4E] focus:outline-none resize-none"
              placeholder="Add a caption..."
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">
                {captionText.length}/200
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setCaptionText(image.caption || '')
                    setIsEditingCaption(false)
                  }}
                  className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveCaption}
                  className="px-3 py-1 text-sm bg-[#2F6F4E] text-white rounded-lg hover:bg-[#25573D]"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {image.caption && (
              <p
                className="text-sm text-gray-700 mb-2 line-clamp-2"
                title={image.caption}
              >
                {image.caption}
              </p>
            )}
            {showOperator && image.uploadedBy && (
              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-200">
                {image.uploadedBy.profileImage && (
                  <div className="relative w-6 h-6 rounded-full overflow-hidden">
                    <Image
                      src={image.uploadedBy.profileImage}
                      alt={image.uploadedBy.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <span className="text-xs text-gray-600">
                  by {image.uploadedBy.name}
                </span>
              </div>
            )}
            {!image.caption && !showOperator && (
              <p className="text-xs text-gray-400 italic">No caption</p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
