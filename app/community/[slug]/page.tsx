'use client'

import { ConfirmModal } from '@/app/components/common/ConfirmModal'
import { CommentCard } from '@/app/components/community/CommentCard'
import { MarkdownRenderer } from '@/app/components/community/MarkdownRenderer'
import { PostImageGallery } from '@/app/components/community/PostImageGallery'
import { UpvoteButton } from '@/app/components/community/UpvoteButton'
import { Button } from '@/app/components/ui/Button'
import { EmptyState } from '@/app/components/ui/EmptyState'
import { LoadingSpinner } from '@/app/components/ui/LoadingSpinner'
import {
  useComments,
  useCreateComment,
  useDeleteComment,
  useDeletePost,
  usePostBySlug,
  useToggleReaction,
  useUpdateComment,
} from '@/app/lib/hooks/community'
import { useAuthStore, useUIStore } from '@/app/lib/store'
import {
  ArrowBackRounded,
  ChatBubbleOutlineRounded,
  DeleteOutlineRounded,
  EditRounded,
  MoreVertRounded,
  PersonOutlineRounded,
  VisibilityOutlined,
} from '@mui/icons-material'
import { formatDistanceToNow } from 'date-fns'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import React, { useState } from 'react'

export default function PostDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const user = useAuthStore(state => state.user)
  const addToast = useUIStore(state => state.addToast)

  const [commentContent, setCommentContent] = useState('')
  const [commentsPage, setCommentsPage] = useState(1)
  const [showMenu, setShowMenu] = useState(false)
  const [showDeletePostModal, setShowDeletePostModal] = useState(false)

  const {
    data: postData,
    isLoading: postLoading,
    isError: postError,
  } = usePostBySlug(slug)
  const { data: commentsData, isLoading: commentsLoading } = useComments(
    postData?.post?.id || '',
    { page: commentsPage, limit: 20 },
  )

  const createCommentMutation = useCreateComment()
  const updateCommentMutation = useUpdateComment()
  const deleteCommentMutation = useDeleteComment()
  const toggleReactionMutation = useToggleReaction()
  const deletePostMutation = useDeletePost()

  const post = postData?.post
  const comments = commentsData?.comments || []
  const commentsPagination = commentsData?.pagination

  const isAuthor = user?.id === post?.author?.id

  const handleUpvotePost = async () => {
    if (!post || !user) {
      addToast({ message: 'Please login to upvote', variant: 'error' })
      return
    }

    try {
      await toggleReactionMutation.mutateAsync({
        targetType: 'post',
        targetId: post.id,
      })
    } catch (error) {
      addToast({ message: 'Failed to upvote', variant: 'error' })
    }
  }

  const handleCommentUpvote = async (commentId: string) => {
    if (!user) {
      addToast({ message: 'Please login to upvote', variant: 'error' })
      return
    }

    try {
      await toggleReactionMutation.mutateAsync({
        targetType: 'comment',
        targetId: commentId,
      })
    } catch (error) {
      addToast({ message: 'Failed to upvote comment', variant: 'error' })
    }
  }

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!post || !user) {
      addToast({ message: 'Please login to comment', variant: 'error' })
      return
    }

    if (!commentContent.trim()) {
      addToast({ message: 'Comment cannot be empty', variant: 'error' })
      return
    }

    try {
      await createCommentMutation.mutateAsync({
        postId: post.id,
        data: { content: commentContent },
      })
      setCommentContent('')
      addToast({ message: 'Comment added!', variant: 'success' })
    } catch (error) {
      addToast({ message: 'Failed to add comment', variant: 'error' })
    }
  }

  const handleEditComment = async (commentId: string, content: string) => {
    try {
      await updateCommentMutation.mutateAsync({
        id: commentId,
        data: { content },
      })
      addToast({ message: 'Comment updated!', variant: 'success' })
    } catch (error) {
      addToast({ message: 'Failed to update comment', variant: 'error' })
    }
  }

  const handleDeleteComment = async (commentId: string) => {
    if (!post) return

    try {
      await deleteCommentMutation.mutateAsync({
        id: commentId,
        postId: post.id,
      })
      addToast({ message: 'Comment deleted', variant: 'success' })
    } catch (error) {
      addToast({ message: 'Failed to delete comment', variant: 'error' })
    }
  }

  const handleDeletePost = async () => {
    if (!post) return

    try {
      await deletePostMutation.mutateAsync(post.id)
      setShowDeletePostModal(false)
      addToast({ message: 'Post deleted', variant: 'success' })
      router.push('/community')
    } catch (error) {
      addToast({ message: 'Failed to delete post', variant: 'error' })
    }
  }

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F7F8F5] via-white to-[#E6F2EC]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/community"
              className="flex items-center gap-2 text-gray-600 hover:text-[#2F6F4E] transition-colors"
            >
              <ArrowBackRounded />
              <span>Back to Community</span>
            </Link>

            {isAuthor && (
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                >
                  <MoreVertRounded />
                </button>
                {showMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowMenu(false)}
                    />
                    <div className="absolute right-0 top-12 z-20 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[140px]">
                      <button
                        onClick={() => {
                          setShowMenu(false)
                          router.push(`/community/${slug}/edit`)
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <EditRounded className="w-4 h-4" />
                        Edit Post
                      </button>
                      <button
                        onClick={() => {
                          setShowMenu(false)
                          setShowDeletePostModal(true)
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <DeleteOutlineRounded className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Post */}
          <div className="lg:col-span-2 space-y-6">
            {/* Post Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              {/* Post Header */}
              <div className="p-6 space-y-4 border-b border-gray-100">
                <div className="flex items-center justify-end gap-3 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <VisibilityOutlined className="w-4 h-4" />
                    <span>{post.viewCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ChatBubbleOutlineRounded className="w-4 h-4" />
                    <span>{post.commentCount}</span>
                  </div>
                </div>

                <h1 className="text-3xl font-bold text-[#1C1E1A] break-words">
                  {post.title}
                </h1>

                <div className="flex items-center gap-3">
                  {post.author.avatar ? (
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-10 h-10 rounded-full"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                      <PersonOutlineRounded className="w-6 h-6 text-gray-600" />
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-[#1C1E1A]">
                      {post.author.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDistanceToNow(new Date(post.createdAt), {
                        addSuffix: true,
                      })}
                      {post.updatedAt !== post.createdAt && ' (edited)'}
                    </p>
                  </div>
                </div>

                {/* Trek and Operator Info */}
                {(post.trek || post.operator) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {post.trek && (
                      <Link
                        href={`/trek/${post.trek.slug}`}
                        className="inline-flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        <span className="text-sm">📍</span>
                        <div>
                          <p className="text-xs font-medium">Trek</p>
                          <p className="text-sm font-semibold break-words">
                            {post.trek.title}
                          </p>
                          <p className="text-xs text-blue-600 break-words">
                            {post.trek.location}
                          </p>
                        </div>
                      </Link>
                    )}
                    {post.operator && (
                      <Link
                        href={`/operator/${post.operator.slug}`}
                        className="inline-flex items-center gap-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
                      >
                        <span className="text-sm">🏢</span>
                        <div>
                          <p className="text-xs font-medium">Operator</p>
                          <p className="text-sm font-semibold break-words">
                            {post.operator.operatorName}
                          </p>
                        </div>
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* Post Content */}
              <div className="p-6 space-y-6">
                <MarkdownRenderer content={post.content} />

                {/* Images */}
                {post.images && post.images.length > 0 && (
                  <PostImageGallery images={post.images} />
                )}

                {/* Upvote Button */}
                <div className="pt-4 border-t border-gray-100">
                  <UpvoteButton
                    upvoteCount={post.upvoteCount}
                    hasUserReacted={post.hasUserReacted || false}
                    onToggle={handleUpvotePost}
                    disabled={!user}
                    size="lg"
                  />
                </div>
              </div>
            </motion.div>

            {/* Comments Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 space-y-6"
            >
              <h2 className="text-2xl font-bold text-[#1C1E1A]">
                Comments ({post.commentCount})
              </h2>

              {/* Add Comment Form */}
              {user ? (
                <form onSubmit={handleSubmitComment} className="space-y-3">
                  <textarea
                    value={commentContent}
                    onChange={e => setCommentContent(e.target.value)}
                    placeholder="Share your thoughts..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] resize-none"
                    rows={4}
                  />
                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      disabled={
                        !commentContent.trim() ||
                        createCommentMutation.isPending
                      }
                    >
                      {createCommentMutation.isPending
                        ? 'Posting...'
                        : 'Post Comment'}
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="bg-[#F7F8F5] rounded-lg p-4 text-center">
                  <p className="text-gray-600 mb-3">
                    Please login to join the conversation
                  </p>
                  <Link
                    href="/auth/login"
                    className="inline-block px-6 py-2 bg-[#2F6F4E] text-white rounded-lg font-medium hover:bg-[#25573D] transition-colors"
                  >
                    Login
                  </Link>
                </div>
              )}

              {/* Comments List */}
              {commentsLoading ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner />
                </div>
              ) : comments.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <ChatBubbleOutlineRounded className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No comments yet. Be the first to comment!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {comments.map(comment => (
                    <CommentCard
                      key={comment.id}
                      comment={comment}
                      currentUserId={user?.id}
                      onUpvote={() => handleCommentUpvote(comment.id)}
                      onEdit={user ? handleEditComment : undefined}
                      onDelete={user ? handleDeleteComment : undefined}
                    />
                  ))}

                  {/* Pagination */}
                  {commentsPagination && commentsPagination.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 pt-4">
                      <button
                        onClick={() => setCommentsPage(p => Math.max(1, p - 1))}
                        disabled={commentsPage === 1}
                        className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
                      >
                        Previous
                      </button>
                      <span className="text-sm text-gray-600">
                        Page {commentsPage} of {commentsPagination.totalPages}
                      </span>
                      <button
                        onClick={() =>
                          setCommentsPage(p =>
                            Math.min(commentsPagination.totalPages, p + 1),
                          )
                        }
                        disabled={
                          commentsPage === commentsPagination.totalPages
                        }
                        className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Author Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h3 className="text-lg font-bold text-[#1C1E1A] mb-4">Author</h3>
              <div className="flex items-center gap-3">
                {post.author.avatar ? (
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-12 h-12 rounded-full"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                    <PersonOutlineRounded className="w-7 h-7 text-gray-600" />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-[#1C1E1A]">
                    {post.author.name}
                  </p>
                  {post.author.email && (
                    <p className="text-sm text-gray-500">{post.author.email}</p>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h3 className="text-lg font-bold text-[#1C1E1A] mb-4">
                Quick Actions
              </h3>
              <Link
                href="/community/new"
                className="block w-full px-4 py-2 bg-[#2F6F4E] text-white rounded-lg font-medium text-center hover:bg-[#25573D] transition-colors"
              >
                Create New Post
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Delete Post Modal */}
      <ConfirmModal
        open={showDeletePostModal}
        title="Delete Post"
        description="Are you sure you want to delete this post? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDeletePost}
        onClose={() => setShowDeletePostModal(false)}
      />
    </div>
  )
}
