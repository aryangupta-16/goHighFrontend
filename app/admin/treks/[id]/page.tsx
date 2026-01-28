'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { StatusBadge } from '@/app/components/admin/StatusBadge'
import { Divider } from '@/app/components/ui/Divider'
import { Toast } from '@/app/components/ui/Toast'
import { SingleImageUpload } from '@/app/components/ui/SingleImageUpload'
import { ArrowBack, Save } from '@mui/icons-material'
import { useAdminTrek, useUpdateTrek } from '@/app/lib/hooks'
import type { TrekDetailDto, AdminUpdateTrekDto } from '@/app/lib/api/types'

export default function TrekViewPage() {
  const router = useRouter()
  const params = useParams()
  const trekId = params.id as string

  // Fetch trek data from admin endpoint
  const { data: trek, isLoading, error } = useAdminTrek(trekId)
  const { mutate: updateTrek, isPending: isUpdating } = useUpdateTrek()

  // Local state for editable fields
  const [formData, setFormData] = useState<AdminUpdateTrekDto>({})
  const [toast, setToast] = useState<{
    message: string
    variant?: 'success' | 'error'
  } | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  // Initialize form data when trek loads
  useEffect(() => {
    if (trek) {
      setFormData({
        title: trek.title || '',
        location: trek.location || '',
        duration: trek.duration || '',
        difficulty: trek.difficulty || 'easy',
        description: trek.description || '',
        altitude: trek.altitude || 0,
        mainImage: trek.mainImage || '',
        bestSeasons: trek.bestSeasons || [],
        isPopular: trek.isPopular || false,
        highlights: trek.highlights || [],
        fitnessLevel: trek.fitnessLevel || {},
        faqs: trek.faqs || [],
      })
    }
  }, [trek])

  const handleInputChange = (field: keyof AdminUpdateTrekDto, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSave = () => {
    updateTrek(
      { id: trekId, data: formData },
      {
        onSuccess: () => {
          setToast({
            message: 'Trek updated successfully!',
            variant: 'success',
          })
          setIsEditing(false)
          setTimeout(() => setToast(null), 3000)
        },
        onError: () => {
          setToast({ message: 'Failed to update trek', variant: 'error' })
          setTimeout(() => setToast(null), 3000)
        },
      },
    )
  }

  const hasChanges =
    trek &&
    JSON.stringify(formData) !==
      JSON.stringify({
        title: trek.title,
        location: trek.location,
        duration: trek.duration,
        difficulty: trek.difficulty,
        description: trek.description,
        altitude: trek.altitude,
        mainImage: trek.mainImage,
        bestSeasons: trek.bestSeasons || [],
        isPopular: trek.isPopular || false,
        highlights: trek.highlights || [],
        fitnessLevel: trek.fitnessLevel || {},
        faqs: trek.faqs || [],
      })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-[#6B7280]">Loading trek details...</p>
      </div>
    )
  }

  if (error || !trek) {
    return (
      <div className="space-y-6">
        <div>
          <Button
            variant="secondary"
            onClick={() => router.back()}
            className="gap-2 mb-4"
          >
            <ArrowBack className="h-4 w-4" />
            Back
          </Button>
        </div>
        <div className="rounded-lg border border-[#E5E7EB] bg-white p-8 text-center">
          <p className="text-[#1C1E1A] font-semibold mb-2">Trek Not Found</p>
          <p className="text-[#6B7280]">
            {error
              ? 'Error loading trek data'
              : "The trek you're looking for doesn't exist."}
          </p>
        </div>
      </div>
    )
  }

  const difficultyOptions = [
    { value: 'easy', label: 'Easy' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'hard', label: 'Hard' },
    { value: 'expert', label: 'Expert' },
  ]

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'suspended', label: 'Suspended' },
  ]

  return (
    <div className="space-y-8">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 z-50">
          <Toast message={toast.message} variant={toast.variant} />
        </div>
      )}

      {/* Header with Back Button and Save Button */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <Button
            variant="secondary"
            onClick={() => router.back()}
            className="gap-2 mb-4"
          >
            <ArrowBack className="h-4 w-4" />
            Back
          </Button>
          <AdminHeader
            title={formData.title || trek.title}
            subtitle={formData.location || trek.location}
          />
        </div>
        <div className="flex gap-2 mt-2">
          {isEditing ? (
            <>
              <Button
                variant="secondary"
                onClick={() => {
                  setIsEditing(false)
                  // Reset form to original data
                  if (trek) {
                    setFormData({
                      title: trek.title || '',
                      location: trek.location || '',
                      duration: trek.duration || '',
                      difficulty: trek.difficulty || 'easy',
                      description: trek.description || '',
                      altitude: trek.altitude || 0,
                      mainImage: trek.mainImage || '',
                      bestSeasons: trek.bestSeasons || [],
                      isPopular: trek.isPopular || false,
                      highlights: trek.highlights || [],
                      fitnessLevel: trek.fitnessLevel || {},
                      faqs: trek.faqs || [],
                    })
                  }
                }}
                disabled={isUpdating}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSave}
                disabled={!hasChanges || isUpdating}
                className="gap-2"
                isLoading={isUpdating}
              >
                <Save className="h-4 w-4" />
                {isUpdating ? 'Saving...' : 'Save Changes'}
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              onClick={() => setIsEditing(true)}
              className="gap-2"
            >
              Edit Trek
            </Button>
          )}
        </div>
      </div>

      {/* Main Image */}
      {trek.mainImage && (
        <div className="rounded-xl overflow-hidden bg-[#F7F8F5] h-96">
          <img
            src={trek.mainImage}
            alt={trek.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Main Information Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Main Details */}
        <div className="md:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">
              Trek Information
            </h2>

            <div className="space-y-6">
              {/* Title */}
              <Input
                label="Trek Title"
                value={formData.title || ''}
                onChange={e => handleInputChange('title', e.target.value)}
                placeholder="Enter trek title"
                disabled={!isEditing}
              />

              {/* Location */}
              <Input
                label="Location"
                value={formData.location || ''}
                onChange={e => handleInputChange('location', e.target.value)}
                placeholder="Enter location"
                disabled={!isEditing}
              />

              {/* Duration */}
              <Input
                label="Duration"
                value={formData.duration || ''}
                onChange={e => handleInputChange('duration', e.target.value)}
                placeholder="e.g., 6 days / 5 nights"
                disabled={!isEditing}
              />

              {/* Altitude */}
              <Input
                label="Altitude (meters)"
                type="number"
                value={formData.altitude?.toString() || ''}
                onChange={e =>
                  handleInputChange('altitude', parseInt(e.target.value) || 0)
                }
                placeholder="e.g., 3800"
                disabled={!isEditing}
              />

              {/* Main Image */}
              <SingleImageUpload
                trekId={trekId}
                offeringId="main"
                uploadType="trek"
                onUploadComplete={url => handleInputChange('mainImage', url)}
                currentImageUrl={formData.mainImage}
                label="Main Image"
                helperText="Upload high-quality trek image (JPEG or PNG, max 5MB)"
                disabled={!isEditing}
              />

              {/* Description */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Description
                </label>
                <textarea
                  value={formData.description || ''}
                  onChange={e =>
                    handleInputChange('description', e.target.value)
                  }
                  placeholder="Enter detailed description"
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-xl text-[#1C1E1A] placeholder:text-[#6B7280] focus:outline-none focus:border-[#2F6F4E] focus:bg-white transition-all duration-200 resize-none ${!isEditing ? 'disabled:opacity-75 disabled:cursor-not-allowed' : ''}`}
                  rows={6}
                />
              </div>
            </div>
          </div>

          {/* Trek Details Grid */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">
              Trek Details
            </h2>

            <div className="grid grid-cols-2 gap-6">
              {/* Difficulty */}
              <Select
                label="Difficulty Level"
                value={formData.difficulty || 'easy'}
                options={difficultyOptions}
                onChange={value => handleInputChange('difficulty', value)}
                disabled={!isEditing}
              />

              {/* Difficulty Badge for Visual Reference */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Difficulty (Visual)
                </label>
                <div className="flex items-center gap-2 px-4 py-3 bg-[#F7F8F5] rounded-xl">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                      formData.difficulty === 'easy'
                        ? 'bg-green-100 text-green-800'
                        : formData.difficulty === 'moderate'
                          ? 'bg-yellow-100 text-yellow-800'
                          : formData.difficulty === 'hard'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {formData.difficulty || 'easy'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Trek Properties */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">
              Enhanced Properties
            </h2>

            <div className="space-y-6">
              {/* Is Popular Toggle */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-[#1C1E1A]">
                    Mark as Popular Trek
                  </label>
                  <button
                    onClick={() =>
                      handleInputChange(
                        'isPopular',
                        !(formData.isPopular as boolean),
                      )
                    }
                    disabled={!isEditing}
                    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                      formData.isPopular
                        ? 'bg-[#2F6F4E]'
                        : 'bg-[#E5E7EB]'
                    } ${!isEditing ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <span
                      className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                        formData.isPopular ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <p className="text-xs text-[#6B7280]">
                  Featured treks are highlighted across the platform
                </p>
              </div>

              {/* Best Seasons */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Best Seasons (comma-separated)
                </label>
                <textarea
                  value={(formData.bestSeasons as string[])?.join(', ') || ''}
                  onChange={e =>
                    handleInputChange(
                      'bestSeasons',
                      e.target.value
                        .split(',')
                        .map(s => s.trim())
                        .filter(s => s),
                    )
                  }
                  placeholder="e.g., April, May, September, October"
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-xl text-[#1C1E1A] placeholder:text-[#6B7280] focus:outline-none focus:border-[#2F6F4E] focus:bg-white transition-all duration-200 resize-none ${!isEditing ? 'disabled:opacity-75 disabled:cursor-not-allowed' : ''}`}
                  rows={2}
                />
                <p className="text-xs text-[#6B7280]">
                  Separate months with commas
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Highlights (one per line)
                </label>
                <textarea
                  value={(formData.highlights as string[])?.join('\n') || ''}
                  onChange={e =>
                    handleInputChange(
                      'highlights',
                      e.target.value
                        .split('\n')
                        .map(s => s.trim())
                        .filter(s => s),
                    )
                  }
                  placeholder="e.g., Stunning mountain views&#10;Wildlife spotting opportunities&#10;Ancient temples"
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 bg-white border-2 border-[#E5E7EB] rounded-xl text-[#1C1E1A] placeholder:text-[#6B7280] focus:outline-none focus:border-[#2F6F4E] focus:bg-white transition-all duration-200 resize-none ${!isEditing ? 'disabled:opacity-75 disabled:cursor-not-allowed' : ''}`}
                  rows={4}
                />
                <p className="text-xs text-[#6B7280]">
                  Enter each highlight on a new line
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Status and Metadata */}
        <div className="space-y-6">
          {/* Status Section */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">Status</h2>

            <div className="space-y-6">
              {/* Status Badge */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#1C1E1A]">
                  Current Status
                </label>
                <div className="flex items-center gap-2">
                  <StatusBadge status={trek.status as any} />
                </div>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">Metadata</h2>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Created At
                </p>
                <p className="text-sm text-[#1C1E1A] mt-1">
                  {new Date(trek.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>

              <Divider />

              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Last Updated
                </p>
                <p className="text-sm text-[#1C1E1A] mt-1">
                  {new Date(trek.updatedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>

              <Divider />

              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Trek ID
                </p>
                <p className="text-xs text-[#4B5563] mt-1 font-mono break-all">
                  {trek?.id}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Operator & Stats Section */}
      {trek && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Operator Info */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">
              Operator Info
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Operator
                </p>
                <p className="text-sm text-[#1C1E1A] mt-1">
                  {trek.operatorName || 'N/A'}
                </p>
              </div>
              <Divider />
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Operator ID
                </p>
                <p className="text-xs text-[#4B5563] mt-1 font-mono">
                  {trek.operatorId}
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">Stats</h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Rating
                </p>
                <p className="text-sm text-[#1C1E1A] mt-1 flex items-center gap-2">
                  <span className="text-lg font-bold text-[#F59E0B]">
                    {trek.rating?.toFixed(1) || 'N/A'}
                  </span>
                  <span className="text-xs text-[#6B7280]">
                    ({trek.reviewCount} reviews)
                  </span>
                </p>
              </div>
              <Divider />
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Bookings
                </p>
                <p className="text-sm text-[#1C1E1A] mt-1">
                  {trek.bookingCount || 0}
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
            <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">
              Coordinates
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Latitude
                </p>
                <p className="text-sm text-[#1C1E1A] mt-1">{trek.latitude}</p>
              </div>
              <Divider />
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase">
                  Longitude
                </p>
                <p className="text-sm text-[#1C1E1A] mt-1">{trek.longitude}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inclusions & Exclusions */}
      {trek && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Inclusions */}
          {trek.inclusions && trek.inclusions.length > 0 && (
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
              <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">
                Inclusions
              </h2>
              <ul className="space-y-3">
                {trek.inclusions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#4B5563]"
                  >
                    <span className="text-[#2F6F4E] font-bold mt-1">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Exclusions */}
          {trek.exclusions && trek.exclusions.length > 0 && (
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
              <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">
                Exclusions
              </h2>
              <ul className="space-y-3">
                {trek.exclusions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#4B5563]"
                  >
                    <span className="text-red-500 font-bold mt-1">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Itinerary */}
      {trek?.itinerary && trek.itinerary.length > 0 && (
        <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
          <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">Itinerary</h2>
          <div className="space-y-6">
            {trek.itinerary.map((day, idx) => (
              <div
                key={idx}
                className="border-l-4 border-[#2F6F4E] pl-6 pb-6 last:pb-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#2F6F4E] uppercase">
                      Day {day.day}
                    </p>
                    <p className="text-lg font-bold text-[#1C1E1A] mt-2">
                      {day.title}
                    </p>
                    <p className="text-sm text-[#4B5563] mt-2">
                      {day.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gallery */}
      {trek?.gallery && trek.gallery.length > 0 && (
        <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
          <h2 className="text-lg font-bold text-[#1C1E1A] mb-6">Gallery</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {trek.gallery.map((image, idx) => (
              <div
                key={idx}
                className="rounded-lg overflow-hidden bg-[#F7F8F5] aspect-square"
              >
                <img
                  src={image}
                  alt={`${trek.title} - ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
