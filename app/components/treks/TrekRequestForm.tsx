'use client'

import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { SingleImageUpload } from '@/app/components/ui/SingleImageUpload'
import { Textarea } from '@/app/components/ui/Textarea'
import { Toast } from '@/app/components/ui/Toast'
import type { RequestTrekDto } from '@/app/lib/api/types'
import { useRequestTrek } from '@/app/lib/hooks/treks/useTreks'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'hard', label: 'Hard' },
  { value: 'expert', label: 'Expert' },
]

export function TrekRequestForm() {
  const router = useRouter()
  const requestTrek = useRequestTrek()

  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastVariant, setToastVariant] = useState<'success' | 'error'>(
    'success',
  )

  const [formData, setFormData] = useState<RequestTrekDto>({
    title: '',
    location: '',
    duration: '',
    difficulty: 'moderate',
    description: '',
    altitude: 0,
    mainImage: '',
    highlights: [],
    bestSeasons: [],
  })

  const [highlightsInput, setHighlightsInput] = useState('')
  const [bestSeasonsInput, setBestSeasonsInput] = useState('')

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Trek title is required'
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required'
    }

    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }

    if (formData.description.length < 50) {
      newErrors.description = 'Description must be at least 50 characters'
    }

    if (formData.altitude <= 0) {
      newErrors.altitude = 'Altitude must be greater than 0'
    }

    if (!formData.mainImage.trim()) {
      newErrors.mainImage = 'Image URL is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    const parsedValue = name === 'altitude' ? parseInt(value, 10) || 0 : value

    setFormData(prev => ({
      ...prev,
      [name]: parsedValue,
    }))

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleSelectChange = (value: string, field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleArrayChange = (
    value: string,
    field: 'highlights' | 'bestSeasons',
  ) => {
    if (field === 'highlights') {
      setHighlightsInput(value)
    } else {
      setBestSeasonsInput(value)
    }

    const delimiter = field === 'highlights' ? '\n' : ','
    const arrayValue = value
      .split(delimiter)
      .map(s => s.trim())
      .filter(Boolean)
    setFormData(prev => ({
      ...prev,
      [field]: arrayValue,
    }))
  }

  const handleImageUpload = (url: string) => {
    setFormData(prev => ({
      ...prev,
      mainImage: url,
    }))

    // Clear error when image is uploaded
    if (errors.mainImage) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors.mainImage
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    try {
      await requestTrek.mutateAsync(formData)
      setToastMessage(
        'Trek request submitted successfully! Please wait for admin approval.',
      )
      setToastVariant('success')
      setShowToast(true)

      setTimeout(() => {
        router.push('/operator/treks')
      }, 2000)
    } catch (error) {
      console.error('Failed to request trek:', error)
      setToastMessage(
        error instanceof Error
          ? error.message
          : 'Failed to submit trek request',
      )
      setToastVariant('error')
      setShowToast(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-[#FFFFFF] to-[#F0F3ED]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              New Trek Request
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              Request a New Trek
            </h1>
            <p className="text-[#6B7280] mt-2">
              Submit your trek details for platform approval. Once approved, you
              can create offerings and receive bookings.
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="rounded-2xl bg-white p-8 shadow-sm border border-[#E5E7EB]">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information Section */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#1C1E1A] flex items-center gap-2">
                Trek Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Title */}
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Trek Title *
                  </label>
                  <Input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Kedarkantha Trek"
                    className={`w-full ${
                      errors.title ? 'border-[#DC2626]' : ''
                    }`}
                  />
                  {errors.title && (
                    <p className="text-xs text-[#DC2626] mt-1">
                      {errors.title}
                    </p>
                  )}
                </div>

                {/* Location */}
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Location *
                  </label>
                  <Input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Uttarakhand, India"
                    className={`w-full ${
                      errors.location ? 'border-[#DC2626]' : ''
                    }`}
                  />
                  {errors.location && (
                    <p className="text-xs text-[#DC2626] mt-1">
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* Duration */}
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Duration *
                  </label>
                  <Input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g., 6 days / 5 nights"
                    className={`w-full ${
                      errors.duration ? 'border-[#DC2626]' : ''
                    }`}
                  />
                  {errors.duration && (
                    <p className="text-xs text-[#DC2626] mt-1">
                      {errors.duration}
                    </p>
                  )}
                </div>

                {/* Difficulty */}
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Difficulty Level *
                  </label>
                  <Select
                    options={DIFFICULTY_OPTIONS}
                    value={formData.difficulty}
                    onChange={value => handleSelectChange(value, 'difficulty')}
                  />
                </div>

                {/* Altitude */}
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                    Maximum Altitude (meters) *
                  </label>
                  <Input
                    type="number"
                    name="altitude"
                    value={formData.altitude || ''}
                    onChange={handleInputChange}
                    placeholder="e.g., 3800"
                    className={`w-full ${
                      errors.altitude ? 'border-[#DC2626]' : ''
                    }`}
                  />
                  {errors.altitude && (
                    <p className="text-xs text-[#DC2626] mt-1">
                      {errors.altitude}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Description Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#1C1E1A] flex items-center gap-2">
                <span className="inline-flex h-1 w-1 rounded-full bg-[#2F6F4E]" />
                Trek Details
              </h2>

              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                  Description *
                </label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Provide a detailed description of the trek, including highlights, best season, and what to expect..."
                  rows={6}
                  className={`w-full ${
                    errors.description ? 'border-[#DC2626]' : ''
                  }`}
                />
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-[#6B7280]">
                    Minimum 50 characters required for better trek visibility
                  </p>
                  <span
                    className={`text-xs font-medium ${
                      formData.description.length < 50
                        ? 'text-[#DC2626]'
                        : 'text-[#2F6F4E]'
                    }`}
                  >
                    {formData.description.length}/50
                  </span>
                </div>
                {errors.description && (
                  <p className="text-xs text-[#DC2626] mt-1">
                    {errors.description}
                  </p>
                )}
              </div>
            </div>

            {/* Enhanced Trek Properties (Optional) */}
            <div className="space-y-4 p-6 bg-[#F7F8F5] rounded-xl border border-[#D1E7DC]">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#1C1E1A] flex items-center gap-2">
                  <span className="inline-flex h-1 w-1 rounded-full bg-[#2F6F4E]" />
                  Enhanced Properties (Optional)
                </h2>
                <span className="text-xs bg-[#2F6F4E] text-white px-2 py-1 rounded-full">
                  Helps with discoverability
                </span>
              </div>

              {/* Highlights */}
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                  Trek Highlights (one per line)
                </label>
                <Textarea
                  placeholder="e.g., Stunning mountain views&#10;Wildlife spotting opportunities&#10;Ancient temples"
                  rows={3}
                  value={highlightsInput}
                  onChange={e =>
                    handleArrayChange(e.target.value, 'highlights')
                  }
                  className="w-full"
                />
                <p className="text-xs text-[#6B7280] mt-1">
                  Enter key features/highlights of the trek
                </p>
              </div>

              {/* Best Seasons */}
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                  Best Seasons (comma-separated months)
                </label>
                <Input
                  placeholder="e.g., April, May, September, October"
                  value={bestSeasonsInput}
                  onChange={e =>
                    handleArrayChange(e.target.value, 'bestSeasons')
                  }
                />
                <p className="text-xs text-[#6B7280] mt-1">
                  Specify ideal trekking months
                </p>
              </div>
            </div>

            {/* Image Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#1C1E1A] flex items-center gap-2">
                <span className="inline-flex h-1 w-1 rounded-full bg-[#2F6F4E]" />
                Trek Image
              </h2>

              <SingleImageUpload
                trekId="new"
                offeringId="main"
                uploadType="trek"
                onUploadComplete={handleImageUpload}
                currentImageUrl={formData.mainImage}
                label="Main Image *"
                helperText="Use high-quality images (JPEG or PNG). Recommended size: 1200 x 600 pixels."
                error={errors.mainImage}
                disabled={requestTrek.isPending}
              />
            </div>

            {/* Form Actions */}
            <div className="flex items-center gap-3 pt-6 border-t border-[#E5E7EB]">
              <Button
                type="button"
                variant="outline"
                className="px-6 py-3 flex-1"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="px-6 py-3 flex-1 bg-[#2F6F4E] hover:bg-[#1F4B2D] text-white"
                disabled={requestTrek.isPending}
              >
                {requestTrek.isPending
                  ? 'Submitting...'
                  : 'Submit Trek Request'}
              </Button>
            </div>
          </form>
        </div>

        {/* Information Box */}
        <div className="rounded-2xl bg-gradient-to-r from-[#E6F2EC] to-[#EFF5F0] p-6 border border-[#D1E7DC]">
          <h3 className="font-bold text-[#1C1E1A] mb-3">What happens next?</h3>
          <ul className="space-y-2 text-sm text-[#374151]">
            <li className="flex items-start gap-3">
              <span className="inline-flex h-5 w-5 rounded-full bg-[#2F6F4E] text-white text-xs items-center justify-center flex-shrink-0 mt-0.5">
                1
              </span>
              <span>
                Your trek request will be reviewed by our admin team within
                24-48 hours.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-flex h-5 w-5 rounded-full bg-[#2F6F4E] text-white text-xs items-center justify-center flex-shrink-0 mt-0.5">
                2
              </span>
              <span>
                Once approved, the trek will be available for creating
                offerings.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-flex h-5 w-5 rounded-full bg-[#2F6F4E] text-white text-xs items-center justify-center flex-shrink-0 mt-0.5">
                3
              </span>
              <span>
                You can then set pricing, dates, and other offering details.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <Toast
        isOpen={showToast}
        message={toastMessage}
        variant={toastVariant}
        onClose={() => setShowToast(false)}
      />
    </div>
  )
}
