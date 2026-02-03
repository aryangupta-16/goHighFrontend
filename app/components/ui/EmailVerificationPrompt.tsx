'use client'

import React, { useState } from 'react'
import { Button } from './Button'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import { useResendVerificationEmail } from '@/app/lib/hooks'
import { useUIStore } from '@/app/lib/store'

interface EmailVerificationPromptProps {
  email: string
  onResendSuccess?: () => void
}

export function EmailVerificationPrompt({
  email,
  onResendSuccess,
}: EmailVerificationPromptProps) {
  const [showResend, setShowResend] = useState(false)
  const { mutate: resend, isPending } = useResendVerificationEmail()
  const addToast = useUIStore(state => state.addToast)

  const handleResend = () => {
    resend(email, {
      onSuccess: () => {
        addToast({
          message: 'Verification email sent successfully!',
          variant: 'success',
        })
        setShowResend(false)
        onResendSuccess?.()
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
    <div className="rounded-lg border border-[#FCD34D] bg-[#FFFBEB] p-4">
      <div className="flex items-start gap-3">
        <MailOutlineIcon className="w-5 h-5 text-[#D97706] mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="font-semibold text-[#1C1E1A] mb-1">
            Verify your email
          </h3>
          <p className="text-sm text-[#6B7280] mb-3">
            Check your inbox for a verification link. This helps us keep your
            account secure.
          </p>
          <Button
            variant="outline"
            onClick={() => setShowResend(!showResend)}
          >
            {showResend ? 'Cancel' : 'Resend verification email'}
          </Button>
        </div>
      </div>

      {showResend && (
        <div className="mt-4 pt-4 border-t border-[#FCD34D]">
          <p className="text-sm text-[#6B7280] mb-3">
            Click below to resend the verification email to {email}
          </p>
          <Button
            variant="primary"
            onClick={handleResend}
            isLoading={isPending}
            fullWidth
          >
            Resend email
          </Button>
        </div>
      )}
    </div>
  )
}
