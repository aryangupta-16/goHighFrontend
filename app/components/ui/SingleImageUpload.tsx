'use client'

import React, { useState, useCallback } from 'react'
import {
  CloudUploadRounded,
  CloseRounded,
  CheckCircleRounded,
  ErrorRounded,
  ImageRounded,
} from '@mui/icons-material'
import { Button } from './Button'
import { uploadImageToSupabase, type UploadType } from '@/app/lib/supabase'

interface SingleImageUploadProps {
  trekId: string
  offeringId?: string
  uploadType: UploadType
  onUploadComplete: (url: string) => void
  currentImageUrl?: string
  label?: string
  helperText?: string
  error?: string
  disabled?: boolean
}

export function SingleImageUpload({
  trekId,
  offeringId = 'main',
  uploadType,
  onUploadComplete,
  currentImageUrl,
  label = 'Upload Image',
  helperText,
  error,
  disabled = false,
}: SingleImageUploadProps) {
  const [preview, setPreview] = useState<string>(currentImageUrl || '')
  const [file, setFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<
    'idle' | 'uploading' | 'success' | 'error'
  >('idle')
  const [uploadError, setUploadError] = useState<string>('')

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0]
      if (!selectedFile) return

      // Validate file type
      if (!selectedFile.type.startsWith('image/')) {
        setUploadError('Please select an image file')
        return
      }

      // Validate file size (5MB)
      if (selectedFile.size > 5 * 1024 * 1024) {
        setUploadError('File size must be less than 5MB')
        return
      }

      setFile(selectedFile)
      setUploadError('')
      setUploadStatus('idle')

      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(selectedFile)
    },
    [],
  )

  const handleUpload = useCallback(async () => {
    if (!file) return

    setUploadStatus('uploading')
    setUploadError('')

    try {
      const uploadResult = await uploadImageToSupabase({
        file,
        trekId,
        offeringId,
        uploadType,
      })

      if (uploadResult.error || !uploadResult.url) {
        setUploadStatus('error')
        setUploadError(uploadResult.error || 'Upload failed')
        return
      }

      setUploadStatus('success')
      onUploadComplete(uploadResult.url)
    } catch (err) {
      setUploadStatus('error')
      setUploadError(err instanceof Error ? err.message : 'Upload failed')
    }
  }, [file, trekId, offeringId, uploadType, onUploadComplete])

  const handleRemove = useCallback(() => {
    setFile(null)
    setPreview('')
    setUploadStatus('idle')
    setUploadError('')
  }, [])

  const displayError = error || uploadError

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm font-semibold text-[#1C1E1A]">
          {label}
        </label>
      )}

      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg transition-colors ${
          displayError
            ? 'border-[#DC2626] bg-[#FEF2F2]'
            : preview
              ? 'border-[#2F6F4E] bg-[#F0F9F4]'
              : 'border-[#E5E7EB] bg-[#F9FAFB] hover:border-[#2F6F4E] hover:bg-[#F0F9F4]'
        }`}
      >
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-64 object-cover rounded-lg"
            />
            <div className="absolute top-2 right-2 flex gap-2">
              {uploadStatus === 'success' && (
                <div className="bg-[#10B981] text-white rounded-full p-1.5">
                  <CheckCircleRounded fontSize="small" />
                </div>
              )}
              {uploadStatus === 'error' && (
                <div className="bg-[#DC2626] text-white rounded-full p-1.5">
                  <ErrorRounded fontSize="small" />
                </div>
              )}
              {!disabled && uploadStatus !== 'uploading' && (
                <button
                  onClick={handleRemove}
                  className="bg-white/90 hover:bg-white text-[#1C1E1A] rounded-full p-1.5 transition-colors"
                  type="button"
                >
                  <CloseRounded fontSize="small" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <label
            className={`flex flex-col items-center justify-center h-64 cursor-pointer ${
              disabled ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              disabled={disabled}
            />
            <div className="flex flex-col items-center gap-3">
              <div className="bg-[#F0F9F4] p-4 rounded-full">
                {uploadStatus === 'uploading' ? (
                  <div className="animate-spin">
                    <CloudUploadRounded className="text-[#2F6F4E]" />
                  </div>
                ) : (
                  <ImageRounded className="text-[#2F6F4E] text-4xl" />
                )}
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-[#1C1E1A]">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-[#6B7280] mt-1">
                  PNG, JPG up to 5MB
                </p>
              </div>
            </div>
          </label>
        )}
      </div>

      {/* Upload Button */}
      {file && uploadStatus !== 'success' && (
        <Button
          onClick={handleUpload}
          disabled={disabled || uploadStatus === 'uploading'}
          variant="primary"
          className="w-full"
        >
          {uploadStatus === 'uploading' ? (
            <>
              <div className="animate-spin mr-2">
                <CloudUploadRounded fontSize="small" />
              </div>
              Uploading...
            </>
          ) : (
            <>
              <CloudUploadRounded fontSize="small" className="mr-2" />
              Upload Image
            </>
          )}
        </Button>
      )}

      {/* Error Message */}
      {displayError && (
        <p className="text-xs text-[#DC2626] flex items-center gap-1">
          <ErrorRounded fontSize="small" />
          {displayError}
        </p>
      )}

      {/* Helper Text */}
      {helperText && !displayError && (
        <p className="text-xs text-[#6B7280]">{helperText}</p>
      )}
    </div>
  )
}
