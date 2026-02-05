'use client'

import { useOperatorProfile } from '@/app/lib/hooks/operators/useOperators'
import HourglassEmptyRoundedIcon from '@mui/icons-material/HourglassEmptyRounded'
import EditIcon from '@mui/icons-material/Edit'
import { Button } from '@/app/components/ui/Button'
import { useRouter } from 'next/navigation'

interface OperatorOnboardingGuardProps {
  children: React.ReactNode
}

/**
 * OperatorOnboardingGuard - Shows appropriate UI based on operator verification status
 * - Not onboarded: Show "Complete Onboarding" UI
 * - Pending: Show "Waiting for Admin Approval" UI
 * - Approved: Show dashboard/children
 */
export function OperatorOnboardingGuard({
  children,
}: OperatorOnboardingGuardProps) {
  const router = useRouter()
  const { data: profile, isLoading } = useOperatorProfile()

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading...</p>
        </div>
      </div>
    )
  }

  // No onboarding completed
  if (!profile?.operatorId) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
            <EditIcon className="text-blue-600" sx={{ fontSize: 32 }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1C1E1A] mb-2">Complete Your Onboarding</h1>
            <p className="text-sm text-[#6B7280]">
              Please complete your operator profile to get started
            </p>
          </div>
          <Button 
            variant="primary" 
            fullWidth
            onClick={() => router.push('/operator/onboarding')}
          >
            Complete Onboarding
          </Button>
        </div>
      </div>
    )
  }

  // Pending admin approval
  if (profile.status === 'pending') {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
            <HourglassEmptyRoundedIcon className="text-amber-600 animate-pulse" sx={{ fontSize: 32 }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1C1E1A] mb-2">Waiting for Admin Approval</h1>
            <p className="text-sm text-[#6B7280]">
              Your onboarding has been submitted. Our team is reviewing your application. Expected time: 3-5 business days.
            </p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-left">
            <p className="text-xs text-[#6B7280]">
              <strong>What happens next:</strong> We'll verify your documents and send you an email once approved.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Rejected
  if (profile.status === 'rejected') {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <EditIcon className="text-red-600" sx={{ fontSize: 32 }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1C1E1A] mb-2">Verification Rejected</h1>
            <p className="text-sm text-[#6B7280]">
              Your application was rejected. Please contact support for details or resubmit.
            </p>
          </div>
          <Button 
            variant="outline" 
            fullWidth
            onClick={() => window.location.href = 'mailto:support@gokredo.com'}
          >
            Contact Support
          </Button>
        </div>
      </div>
    )
  }

  // Suspended
  if (profile.status === 'suspended') {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
            <EditIcon className="text-gray-600" sx={{ fontSize: 32 }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1C1E1A] mb-2">Account Suspended</h1>
            <p className="text-sm text-[#6B7280]">
              Your account has been suspended. Please contact support for assistance.
            </p>
          </div>
          <Button 
            variant="outline" 
            fullWidth
            onClick={() => window.location.href = 'mailto:support@gokredo.com'}
          >
            Contact Support
          </Button>
        </div>
      </div>
    )
  }

  // Approved - render children
  return <>{children}</>
}

