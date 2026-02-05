'use client'

import { Button } from '@/app/components/ui/Button'
import { Divider } from '@/app/components/ui/Divider'
import { Input } from '@/app/components/ui/Input'
import { OAuthButton } from '@/app/components/ui/OAuthButton'
import { useSignupOperator, useSignupTraveller } from '@/app/lib/hooks'
import { useUIStore } from '@/app/lib/store'
import {
  trackSignupAttempted,
  trackSignupSuccess,
} from '@/app/lib/utils/analytics'
import { zodResolver } from '@hookform/resolvers/zod'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { signupSchema, type SignupFormData } from '../validation'

type UserRole = 'traveller' | 'operator'

function SignupForm() {
  const searchParams = useSearchParams()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [role, setRole] = useState<UserRole | null>(null)

  const { mutate: signupTraveller, isPending: isTravellerPending } =
    useSignupTraveller()
  const { mutate: signupOperator, isPending: isOperatorPending } =
    useSignupOperator()
  const addToast = useUIStore(state => state.addToast)

  const isPending = isTravellerPending || isOperatorPending

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  useEffect(() => {
    const roleParam = searchParams.get('role')
    if (roleParam === 'operator' || roleParam === 'traveller') {
      setRole(roleParam)
    }
  }, [searchParams])

  const onSubmit = (data: SignupFormData) => {
    if (!role) {
      addToast({
        message: 'Please select your account type',
        variant: 'error',
      })
      return
    }

    trackSignupAttempted(data.email)

    const signupData = {
      name: data.name,
      email: data.email,
      password: data.password,
    }

    const onError = (error: any) => {
      addToast({
        message:
          error?.response?.data?.message || 'Signup failed. Please try again.',
        variant: 'error',
      })
    }

    const onSuccess = (response: any) => {
      trackSignupSuccess(response?.user?.id || '', data.email)
    }

    if (role === 'operator') {
      signupOperator(signupData, { onError, onSuccess })
    } else {
      signupTraveller(signupData, { onError, onSuccess })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
          Create an account
        </h2>
        <p className="text-[#6B7280]">
          {role
            ? `Sign up as ${role.charAt(0).toUpperCase() + role.slice(1)}`
            : 'Start your journey with gokredo today'}
        </p>
      </div>

      {!role ? (
        <>
          {/* Role selector */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-[#1C1E1A] text-center">
              I am ...
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Traveller', value: 'traveller' as const },
                { label: 'Operator', value: 'operator' as const },
              ].map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setRole(option.value)}
                  className="w-full rounded-lg border border-[#E5E7EB] px-6 py-4 text-sm font-semibold text-[#374151] hover:border-[#2F6F4E] hover:bg-[#F5FBF8] transition-all"
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Selected role badge */}
          <div className="flex items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[#E6F2EC] px-4 py-1.5 text-sm font-medium text-[#2F6F4E]">
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </span>
            <button
              type="button"
              onClick={() => setRole(null)}
              className="text-sm text-[#6B7280] hover:text-[#1C1E1A] font-medium"
            >
              Change
            </button>
          </div>

          {/* Google OAuth - Only for travellers */}
          {role === 'traveller' && (
            <>
              <OAuthButton provider="google" />
              <Divider text="OR" />
            </>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full name"
              type="text"
              placeholder="John Doe"
              error={errors.name?.message}
              {...register('name')}
            />

            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email')}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="At least 8 characters"
                error={errors.password?.message}
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[42px] text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <VisibilityOffOutlinedIcon sx={{ fontSize: 20 }} />
                ) : (
                  <VisibilityOutlinedIcon sx={{ fontSize: 20 }} />
                )}
              </button>
            </div>

            <div className="relative">
              <Input
                label="Confirm password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter password"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-[42px] text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? (
                  <VisibilityOffOutlinedIcon sx={{ fontSize: 20 }} />
                ) : (
                  <VisibilityOutlinedIcon sx={{ fontSize: 20 }} />
                )}
              </button>
            </div>

            {/* Terms checkbox */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                {...register('agreedToTerms')}
                className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#2F6F4E] focus:ring-[#2F6F4E]"
              />
              <label htmlFor="terms" className="text-sm text-[#6B7280]">
                I agree to the{' '}
                <Link
                  href="/terms"
                  className="text-[#2F6F4E] hover:text-[#265940] font-medium"
                >
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy"
                  className="text-[#2F6F4E] hover:text-[#265940] font-medium"
                >
                  Privacy Policy
                </Link>
              </label>
            </div>
            {errors.agreedToTerms && (
              <p className="text-sm text-red-600">
                {errors.agreedToTerms.message}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={isPending}
            >
              {isPending ? 'Creating account...' : 'Create account'}
            </Button>
          </form>

          {/* Sign in link */}
          <p className="text-center text-sm text-[#6B7280]">
            Already have an account?{' '}
            <Link
              href="/auth/login"
              className="text-[#2F6F4E] hover:text-[#265940] font-semibold"
            >
              Sign in
            </Link>
          </p>
        </>
      )}
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="text-center">Loading...</div>}>
      <SignupForm />
    </Suspense>
  )
}
