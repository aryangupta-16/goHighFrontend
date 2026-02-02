'use client'

import {
  TrekOperatorForm,
  TrekOperatorFormData,
} from '@/app/operator/onboarding/TrekOperatorForm'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboardOperator, useOperatorProfile } from '@/app/lib/hooks/operators/useOperators'
import { useUIStore } from '@/app/lib/store'
import { useAuthStore } from '@/app/lib/store'
import { EmailVerificationPrompt } from '@/app/components/ui/EmailVerificationPrompt'

export default function TrekOperatorOnboardingPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { user, _hasHydrated } = useAuthStore()
  const onboardOperator = useOnboardOperator()
  const addToast = useUIStore(state => state.addToast)
  const { data: profile, isLoading: isLoadingProfile } = useOperatorProfile()

  // Check email verification
  useEffect(() => {
    if (_hasHydrated && user && !user.emailVerified) {
      addToast({
        message: 'Please verify your email before onboarding',
        variant: 'warning',
      })
      router.push(`/auth/verify-email?email=${encodeURIComponent(user.email)}`)
    }
  }, [user, _hasHydrated, router, addToast])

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

  // Show loading while checking authentication and profile
  if (!_hasHydrated || isLoadingProfile) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading...</p>
        </div>
      </div>
    )
  }

  // Show email verification prompt if not verified
  if (user && !user.emailVerified) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#1C1E1A] mb-2">
              Trek Operator Onboarding
            </h1>
            <p className="text-lg text-[#6B7280]">
              Complete your registration to start managing treks on GoHigh
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <EmailVerificationPrompt email={user.email} />
          </div>
        </div>
      </div>
    )
  }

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
