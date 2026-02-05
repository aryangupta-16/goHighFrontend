'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/app/components/ui/Button'
import { useOperatorProfile } from '@/app/lib/hooks/operators/useOperators'
import HourglassEmptyRoundedIcon from '@mui/icons-material/HourglassEmptyRounded'
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'

export default function VerificationPendingPage() {
  const router = useRouter()
  const { data: profile, isLoading } = useOperatorProfile()

  // Redirect if not onboarded or if approved
  useEffect(() => {
    if (!isLoading && profile) {
      if (!profile.operatorId) {
        router.push('/operator/onboarding')
      } else if (profile.status === 'approved') {
        router.push('/operator/dashboard')
      }
    }
  }, [profile, isLoading, router])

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

  // Don't render if redirecting
  if (profile && (!profile.operatorId || profile.status === 'approved')) {
    return null
  }
  return (
    <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center space-y-8">
          {/* Status Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-[#2F6F4E] to-[#265940] rounded-full flex items-center justify-center shadow-xl">
                <HourglassEmptyRoundedIcon
                  sx={{ fontSize: 48 }}
                  className="text-white animate-pulse"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#F7F8F5] border-4 border-white rounded-full p-2">
                <CheckCircleOutlineRoundedIcon
                  sx={{ fontSize: 32 }}
                  className="text-[#2F6F4E]"
                />
              </div>
            </div>
          </div>

          {/* Main Message */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1C1E1A]">
              Verification Pending
            </h1>
            <p className="text-xl text-[#6B7280]">
              Your registration has been received successfully!
            </p>
          </div>

          {/* Details Box */}
          <div className="bg-[#F7F8F5] border-2 border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircleOutlineRoundedIcon
                  className="text-[#2F6F4E]"
                  sx={{ fontSize: 24 }}
                />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-[#1C1E1A] mb-1">
                  Documents Received
                </h3>
                <p className="text-sm text-[#6B7280]">
                  All your documents and information have been securely uploaded
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MailOutlineRoundedIcon
                  className="text-[#2F6F4E]"
                  sx={{ fontSize: 24 }}
                />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-[#1C1E1A] mb-1">
                  Verification in Progress
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Our team is reviewing your application and documents
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <HourglassEmptyRoundedIcon
                  className="text-[#2F6F4E]"
                  sx={{ fontSize: 24 }}
                />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-[#1C1E1A] mb-1">
                  We&apos;ll Contact You Soon
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Expect to hear from us within 3-5 business days via email or
                  phone
                </p>
              </div>
            </div>
          </div>

          {/* What to Expect */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-left">
            <h3 className="font-semibold text-[#1C1E1A] mb-3">
              What to expect:
            </h3>
            <ul className="space-y-2 text-sm text-[#6B7280]">
              <li className="flex items-start gap-3">
                <span className="text-[#2F6F4E] font-bold">•</span>
                <span>
                  A confirmation email will be sent to your registered email
                  address
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#2F6F4E] font-bold">•</span>
                <span>
                  Our team may contact you for additional information if needed
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#2F6F4E] font-bold">•</span>
                <span>
                  Once verified, you&apos;ll receive login credentials to manage
                  your treks
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#2F6F4E] font-bold">•</span>
                <span>
                  Keep an eye on your inbox and spam folder for updates
                </span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/" className="flex-1">
              <Button variant="primary" fullWidth>
                Go to Home
              </Button>
            </Link>
            <Button 
              variant="outline" 
              fullWidth
              onClick={() => router.push('/operator/dashboard')}
            >
              View Dashboard
            </Button>
          </div>

          {/* Support Note */}
          <div className="border-t border-[#E5E7EB] pt-6">
            <p className="text-sm text-[#6B7280]">
              Have any questions?{' '}
              <a
                href="mailto:support@gokredo.com"
                className="text-[#2F6F4E] font-semibold hover:underline"
              >
                Contact our support team
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
