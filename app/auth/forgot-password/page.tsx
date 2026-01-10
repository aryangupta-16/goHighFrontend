'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Input } from '@/app/components/ui/Input';
import { Button } from '@/app/components/ui/Button';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="space-y-6 text-center">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>

        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
            Check your email
          </h2>
          <p className="text-[#6B7280]">
            We've sent password reset instructions to
          </p>
          <p className="text-[#1C1E1A] font-semibold mt-1">
            {email}
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-[#F7F8F5] rounded-xl p-4 text-left">
          <p className="text-sm text-[#6B7280] mb-2">
            Click the link in the email to reset your password. The link will expire in 1 hour.
          </p>
          <p className="text-sm text-[#6B7280]">
            Didn't receive the email? Check your spam folder or try again.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            variant="outline"
            fullWidth
            onClick={() => setIsSubmitted(false)}
          >
            Try another email
          </Button>
          
          <Link
            href="/auth/login"
            className="block text-sm text-[#2F6F4E] hover:text-[#265940] font-semibold"
          >
            Back to login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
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
              d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            />
          </svg>
        </div>
      </div>

      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Reset your password
        </h2>
        <p className="text-[#6B7280]">
          Enter your email and we'll send you instructions
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
          Send reset link
        </Button>
      </form>

      {/* Back to login */}
      <div className="text-center">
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
