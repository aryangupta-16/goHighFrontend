'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/app/components/ui/Button';

export default function VerifyEmailPage() {
  const [email] = useState('user@example.com'); // This would come from signup flow
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const handleResend = async () => {
    setIsResending(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsResending(false);
    setResendSuccess(true);
    setTimeout(() => setResendSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 text-center">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 bg-[#2F6F4E]/10 rounded-full flex items-center justify-center">
          <svg
            className="w-10 h-10 text-[#2F6F4E]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
      </div>

      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Verify your email
        </h2>
        <p className="text-[#6B7280]">
          We've sent a verification link to
        </p>
        <p className="text-[#1C1E1A] font-semibold mt-1">
          {email}
        </p>
      </div>

      {/* Instructions */}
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
            Return here and sign in to your account
          </p>
        </div>
      </div>

      {/* Resend button */}
      <div className="space-y-3 pt-2">
        {resendSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-green-800">
            ✓ Verification email sent successfully
          </div>
        )}
        
        <Button
          variant="outline"
          fullWidth
          onClick={handleResend}
          isLoading={isResending}
        >
          Resend verification email
        </Button>
      </div>

      {/* Back to login */}
      <div className="pt-4 border-t border-gray-200">
        <Link
          href="/auth/login"
          className="text-sm text-[#2F6F4E] hover:text-[#265940] font-semibold inline-flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to login
        </Link>
      </div>
    </div>
  );
}
