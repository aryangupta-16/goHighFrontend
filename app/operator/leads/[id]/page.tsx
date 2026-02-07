'use client'

import { ConfirmModal } from '@/app/components/common/ConfirmModal'
import { LeadStatusBadge } from '@/app/components/operator/LeadStatusBadge'
import { LEAD_STATUS_OPTIONS_NO_ALL } from '@/app/components/operator/leads/constants'
import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { Textarea } from '@/app/components/ui/Textarea'
import { Toast } from '@/app/components/ui/Toast'
import type { LeadStatus } from '@/app/lib/api/types'
import {
  useDeleteLead,
  useLeadById,
  useUpdateLeadFollowUp,
  useUpdateLeadRemarks,
  useUpdateLeadStatus,
} from '@/app/lib/hooks'
import {
  ArrowBackRounded,
  BookmarkAdd,
  ContentCopy,
  Delete,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function LeadDetailPage() {
  const router = useRouter()
  const params = useParams()
  const leadId = params?.id as string
  const isValidLeadId =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      leadId || '',
    )

  const [toast, setToast] = useState<{
    message: string
    variant: 'success' | 'error'
  } | null>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [localRemarks, setLocalRemarks] = useState('')
  const [localFollowUpDate, setLocalFollowUpDate] = useState<string | null>(
    null,
  )
  const [remarksSaved, setRemarksSaved] = useState(false)
  const [followUpSaved, setFollowUpSaved] = useState(false)

  // Fetch lead details
  const {
    data: lead,
    isLoading,
    error,
  } = useLeadById(isValidLeadId ? leadId : '')

  // Mutations
  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useUpdateLeadStatus()
  const { mutate: updateRemarks, isPending: isUpdatingRemarks } =
    useUpdateLeadRemarks()
  const { mutate: updateFollowUp, isPending: isUpdatingFollowUp } =
    useUpdateLeadFollowUp()
  const { mutate: deleteLead, isPending: isDeletingLead } = useDeleteLead()

  // Initialize local state when lead loads
  useEffect(() => {
    if (lead) {
      setLocalRemarks(lead.remarks || '')
      // Convert ISO date to YYYY-MM-DD format for date input
      const followUpDate = lead.followUpDate
        ? new Date(lead.followUpDate).toISOString().split('T')[0]
        : null
      setLocalFollowUpDate(followUpDate)
    }
  }, [lead])

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setToast({ message: `${label} copied to clipboard`, variant: 'success' })
  }

  const handleStatusChange = (newStatus: LeadStatus) => {
    updateStatus(
      { id: leadId, data: { status: newStatus } },
      {
        onSuccess: () => {
          setToast({
            message: 'Status updated successfully',
            variant: 'success',
          })
        },
        onError: () => {
          setToast({ message: 'Failed to update status', variant: 'error' })
        },
      },
    )
  }

  const handleSaveRemarks = () => {
    if (localRemarks.trim() === (lead?.remarks || '')) {
      return // No changes
    }

    updateRemarks(
      { id: leadId, data: { remarks: localRemarks.trim() } },
      {
        onSuccess: () => {
          setRemarksSaved(true)
          setTimeout(() => setRemarksSaved(false), 2000)
        },
        onError: () => {
          setToast({ message: 'Failed to update remarks', variant: 'error' })
        },
      },
    )
  }

  const handleSaveFollowUp = () => {
    if (localFollowUpDate === (lead?.followUpDate || null)) {
      return // No changes
    }

    updateFollowUp(
      { id: leadId, data: { followUpDate: localFollowUpDate } },
      {
        onSuccess: () => {
          setFollowUpSaved(true)
          setTimeout(() => setFollowUpSaved(false), 2000)
        },
        onError: () => {
          setToast({
            message: 'Failed to update follow-up date',
            variant: 'error',
          })
        },
      },
    )
  }

  const handleDelete = () => {
    deleteLead(leadId, {
      onSuccess: () => {
        setToast({ message: 'Lead deleted successfully', variant: 'success' })
        setTimeout(() => router.push('/operator/leads'), 500)
      },
      onError: () => {
        setToast({ message: 'Failed to delete lead', variant: 'error' })
        setShowDeleteConfirm(false)
      },
    })
  }

  if (!isValidLeadId) {
    return (
      <div className="min-h-screen bg-[#F7F8F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
            Invalid lead ID. Please check the URL and try again.
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <p className="text-[#6B7280]">Loading lead details...</p>
      </div>
    )
  }

  if (error || !lead) {
    return (
      <div className="min-h-screen bg-[#F7F8F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
            Failed to load lead details. Please try again.
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => router.push('/operator/leads')}
          className="gap-2"
        >
          <ArrowBackRounded />
          Back to Leads
        </Button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#1C1E1A] mb-2">
                {lead.name}
              </h1>
              <LeadStatusBadge status={lead.status} className="text-sm" />
            </div>
            <div className="flex gap-3">
              <Button
                variant="primary"
                onClick={() => {
                  const params = new URLSearchParams({
                    leadId,
                    name: lead.name,
                    email: lead.email || '',
                    phone: lead.phone,
                  })
                  router.push(`/operator/bookings/manual?${params.toString()}`)
                }}
                className="gap-2"
              >
                <BookmarkAdd />
                Convert to Booking
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowDeleteConfirm(true)}
                disabled={isDeletingLead}
                className="text-[#DC2626]"
              >
                <Delete />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Lead Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-4"
        >
          <h2 className="text-xl font-bold text-[#1C1E1A]">Lead Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Phone */}
            <div>
              <label className="text-sm font-semibold text-[#6B7280] block mb-1">
                Phone
              </label>
              <div className="flex items-center gap-2">
                <span className="text-[#1C1E1A]">{lead.phone}</span>
                <button
                  onClick={() => handleCopy(lead.phone, 'Phone')}
                  className="text-[#6B7280] hover:text-[#2F6F4E]"
                >
                  <ContentCopy className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-semibold text-[#6B7280] block mb-1">
                Email
              </label>
              {lead.email ? (
                <div className="flex items-center gap-2">
                  <span className="text-[#1C1E1A]">{lead.email}</span>
                  <button
                    onClick={() => handleCopy(lead.email!, 'Email')}
                    className="text-[#6B7280] hover:text-[#2F6F4E]"
                  >
                    <ContentCopy className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <span className="text-[#9CA3AF]">Not provided</span>
              )}
            </div>

            {/* Trek */}
            <div>
              <label className="text-sm font-semibold text-[#6B7280] block mb-1">
                Trek
              </label>
              <span className="text-[#1C1E1A]">
                {lead.trek?.title || (
                  <span className="text-[#9CA3AF]">Not specified</span>
                )}
              </span>
            </div>

            {/* Source */}
            <div>
              <label className="text-sm font-semibold text-[#6B7280] block mb-1">
                Source
              </label>
              <span className="text-[#1C1E1A]">
                {lead.source?.replace('_', ' ') || (
                  <span className="text-[#9CA3AF]">Not specified</span>
                )}
              </span>
            </div>

            {/* Created */}
            <div>
              <label className="text-sm font-semibold text-[#6B7280] block mb-1">
                Created Date
              </label>
              <span className="text-[#1C1E1A]">
                {new Date(lead.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>

            {/* Follow-up Date */}
            <div>
              <label className="text-sm font-semibold text-[#6B7280] block mb-1">
                Follow-up Date
              </label>
              <span className="text-[#1C1E1A]">
                {lead.followUpDate ? (
                  new Date(lead.followUpDate).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })
                ) : (
                  <span className="text-[#9CA3AF]">Not set</span>
                )}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Status Update */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-6"
        >
          <h2 className="text-xl font-bold text-[#1C1E1A] mb-4">
            Update Status
          </h2>
          <Select
            label="Lead Status"
            value={lead.status}
            onChange={value => handleStatusChange(value as LeadStatus)}
            options={LEAD_STATUS_OPTIONS_NO_ALL}
            disabled={isUpdatingStatus}
          />
        </motion.div>

        {/* Follow-up Date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-6"
        >
          <h2 className="text-xl font-bold text-[#1C1E1A] mb-4">
            Follow-up Date
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                label="Follow-up Date"
                type="date"
                value={localFollowUpDate || ''}
                onChange={e => {
                  setLocalFollowUpDate(e.target.value || null)
                  setFollowUpSaved(false)
                }}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="flex gap-3 sm:items-end sm:pb-1">
              {localFollowUpDate && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setLocalFollowUpDate(null)
                    setFollowUpSaved(false)
                  }}
                >
                  Clear
                </Button>
              )}
              <Button
                variant="primary"
                onClick={handleSaveFollowUp}
                disabled={
                  isUpdatingFollowUp ||
                  localFollowUpDate === (lead.followUpDate || null)
                }
                className="gap-2"
              >
                {followUpSaved ? 'Saved!' : 'Save'}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Remarks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-6"
        >
          <h2 className="text-xl font-bold text-[#1C1E1A] mb-4">Remarks</h2>
          <div className="space-y-3">
            <Textarea
              value={localRemarks}
              onChange={e => {
                setLocalRemarks(e.target.value)
                setRemarksSaved(false)
              }}
              placeholder="Add notes or remarks about this lead"
              rows={5}
            />
            <Button
              variant="primary"
              onClick={handleSaveRemarks}
              disabled={
                isUpdatingRemarks ||
                localRemarks.trim() === (lead.remarks || '')
              }
              className="gap-2"
            >
              {remarksSaved ? 'Saved!' : 'Save Remarks'}
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={showDeleteConfirm}
        title="Delete Lead"
        description="Are you sure you want to delete this lead? This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={handleDelete}
        onClose={() => setShowDeleteConfirm(false)}
      />

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}
