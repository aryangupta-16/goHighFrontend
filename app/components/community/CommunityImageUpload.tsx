'use client'

import type { CreatePostImageDto } from '@/app/lib/api/types'
import {
  CloseRounded,
  CloudUploadRounded,
  DragIndicatorRounded,
} from '@mui/icons-material'
import React, { useCallback, useState } from 'react'
import { Input } from '../ui/Input'

interface CommunityImageUploadProps {
  images: CreatePostImageDto[]
  onImagesChange: (images: CreatePostImageDto[]) => void
  maxImages?: number
  className?: string
}

interface ImagePreview extends CreatePostImageDto {
  id: string
  previewUrl: string
  file?: File
}

export function CommunityImageUpload({
  onImagesChange,
  maxImages = 10,
  className = '',
}: CommunityImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [previews, setPreviews] = useState<ImagePreview[]>([])

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(false)

      const files = Array.from(e.dataTransfer.files).filter(file =>
        file.type.startsWith('image/'),
      )
      handleFiles(files)
    },
    [previews, maxImages],
  )

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || [])
      handleFiles(files)
    },
    [previews, maxImages],
  )

  const handleFiles = (files: File[]) => {
    const remainingSlots = maxImages - previews.length
    const filesToAdd = files.slice(0, remainingSlots)

    const newPreviews: ImagePreview[] = filesToAdd.map((file, index) => ({
      id: `preview-${Date.now()}-${index}`,
      imageUrl: URL.createObjectURL(file),
      previewUrl: URL.createObjectURL(file),
      caption: '',
      file,
    }))

    const updatedPreviews = [...previews, ...newPreviews]
    setPreviews(updatedPreviews)
    onImagesChange(updatedPreviews)
  }

  const removePreview = (id: string) => {
    const preview = previews.find(p => p.id === id)
    if (preview) {
      URL.revokeObjectURL(preview.previewUrl)
    }
    const updatedPreviews = previews.filter(p => p.id !== id)
    setPreviews(updatedPreviews)
    onImagesChange(updatedPreviews)
  }

  const updateCaption = (id: string, caption: string) => {
    const updatedPreviews = previews.map(p =>
      p.id === id ? { ...p, caption } : p,
    )
    setPreviews(updatedPreviews)
    onImagesChange(updatedPreviews)
  }

  const canAddMore = previews.length < maxImages

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload Zone */}
      {canAddMore && (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-xl p-8 transition-all ${
            isDragging
              ? 'border-[#2F6F4E] bg-[#E6F2EC]'
              : 'border-gray-300 bg-[#F7F8F5]'
          }`}
        >
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            id="community-image-upload"
          />
          <div className="flex flex-col items-center justify-center text-center">
            <CloudUploadRounded className="w-12 h-12 text-[#2F6F4E] mb-3" />
            <p className="text-base font-semibold text-[#1C1E1A] mb-2">
              Add images to your post
            </p>
            <p className="text-sm text-gray-600 mb-3">
              Drag & drop or click to browse (Max {maxImages} images)
            </p>
            <label
              htmlFor="community-image-upload"
              className="px-6 py-2 bg-[#2F6F4E] text-white rounded-lg cursor-pointer hover:bg-[#25573D] transition-colors text-sm"
            >
              Choose Files
            </label>
            <p className="text-xs text-gray-500 mt-2">
              {previews.length} / {maxImages} images added
            </p>
          </div>
        </div>
      )}

      {/* Image Previews */}
      {previews.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[#1C1E1A]">
              Images ({previews.length})
            </h3>
            <p className="text-sm text-gray-600">Drag to reorder</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {previews.map((preview, index) => (
              <div
                key={preview.id}
                className="bg-white rounded-xl overflow-hidden shadow-md relative group"
              >
                {/* Drag handle */}
                <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-1 shadow-md cursor-move opacity-0 group-hover:opacity-100 transition-opacity">
                  <DragIndicatorRounded className="text-gray-600 text-sm" />
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removePreview(preview.id)}
                  className="absolute top-3 right-3 z-10 bg-white text-[#DC2626] p-2 rounded-full hover:bg-[#FEE2E2] transition-colors shadow-lg"
                >
                  <CloseRounded />
                </button>

                {/* Image Preview */}
                <div className="relative aspect-video bg-gray-200">
                  <img
                    src={preview.previewUrl}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Caption Input */}
                <div className="p-4">
                  <Input
                    label={`Caption ${index + 1} (optional)`}
                    value={preview.caption || ''}
                    onChange={e => updateCaption(preview.id, e.target.value)}
                    placeholder="Add a caption..."
                    maxLength={200}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {preview.caption?.length || 0} / 200 characters
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!canAddMore && (
        <div className="text-center text-sm text-gray-600 bg-[#F7F8F5] rounded-lg p-4">
          Maximum of {maxImages} images reached. Remove images to add different
          ones.
        </div>
      )}
    </div>
  )
}
