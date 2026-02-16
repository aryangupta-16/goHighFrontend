'use client'

import { MarkdownEditor } from '@/app/components/community/MarkdownEditor'
import { TypeBadge } from '@/app/components/community/TypeBadge'
import { Button } from '@/app/components/ui/Button'
import { EmptyState } from '@/app/components/ui/EmptyState'
import { Input } from '@/app/components/ui/Input'
import { LoadingSpinner } from '@/app/components/ui/LoadingSpinner'
import type { CommunityPostType } from '@/app/lib/api/types'
import { AuthGuard } from '@/app/lib/guards'
import { usePostBySlug, useUpdatePost } from '@/app/lib/hooks/community'
import { useAuthStore, useUIStore } from '@/app/lib/store'
import { ArrowBackRounded } from '@mui/icons-material'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function EditPostPageContent() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const user = useAuthStore(state => state.user)
  const addToast = useUIStore(state => state.addToast)

  const {
    data: postData,
    isLoading: postLoading,
    isError: postError,
  } = usePostBySlug(slug)
  const updatePostMutation = useUpdatePost()

  const post = postData?.post

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [type, setType] = useState<CommunityPostType>('discussion')

  const [errors, setErrors] = useState<{
    title?: string
    content?: string
  }>({})

  // Pre-fill form when post loads
  useEffect(() => {
    if (post) {
      setTitle(post.title)
      setContent(post.content)
      setType(post.type)
    }
  }, [post])

  // Check if user is author
  const isAuthor = user?.id === post?.author?.id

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

    if (!post) {
      addToast({ message: 'Post not found', variant: 'error' })
      return
    }

    try {
      const updateData = {
        title: title.trim(),
        content: content.trim(),
      }

      await updatePostMutation.mutateAsync({
        id: post.id,
        data: updateData,
      })

      addToast({ message: 'Post updated successfully!', variant: 'success' })
      router.push(`/community/${slug}`)
    } catch (error) {
      console.error('Failed to update post:', error)
      addToast({
        message:
          error instanceof Error ? error.message : 'Failed to update post',
        variant: 'error',
      })
    }
  }

  const isSubmitting = updatePostMutation.isPending

  if (postLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-white to-[#E6F2EC] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (postError || !post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-white to-[#E6F2EC] flex items-center justify-center">
        <EmptyState
          title="Post not found"
          description="This post may have been deleted or doesn't exist."
          actionLabel="Back to Community"
          actionHref="/community"
        />
      </div>
    )
  }

  if (!isAuthor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-white to-[#E6F2EC] flex items-center justify-center">
        <EmptyState
          title="Unauthorized"
          description="You don't have permission to edit this post."
          actionLabel="Back to Post"
          actionHref={`/community/${slug}`}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-white to-[#E6F2EC]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1D4830] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4">
            <Link
              href={`/community/${slug}`}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <ArrowBackRounded />
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Edit Post</h1>
              <p className="text-green-100 mt-1">Update your post details</p>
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
          {/* Post Type Display (Read-only) */}
          <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
            <label className="block text-sm font-medium text-[#1C1E1A]">
              Post Type (Cannot be changed)
            </label>
            <div className="flex items-center gap-3">
              <TypeBadge type={type} size="lg" />
              <span className="text-sm text-gray-600">
                Post type cannot be changed after creation
              </span>
            </div>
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

          {/* Note about images */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Images cannot be edited after post
              creation. To change images, you'll need to create a new post.
            </p>
          </div>

          {/* Submit Actions */}
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              Changes will be visible immediately
            </p>
            <div className="flex items-center gap-3">
              <Link
                href={`/community/${slug}`}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </Link>
              <Button type="submit" disabled={isSubmitting} className="px-8">
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                    Updating...
                  </span>
                ) : (
                  'Update Post'
                )}
              </Button>
            </div>
          </div>
        </motion.form>
      </div>
    </div>
  )
}

export default function EditPostPage() {
  return (
    <AuthGuard fallbackUrl="/auth/login">
      <EditPostPageContent />
    </AuthGuard>
  )
}
