'use client'

import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import { bookingService } from '@/app/lib/api/services/booking.service'
import { offeringService } from '@/app/lib/api/services/offering.service'
import type {
  CreateManualBookingDto,
  OfferingDateResponseDto,
  OfferingResponseDto,
} from '@/app/lib/api/types'
import { useUpdateLeadStatus } from '@/app/lib/hooks'
import { ArrowBack, CheckCircle } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'

interface FormErrors {
  offeringId?: string
  offeringDateId?: string
  travellerName?: string
  travellerEmail?: string
  travellerContact?: string
  emergencyContactName?: string
  emergencyContactNumber?: string
  headcount?: string
  amount?: string
}

export default function ManualBookingPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string>('')

  // Get lead data from URL params if converting from lead
  const leadId = searchParams.get('leadId') || undefined
  const leadName = searchParams.get('name') || ''
  const leadEmail = searchParams.get('email') || ''
  const leadPhone = searchParams.get('phone') || ''

  // Mutation for updating lead status
  const { mutate: updateLeadStatus } = useUpdateLeadStatus()

  // Data states
  const [offerings, setOfferings] = useState<OfferingResponseDto[]>([])
  const [offeringDates, setOfferingDates] = useState<OfferingDateResponseDto[]>(
    [],
  )
  const [loadingOfferings, setLoadingOfferings] = useState(true)
  const [loadingDates, setLoadingDates] = useState(false)

  // Form states - prefill with lead data if available
  const [formData, setFormData] = useState<CreateManualBookingDto>({
    offeringId: '',
    offeringDateId: '',
    travellerName: leadName,
    travellerEmail: leadEmail,
    travellerContact: leadPhone,
    emergencyContactName: '',
    emergencyContactNumber: '',
    headcount: 1,
    amount: 0,
  })
  const [errors, setErrors] = useState<FormErrors>({})

  // Load operator's offerings on mount
  useEffect(() => {
    const fetchOfferings = async () => {
      try {
        setLoadingOfferings(true)
        const data = await offeringService.getMyOfferings({ status: 'active' })
        setOfferings(data)
      } catch (error) {
        console.error('Failed to load offerings:', error)
        setSubmitError('Failed to load offerings. Please refresh the page.')
      } finally {
        setLoadingOfferings(false)
      }
    }

    fetchOfferings()
  }, [])

  // Load offering dates when offering is selected
  useEffect(() => {
    const fetchOfferingDates = async () => {
      if (!formData.offeringId) {
        setOfferingDates([])
        return
      }

      try {
        setLoadingDates(true)
        const dates = await offeringService.getOfferingDates(
          formData.offeringId,
        )
        // Filter for available dates only
        setOfferingDates(dates.filter(date => date.isAvailable))
      } catch (error) {
        console.error('Failed to load offering dates:', error)
        setOfferingDates([])
      } finally {
        setLoadingDates(false)
      }
    }

    fetchOfferingDates()
  }, [formData.offeringId])

  // Selected offering details
  const selectedOffering = useMemo(
    () => offerings.find(o => o.id === formData.offeringId),
    [offerings, formData.offeringId],
  )

  const selectedDate = useMemo(
    () => offeringDates.find(d => d.id === formData.offeringDateId),
    [offeringDates, formData.offeringDateId],
  )

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.offeringId) {
      newErrors.offeringId = 'Please select an offering'
    }

    if (!formData.travellerName.trim()) {
      newErrors.travellerName = 'Traveller name is required'
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.travellerEmail.trim()) {
      newErrors.travellerEmail = 'Email is required'
    } else if (!emailRegex.test(formData.travellerEmail)) {
      newErrors.travellerEmail = 'Please enter a valid email address'
    }

    const phoneRegex = /^\+?[\d\s-()]+$/
    if (!formData.travellerContact.trim()) {
      newErrors.travellerContact = 'Contact number is required'
    } else if (!phoneRegex.test(formData.travellerContact)) {
      newErrors.travellerContact = 'Please enter a valid contact number'
    }

    if (formData.headcount < 1) {
      newErrors.headcount = 'Headcount must be at least 1'
    }

    if (formData.amount <= 0) {
      newErrors.amount = 'Amount must be greater than 0'
    }

    if (
      selectedOffering &&
      formData.headcount > selectedOffering.groupSizeMax
    ) {
      newErrors.headcount = `Maximum group size is ${selectedOffering.groupSizeMax}`
    }

    if (selectedDate && formData.headcount > selectedDate.availableSeats) {
      newErrors.headcount = `Only ${selectedDate.availableSeats} seats available`
    }

    if (
      formData.emergencyContactNumber &&
      !phoneRegex.test(formData.emergencyContactNumber)
    ) {
      newErrors.emergencyContactNumber = 'Please enter a valid contact number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')

    if (!validateForm()) {
      return
    }

    try {
      setIsSubmitting(true)

      // Prepare data - only send offeringDateId if selected
      const bookingData: CreateManualBookingDto = {
        offeringId: formData.offeringId,
        travellerName: formData.travellerName.trim(),
        travellerEmail: formData.travellerEmail.trim(),
        travellerContact: formData.travellerContact.trim(),
        headcount: formData.headcount,
        amount: formData.amount,
      }

      if (formData.offeringDateId) {
        bookingData.offeringDateId = formData.offeringDateId
      }

      if (formData.emergencyContactName?.trim()) {
        bookingData.emergencyContactName = formData.emergencyContactName.trim()
      }

      if (formData.emergencyContactNumber?.trim()) {
        bookingData.emergencyContactNumber =
          formData.emergencyContactNumber.trim()
      }

      await bookingService.createManualBooking(bookingData)

      // Update lead status to 'booked' if this booking was created from a lead
      if (leadId) {
        updateLeadStatus(
          { id: leadId, data: { status: 'BOOKED' } },
          {
            onError: error => {
              console.error('Failed to update lead status:', error)
              // Don't fail the whole operation if lead status update fails
            },
          },
        )
      }

      // Show success state
      setShowSuccess(true)

      // Redirect after a brief moment
      setTimeout(() => {
        router.push('/operator/bookings')
      }, 2000)
    } catch (error) {
      console.error('Failed to create manual booking:', error)
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Failed to create booking. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (
    field: keyof CreateManualBookingDto,
    value: string | number,
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error for this field
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] to-white flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <CheckCircle className="w-20 h-20 text-[#2F6F4E] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-2">
            Booking Created Successfully!
          </h2>
          <p className="text-[#6B7280]">Redirecting to bookings page...</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="mb-4 text-[#2F6F4E] hover:bg-[#2F6F4E]/10"
          >
            <ArrowBack className="mr-2 h-4 w-4" />
            Back to Bookings
          </Button>

          <div>
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              External Booking
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              Create Manual Booking
            </h1>
            <p className="text-[#6B7280] mt-2">
              Create a booking for travellers who are not part of the platform.
            </p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-6 sm:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Offering Selection */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#1C1E1A] mb-4">
                  Offering Details
                </h3>
              </div>

              <Select
                label="Select Offering"
                value={formData.offeringId}
                onChange={value => {
                  handleInputChange('offeringId', value)
                  // Reset date when offering changes
                  setFormData(prev => ({ ...prev, offeringDateId: '' }))
                }}
                options={[
                  {
                    value: '',
                    label: loadingOfferings
                      ? 'Loading offerings...'
                      : 'Choose an offering',
                  },
                  ...offerings.map(offering => ({
                    value: offering.id,
                    label: `${offering.trekTitle} - ₹${offering.price.toLocaleString()} (${offering.trekLocation})`,
                  })),
                ]}
                error={errors.offeringId}
                disabled={loadingOfferings}
                required
              />

              {selectedOffering && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-[#F7F8F5] rounded-xl p-4 space-y-2 text-sm"
                >
                  <p>
                    <span className="font-semibold text-[#1C1E1A]">Price:</span>{' '}
                    ₹{selectedOffering.price.toLocaleString()}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1C1E1A]">
                      Group Size:
                    </span>{' '}
                    {selectedOffering.groupSizeMin} -{' '}
                    {selectedOffering.groupSizeMax} people
                  </p>
                  <p>
                    <span className="font-semibold text-[#1C1E1A]">
                      Difficulty:
                    </span>{' '}
                    {selectedOffering.trekDifficulty}
                  </p>
                </motion.div>
              )}

              {formData.offeringId && (
                <Select
                  label="Departure Date (Optional)"
                  value={formData.offeringDateId}
                  onChange={value => handleInputChange('offeringDateId', value)}
                  options={[
                    {
                      value: '',
                      label: loadingDates
                        ? 'Loading dates...'
                        : 'No specific date',
                    },
                    ...offeringDates.map(date => ({
                      value: date.id,
                      label: `${new Date(date.departureDate).toLocaleDateString(
                        'en-US',
                        {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        },
                      )} - ${date.availableSeats} seats available`,
                    })),
                  ]}
                  error={errors.offeringDateId}
                  disabled={loadingDates}
                />
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-[#E5E7EB]" />

            {/* Traveller Information */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Traveller Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Traveller Name"
                  value={formData.travellerName}
                  onChange={e =>
                    handleInputChange('travellerName', e.target.value)
                  }
                  error={errors.travellerName}
                  placeholder="John Doe"
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  value={formData.travellerEmail}
                  onChange={e =>
                    handleInputChange('travellerEmail', e.target.value)
                  }
                  error={errors.travellerEmail}
                  placeholder="john@example.com"
                  required
                />

                <Input
                  label="Contact Number"
                  type="tel"
                  value={formData.travellerContact}
                  onChange={e =>
                    handleInputChange('travellerContact', e.target.value)
                  }
                  error={errors.travellerContact}
                  placeholder="+91 98765 43210"
                  required
                />

                <Input
                  label="Number of People"
                  type="number"
                  min={1}
                  max={selectedOffering?.groupSizeMax || 50}
                  value={formData.headcount}
                  onChange={e =>
                    handleInputChange(
                      'headcount',
                      parseInt(e.target.value) || 1,
                    )
                  }
                  error={errors.headcount}
                  required
                />

                <Input
                  label="Total Amount (₹)"
                  type="text"
                  value={formData.amount || ''}
                  onChange={e => {
                    const value = e.target.value.replace(/[^0-9]/g, '')
                    handleInputChange('amount', value ? parseInt(value) : 0)
                  }}
                  error={errors.amount}
                  placeholder="Enter booking amount"
                  required
                />
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-[#E5E7EB]" />

            {/* Emergency Contact */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Emergency Contact (Optional)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Emergency Contact Name"
                  value={formData.emergencyContactName}
                  onChange={e =>
                    handleInputChange('emergencyContactName', e.target.value)
                  }
                  error={errors.emergencyContactName}
                  placeholder="Jane Doe"
                />

                <Input
                  label="Emergency Contact Number"
                  type="tel"
                  value={formData.emergencyContactNumber}
                  onChange={e =>
                    handleInputChange('emergencyContactNumber', e.target.value)
                  }
                  error={errors.emergencyContactNumber}
                  placeholder="+91 98765 43211"
                />
              </div>
            </div>

            {/* Error Message */}
            {submitError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-red-50 border border-red-200 rounded-xl p-4"
              >
                <p className="text-sm text-red-600">{submitError}</p>
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || loadingOfferings}
                className="w-full sm:flex-1"
              >
                {isSubmitting ? 'Creating Booking...' : 'Create Booking'}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
