'use client'

import {
  TrekOperatorForm,
  TrekOperatorFormData,
} from '@/app/operator/onboarding/TrekOperatorForm'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboardOperator } from '@/app/lib/hooks/operators/useOperators'
import { useUIStore } from '@/app/lib/store'

export default function TrekOperatorOnboardingPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const onboardOperator = useOnboardOperator()
  const addToast = useUIStore(state => state.addToast)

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
