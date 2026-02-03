'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/app/components/ui/Button'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useVerifyEmail, useResendVerificationEmail } from '@/app/lib/hooks'
import { useUIStore } from '@/app/lib/store'

function VerifyEmailContent() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [token, setToken] = useState('')
  const [verificationStatus, setVerificationStatus] = useState<
    'idle' | 'verifying' | 'success' | 'error'
  >('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [showResend, setShowResend] = useState(false)

  const addToast = useUIStore(state => state.addToast)

  const { mutate: verifyEmail } = useVerifyEmail()
  const { mutate: resendEmail, isPending: isResending } =
    useResendVerificationEmail()

  // Read URL params from window (client-side only, no Suspense needed)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const urlToken = params.get('token')
    const urlEmail = params.get('email')

    if (urlToken) setToken(urlToken)
    if (urlEmail) setEmail(decodeURIComponent(urlEmail))
  }, [])

  // Auto-verify if token is in URL
  useEffect(() => {
    if (token) {
      setVerificationStatus('verifying')
      verifyEmail(token, {
        onSuccess: () => {
          setVerificationStatus('success')
          addToast({
            message: 'Email verified successfully!',
            variant: 'success',
          })
        },
        onError: (error: any) => {
          setVerificationStatus('error')
          setErrorMessage(
            error?.response?.data?.message ||
              'Failed to verify email. Please try again.',
          )
          setShowResend(true)
        },
      })
    }
  }, [token, verifyEmail, addToast])

  const handleResend = () => {
    if (!email) return
    resendEmail(email, {
      onSuccess: () => {
        addToast({
          message: 'Verification email sent! Check your inbox.',
          variant: 'success',
        })
        setShowResend(false)
      },
      onError: (error: any) => {
        addToast({
          message:
            error?.response?.data?.message ||
            'Failed to resend verification email',
          variant: 'error',
        })
      },
    })
  }

  return (
    <div className="space-y-6 text-center">
      {/* Success State */}
      {verificationStatus === 'success' && (
        <>
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircleIcon className="w-10 h-10 text-green-600" />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
              Email verified!
            </h2>
            <p className="text-[#6B7280]">
              Your email has been verified successfully.
            </p>
          </div>

          <p className="text-sm text-[#6B7280] mt-4">
            Redirecting you to your account...
          </p>
        </>
      )}

      {/* Error State */}
      {verificationStatus === 'error' && (
        <>
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
              <ErrorIcon className="w-10 h-10 text-red-600" />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
              Verification failed
            </h2>
            <p className="text-[#6B7280]">{errorMessage}</p>
          </div>

          {showResend && email && (
            <div className="bg-[#F7F8F5] rounded-xl p-6 space-y-4 mt-6">
              <p className="text-sm text-[#6B7280]">
                Request a new verification link
              </p>
              <Button
                variant="primary"
                fullWidth
                onClick={handleResend}
                isLoading={isResending}
              >
                Resend verification email
              </Button>
            </div>
          )}

          <Link
            href="/auth/login"
            className="text-sm text-[#2F6F4E] hover:text-[#265940] font-semibold inline-flex items-center gap-2"
          >
            <ArrowBackIcon className="w-4 h-4" />
            Back to login
          </Link>
        </>
      )}

      {/* Loading/Verifying State */}
      {verificationStatus === 'verifying' && (
        <>
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-[#2F6F4E]/10 rounded-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#2F6F4E] border-t-transparent"></div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
              Verifying your email
            </h2>
            <p className="text-[#6B7280]">Please wait a moment...</p>
          </div>
        </>
      )}

      {/* Idle State (No token in URL) */}
      {verificationStatus === 'idle' && (
        <>
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-[#2F6F4E]/10 rounded-full flex items-center justify-center">
              <MailOutlineIcon className="w-10 h-10 text-[#2F6F4E]" />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
              Verify your email
            </h2>
            <p className="text-[#6B7280]">We've sent a verification link to</p>
            {email && <p className="text-[#1C1E1A] font-semibold mt-1">{email}</p>}
          </div>

          <div className="bg-[#F7F8F5] rounded-xl p-4 space-y-2 text-left">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#2F6F4E] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                1
              </div>
              <p className="text-sm text-[#6B7280] pt-0.5">
                Check your email inbox and spam folder
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#2F6F4E] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                2
              </div>
              <p className="text-sm text-[#6B7280] pt-0.5">
                Click the verification link in the email
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#2F6F4E] text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                3
              </div>
              <p className="text-sm text-[#6B7280] pt-0.5">
                You'll be automatically redirected to your account
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowResend(!showResend)}
            >
              {showResend ? 'Cancel' : 'Resend verification email'}
            </Button>

            {showResend && email && (
              <Button
                variant="primary"
                fullWidth
                onClick={handleResend}
                isLoading={isResending}
              >
                Confirm resend
              </Button>
            )}
          </div>

          <div className="pt-4 border-t border-gray-200">
            <Link
              href="/auth/login"
              className="text-sm text-[#2F6F4E] hover:text-[#265940] font-semibold inline-flex items-center gap-2"
            >
              <ArrowBackIcon className="w-4 h-4" />
              Back to login
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

function VerifyEmailLoadingFallback() {
  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-[#2F6F4E]/10 rounded-full flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#2F6F4E] border-t-transparent"></div>
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">Loading</h2>
        <p className="text-[#6B7280]">Please wait...</p>
      </div>
    </div>
  )
}

export default function VerifyEmailPage() {
  return <VerifyEmailContent />
}
