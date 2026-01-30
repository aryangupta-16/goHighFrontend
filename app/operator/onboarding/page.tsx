'use client'

import {
  TrekOperatorForm,
  TrekOperatorFormData,
} from '@/app/operator/onboarding/TrekOperatorForm'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboardOperator, useOperatorProfile } from '@/app/lib/hooks/operators/useOperators'
import { useUIStore } from '@/app/lib/store'

export default function TrekOperatorOnboardingPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const onboardOperator = useOnboardOperator()
  const addToast = useUIStore(state => state.addToast)
  const { data: profile, isLoading: isLoadingProfile } = useOperatorProfile()

  // Redirect if already onboarded
  useEffect(() => {
    if (!isLoadingProfile && profile?.operatorId) {
      // If already onboarded, redirect based on status
      if (profile.status === 'pending') {
        router.push('/operator/onboarding/pending')
      } else if (profile.status === 'approved') {
        router.push('/operator/dashboard')
      }
    }
  }, [profile, isLoadingProfile, router])

  const handleFormSubmit = async (formData: TrekOperatorFormData) => {
    setIsLoading(true)
    try {
      // Prepare onboarding data matching OnboardOperatorDto
      const onboardingData = {
        operatorName: formData.agencyName,
        operatingRegion: formData.operatingRegion,
        primaryPoc: formData.primaryPOC,
        email: formData.contactEmail,
        bankAccountNumber: formData.accountNumber,
        bankIfscCode: formData.ifscNumber,
        accountHolder: formData.accountHolder,
        website: formData.website || undefined,
        instagram: formData.instagram || undefined,
        phoneNumbers: formData.phoneNumbers && formData.phoneNumbers.length > 0 ? formData.phoneNumbers : undefined,
        // Note: File uploads will be added in future iteration when backend supports multipart
      }

      await onboardOperator.mutateAsync(onboardingData)

      addToast({
        message: 'Onboarding application submitted successfully!',
        variant: 'success',
      })
      router.push('/operator/onboarding/pending')
    } catch (error: any) {
      console.error('Error submitting form:', error)
      addToast({
        message:
          error.response?.data?.message ||
          'Failed to submit onboarding application',
        variant: 'error',
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Show loading while checking profile
  if (isLoadingProfile) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't render form if already onboarded (will redirect)
  if (profile?.operatorId) {
    return null
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#1C1E1A] mb-2">
            Trek Operator Onboarding
          </h1>
          <p className="text-lg text-[#6B7280]">
            Complete your registration to start managing treks on GoHigh
          </p>
        </div>

        {/* Form Component */}
        <TrekOperatorForm onSubmit={handleFormSubmit} isLoading={isLoading} />
      </div>
    </div>
  )
}
