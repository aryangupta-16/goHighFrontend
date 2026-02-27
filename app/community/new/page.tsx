'use client'

import { CommunityImageUpload } from '@/app/components/community/CommunityImageUpload'
import { MarkdownEditor } from '@/app/components/community/MarkdownEditor'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import type { CreatePostImageDto } from '@/app/lib/api/types'
import { AuthGuard } from '@/app/lib/guards'
import { useCreatePost } from '@/app/lib/hooks/community'
import { useOfferingsByTrek } from '@/app/lib/hooks/offerings'
import { useTreks } from '@/app/lib/hooks/treks'
import { useUIStore } from '@/app/lib/store'
import { uploadImageToSupabase } from '@/app/lib/supabase/storage'
import {
  ArrowBackRounded,
  CheckBoxOutlineBlankRounded,
  CheckBoxRounded,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect, useMemo, useState } from 'react'

function NewPostPageContent() {
  const router = useRouter()
  const createPostMutation = useCreatePost()
  const addToast = useUIStore(state => state.addToast)

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [images, setImages] = useState<CreatePostImageDto[]>([])
  const [isUploading, setIsUploading] = useState(false)

  // Trek and Operator selection
  const [selectedTrekId, setSelectedTrekId] = useState<string>('')
  const [selectedOperatorId, setSelectedOperatorId] = useState<string>('')

  // Fetch treks
  const { data: treksData, isLoading: isLoadingTreks } = useTreks()

  // Fetch offerings for selected trek
  const { data: offeringsData, isLoading: isLoadingOfferings } =
    useOfferingsByTrek(selectedTrekId)

  // Get trek options
  const trekOptions = useMemo(() => {
    if (!treksData) return []
    return treksData.map(trek => ({
      value: trek.id,
      label: trek.title,
    }))
  }, [treksData])

  // Get unique operators from offerings
  const operatorOptions = useMemo(() => {
    if (!offeringsData) return []
    const uniqueOperators = new Map()
    offeringsData.forEach(offering => {
      if (!uniqueOperators.has(offering.operatorId)) {
        uniqueOperators.set(offering.operatorId, {
          value: offering.operatorId,
          label: offering.operatorName,
        })
      }
    })
    return Array.from(uniqueOperators.values())
  }, [offeringsData])

  // Automatically get offering ID for selected trek and operator
  const selectedOffering = useMemo(() => {
    if (!offeringsData || !selectedOperatorId || !selectedTrekId) return null
    return offeringsData.find(
      offering =>
        offering.operatorId === selectedOperatorId &&
        offering.trekId === selectedTrekId,
    )
  }, [offeringsData, selectedOperatorId, selectedTrekId])

  // Reset operator when trek changes
  useEffect(() => {
    setSelectedOperatorId('')
  }, [selectedTrekId])

  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false)
  const [hasAcceptedCheckbox, setHasAcceptedCheckbox] = useState(false)

  const [errors, setErrors] = useState<{
    title?: string
    content?: string
  }>({})

  // Show disclaimer modal on mount
  useEffect(() => {
    setShowDisclaimerModal(true)
  }, [])

  const validate = () => {
    const newErrors: typeof errors = {}

    if (title.trim().length < 10) {
      newErrors.title = 'Title must be at least 10 characters'
    } else if (title.trim().length > 200) {
      newErrors.title = 'Title must not exceed 200 characters'
    }

    if (content.trim().length < 20) {
      newErrors.content = 'Content must be at least 20 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) {
      addToast({
        message: 'Please fix the errors before submitting',
        variant: 'error',
      })
      return
    }

    setIsUploading(true)

    try {
      // Upload images to Supabase if any
      const uploadedImages: CreatePostImageDto[] = []
      if (images.length > 0) {
        addToast({ message: 'Uploading images...', variant: 'info' })

        for (let i = 0; i < images.length; i++) {
          const imageData = images[i]
          // Extract file from the preview
          const response = await fetch(imageData.imageUrl)
          const blob = await response.blob()
          const file = new File(
            [blob],
            `community-image-${Date.now()}-${i}.jpg`,
            {
              type: blob.type,
            },
          )

          const result = await uploadImageToSupabase({
            file,
            trekId: 'community',
            offeringId: 'general',
            uploadType: 'community',
          })

          if (result.error) {
            throw new Error(`Failed to upload image ${i + 1}: ${result.error}`)
          }

          uploadedImages.push({
            imageUrl: result.url,
            caption: imageData.caption,
          })
        }
      }

      // Create post
      const postData = {
        title: title.trim(),
        content: content.trim(),
        type: 'discussion' as const,
        trekId: selectedTrekId || undefined,
        operatorId: selectedOperatorId || undefined,
        offeringId: selectedOffering?.id || undefined,
        images: uploadedImages.length > 0 ? uploadedImages : undefined,
      }

      const result = await createPostMutation.mutateAsync(postData)

      addToast({ message: 'Post created successfully!', variant: 'success' })
      router.push(`/community/${result.post.slug}`)
    } catch (error) {
      console.error('Failed to create post:', error)
      addToast({
        message:
          error instanceof Error ? error.message : 'Failed to create post',
        variant: 'error',
      })
    } finally {
      setIsUploading(false)
    }
  }

  const isSubmitting = createPostMutation.isPending || isUploading

  const handleAcceptDisclaimer = () => {
    if (!hasAcceptedCheckbox) {
      addToast({
        message: 'Please accept the guidelines to continue',
        variant: 'error',
      })
      return
    }
    setShowDisclaimerModal(false)
  }

  const handleRejectDisclaimer = () => {
    router.back()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-white to-[#E6F2EC]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1D4830] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <Link
              href="/community"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <ArrowBackRounded />
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Create a Post</h1>
              <p className="text-green-100 mt-1">
                Share your story, ask a question, or start a discussion
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Trek and Operator Selection */}
          <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#1C1E1A] mb-2">
              Trek & Operator (Optional)
            </h3>
            <Select
              label="Trek"
              options={trekOptions}
              value={selectedTrekId}
              onChange={setSelectedTrekId}
              disabled={isSubmitting || isLoadingTreks}
            />

            {/* Operator Selection (only shown when trek is selected) */}
            {selectedTrekId && (
              <>
                {isLoadingOfferings ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2F6F4E]" />
                    <p className="text-sm text-gray-500 mt-2">
                      Loading operators...
                    </p>
                  </div>
                ) : operatorOptions.length > 0 ? (
                  <Select
                    label="Operator"
                    options={operatorOptions}
                    value={selectedOperatorId}
                    onChange={setSelectedOperatorId}
                    disabled={isSubmitting}
                  />
                ) : (
                  <p className="text-sm text-gray-500 py-2">
                    No operators found for this trek
                  </p>
                )}
              </>
            )}

            <p className="text-xs text-gray-600">
              {!selectedTrekId
                ? 'Select a trek to associate with your post. This will also allow you to select an operator.'
                : selectedOperatorId
                  ? 'Trek and operator selected. This helps others find relevant posts.'
                  : 'Optionally select an operator who offers this trek.'}
            </p>
          </div>

          {/* Title */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <Input
              label="Title *"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter a descriptive title (10-200 characters)"
              maxLength={200}
              error={errors.title}
              disabled={isSubmitting}
            />
            <p className="text-xs text-gray-500 mt-2">
              {title.length} / 200 characters
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <MarkdownEditor
              label="Content *"
              value={content}
              onChange={setContent}
              placeholder="Write your post content here... (minimum 20 characters)"
              minHeight="400px"
              error={errors.content}
            />
          </div>

          {/* Images */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-[#1C1E1A] mb-4">
              Images (Optional)
            </h3>
            <CommunityImageUpload
              images={images}
              onImagesChange={setImages}
              maxImages={10}
            />
          </div>

          {/* Submit Actions */}
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              By posting, you agree to our community guidelines
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="/community"
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </Link>
              <Button type="submit" disabled={isSubmitting} className="px-8">
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    {isUploading ? 'Uploading...' : 'Creating...'}
                  </span>
                ) : (
                  'Create Post'
                )}
              </Button>
            </div>
          </div>
        </motion.form>
      </div>

      {/* Disclaimer Modal */}
      {showDisclaimerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1D4830] px-6 py-4">
              <h2 className="text-xl font-bold text-white">
                Before You Post on Gokredo
              </h2>
              <p className="text-green-100 text-sm mt-1">
                Let's keep this community helpful, safe, and real.
              </p>
            </div>

            {/* Content */}
            <div className="px-6 py-6 max-h-[60vh] overflow-y-auto space-y-5">
              {/* Do This */}
              <div>
                <h3 className="text-base font-bold text-[#2F6F4E] mb-2">
                  ✅ Do This
                </h3>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  <li>
                    • Share real experiences, tips, photos, or honest questions
                  </li>
                  <li>
                    • Be useful (routes, costs, gear, conditions, lessons
                    learned)
                  </li>
                  <li>• Post original content (credit sources if needed)</li>
                  <li>• Be respectful — everyone's learning</li>
                </ul>
              </div>

              {/* Not Cool */}
              <div>
                <h3 className="text-base font-bold text-[#DC2626] mb-2">
                  🚫 Not Cool
                </h3>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  <li>• Fake or unsafe info</li>
                  <li>• Spam, ads, or link-dumping</li>
                  <li>• Hate, harassment, or personal attacks</li>
                  <li>• Copy-paste content or undisclosed AI posts</li>
                </ul>
              </div>

              {/* Safety Check */}
              <div>
                <h3 className="text-base font-bold text-[#B45309] mb-2">
                  🧭 Safety Check
                </h3>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  <li>• Mention date, location & season when giving advice</li>
                  <li>• What worked for you ≠ works for everyone</li>
                </ul>
              </div>

              {/* Heads-up */}
              <div>
                <h3 className="text-base font-bold text-gray-800 mb-2">
                  🛡️ Heads-up
                </h3>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  <li>• Posts breaking rules may be removed</li>
                  <li>• Repeated issues = account restrictions</li>
                </ul>
              </div>

              {/* Why This Matters */}
              <div className="bg-[#E6F2EC] rounded-lg p-4">
                <h3 className="text-base font-bold text-[#2F6F4E] mb-2">
                  🌱 Why This Matters
                </h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>
                    • Gokredo is about trekking smarter, safer, and responsibly.
                  </li>
                  <li>• Your post helps shape the community.</li>
                </ul>
              </div>

              {/* Checkbox */}
              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={() => setHasAcceptedCheckbox(!hasAcceptedCheckbox)}
                  className="flex items-start gap-3 text-left hover:bg-gray-50 -mx-2 px-2 py-2 rounded-lg transition-colors w-full"
                >
                  {hasAcceptedCheckbox ? (
                    <CheckBoxRounded className="w-6 h-6 text-[#2F6F4E] flex-shrink-0" />
                  ) : (
                    <CheckBoxOutlineBlankRounded className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                  <span className="text-sm text-gray-800 mt-0.5">
                    I have read and agree to follow the community guidelines
                  </span>
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 flex items-center justify-end gap-3 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handleRejectDisclaimer}
                className="px-6"
              >
                No, Go Back
              </Button>
              <Button
                onClick={handleAcceptDisclaimer}
                disabled={!hasAcceptedCheckbox}
                className="px-6"
              >
                Yes, I Accept
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default function NewPostPage() {
  return (
    <AuthGuard fallbackUrl="/auth/login">
      <NewPostPageContent />
    </AuthGuard>
  )
}
