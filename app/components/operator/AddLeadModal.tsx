'use client'

import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { Textarea } from '@/app/components/ui/Textarea'
import type { CreateLeadDto, LeadSource } from '@/app/lib/api/types'
import { useCreateLead, useTreks } from '@/app/lib/hooks'
import { Close } from '@mui/icons-material'
import { Box, Modal } from '@mui/material'
import { useState } from 'react'
import { LEAD_SOURCE_OPTIONS_NO_ALL } from './leads/constants'

interface AddLeadModalProps {
  open: boolean
  onClose: () => void
  onSuccess?: () => void
}

export function AddLeadModal({ open, onClose, onSuccess }: AddLeadModalProps) {
  const [formData, setFormData] = useState<CreateLeadDto>({
    name: '',
    phone: '',
    email: '',
    trekId: undefined,
    source: 'CALL',
    remarks: '',
    followUpDate: undefined,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const { mutate: createLead, isPending } = useCreateLead()
  const { data: treks = [] } = useTreks()

  const trekOptions = [
    { value: '', label: 'None' },
    ...treks.map(trek => ({
      value: trek.id,
      label: trek.title,
    })),
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.source) newErrors.source = 'Source is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Clean up data
    const submitData: CreateLeadDto = {
      ...formData,
      email: formData.email?.trim() || undefined,
      trekId: formData.trekId || undefined,
      remarks: formData.remarks?.trim() || undefined,
      followUpDate: formData.followUpDate || undefined,
    }

    createLead(submitData, {
      onSuccess: () => {
        // Reset form
        setFormData({
          name: '',
          phone: '',
          email: '',
          trekId: undefined,
          source: 'CALL',
          remarks: '',
          followUpDate: undefined,
        })
        setErrors({})
        onSuccess?.()
        onClose()
      },
      onError: (error: unknown) => {
        console.error('Failed to create lead:', error)
        setErrors({ submit: 'Failed to create lead. Please try again.' })
      },
    })
  }

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#1C1E1A]">Add New Lead</h2>
          <button
            onClick={onClose}
            className="text-[#6B7280] hover:text-[#1C1E1A]"
          >
            <Close />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <Input
              label="Name *"
              value={formData.name}
              onChange={e =>
                setFormData(prev => ({ ...prev, name: e.target.value }))
              }
              placeholder="Enter lead name"
              error={errors.name}
            />
          </div>

          {/* Phone */}
          <div>
            <Input
              label="Phone *"
              value={formData.phone}
              onChange={e =>
                setFormData(prev => ({ ...prev, phone: e.target.value }))
              }
              placeholder="Enter phone number"
              error={errors.phone}
            />
          </div>

          {/* Email */}
          <div>
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={e =>
                setFormData(prev => ({ ...prev, email: e.target.value }))
              }
              placeholder="Enter email (optional)"
            />
          </div>

          {/* Trek */}
          <div>
            <Select
              label="Trek"
              value={formData.trekId || ''}
              onChange={value =>
                setFormData(prev => ({
                  ...prev,
                  trekId: value || undefined,
                }))
              }
              options={trekOptions}
            />
          </div>

          {/* Source */}
          <div>
            <Select
              label="Source *"
              value={formData.source}
              onChange={value =>
                setFormData(prev => ({
                  ...prev,
                  source: value as LeadSource,
                }))
              }
              options={LEAD_SOURCE_OPTIONS_NO_ALL}
              error={errors.source}
            />
          </div>

          {/* Remarks */}
          <div>
            <Textarea
              label="Remarks"
              value={formData.remarks}
              onChange={e =>
                setFormData(prev => ({ ...prev, remarks: e.target.value }))
              }
              placeholder="Add any notes or remarks"
              rows={3}
            />
          </div>

          {/* Follow-up Date */}
          <div>
            <Input
              label="Follow-up Date"
              type="date"
              value={formData.followUpDate || ''}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  followUpDate: e.target.value || undefined,
                }))
              }
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Error */}
          {errors.submit && (
            <div className="text-[#DC2626] text-sm">{errors.submit}</div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isPending}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isPending}
              className="flex-1"
            >
              {isPending ? 'Adding...' : 'Add Lead'}
            </Button>
          </div>
        </form>
      </Box>
    </Modal>
  )
}
