'use client'

import { ConfirmModal } from '@/app/components/common/ConfirmModal'
import type { CommunityComment } from '@/app/lib/api/types'
import {
  DeleteOutlineRounded,
  EditRounded,
  MoreVertRounded,
  PersonOutlineRounded,
} from '@mui/icons-material'
import { formatDistanceToNow } from 'date-fns'
import { useState } from 'react'
import { MarkdownRenderer } from './MarkdownRenderer'
import { UpvoteButton } from './UpvoteButton'

interface CommentCardProps {
  comment: CommunityComment
  currentUserId?: string
  onUpvote: () => Promise<void>
  onEdit?: (commentId: string, content: string) => Promise<void>
  onDelete?: (commentId: string) => Promise<void>
  className?: string
}

export function CommentCard({
  comment,
  currentUserId,
  onUpvote,
  onEdit,
  onDelete,
  className = '',
}: CommentCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(comment.content)
  const [showMenu, setShowMenu] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isAuthor = currentUserId === comment.author.id

  const handleSaveEdit = async () => {
    if (!onEdit || !editContent.trim()) return

    setIsSubmitting(true)
    try {
      await onEdit(comment.id, editContent)
      setIsEditing(false)
    } catch (error) {
      console.error('Failed to edit comment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!onDelete) return

    setIsSubmitting(true)
    try {
      await onDelete(comment.id)
      setShowDeleteModal(false)
    } catch (error) {
      console.error('Failed to delete comment:', error)
      setIsSubmitting(false)
      setShowDeleteModal(false)
    }
  }

  return (
    <div className={`bg-white rounded-lg p-4 space-y-3 ${className}`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-1">
          {comment.author.avatar ? (
            <img
              src={comment.author.avatar}
              alt={comment.author.name}
              className="w-8 h-8 rounded-full"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <PersonOutlineRounded className="w-5 h-5 text-gray-600" />
            </div>
          )}
          <div>
            <p className="font-semibold text-sm text-[#1C1E1A]">
              {comment.author.name}
            </p>
            <p className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(comment.createdAt), {
                addSuffix: true,
              })}
              {comment.updatedAt !== comment.createdAt && ' (edited)'}
            </p>
          </div>
        </div>

        {/* Actions Menu (for author) */}
        {isAuthor && (onEdit || onDelete) && (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
            >
              <MoreVertRounded className="w-5 h-5" />
            </button>
            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 top-8 z-20 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[120px]">
                  {onEdit && (
                    <button
                      onClick={() => {
                        setIsEditing(true)
                        setShowMenu(false)
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <EditRounded className="w-4 h-4" />
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => {
                        setShowMenu(false)
                        setShowDeleteModal(true)
                      }}
                      disabled={isSubmitting}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                    >
                      <DeleteOutlineRounded className="w-4 h-4" />
                      Delete
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      {isEditing ? (
        <div className="space-y-2">
          <textarea
            value={editContent}
            onChange={e => setEditContent(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] resize-none"
            rows={3}
            disabled={isSubmitting}
          />
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveEdit}
              disabled={isSubmitting || !editContent.trim()}
              className="px-4 py-1.5 bg-[#2F6F4E] text-white rounded-lg text-sm font-medium hover:bg-[#25573D] transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
            <button
              onClick={() => {
                setIsEditing(false)
                setEditContent(comment.content)
              }}
              disabled={isSubmitting}
              className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="text-sm text-gray-800 leading-relaxed">
          <MarkdownRenderer content={comment.content} />
        </div>
      )}

      {/* Footer: Upvote */}
      {!isEditing && (
        <div className="flex items-center pt-2">
          <UpvoteButton
            upvoteCount={comment.upvoteCount}
            hasUserReacted={comment.hasUserReacted || false}
            onToggle={onUpvote}
            size="sm"
            variant="compact"
          />
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={showDeleteModal}
        title="Delete Comment"
        description="Are you sure you want to delete this comment? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onClose={() => setShowDeleteModal(false)}
      />
    </div>
  )
}
