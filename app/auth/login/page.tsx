'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/app/components/ui/Input'
import { Button } from '@/app/components/ui/Button'
import { OAuthButton } from '@/app/components/ui/OAuthButton'
import { Divider } from '@/app/components/ui/Divider'
import { useSignin } from '@/app/lib/hooks'
import { useUIStore } from '@/app/lib/store'
import { signinSchema, type SigninFormData } from '../validation'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import { trackLoginAttempted, trackLoginSuccess } from '@/app/lib/utils/analytics'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const { mutate: signin, isPending } = useSignin()
  const addToast = useUIStore(state => state.addToast)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
  })

  const onSubmit = (data: SigninFormData) => {
    trackLoginAttempted(data.email)
    
    signin(data, {
      onSuccess: (response: any) => {
        trackLoginSuccess(response?.user?.id || '', data.email)
      },
      onError: (error: any) => {
        addToast({
          message:
            error?.response?.data?.message || 'Invalid email or password',
          variant: 'error',
        })
      },
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">Welcome back</h2>
        <p className="text-[#6B7280]">Sign in to continue your journey</p>
      </div>

      {/* Google OAuth */}
      <OAuthButton provider="google" />

      <Divider text="OR" />

      {/* Email/Password Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-[#1C1E1A]">
              Password
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-sm text-[#2F6F4E] hover:text-[#265940] font-medium"
            >
              Forgot?
            </Link>
          </div>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              error={errors.password?.message}
              className="pr-12"
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#1C1E1A]"
            >
              {showPassword ? (
                <VisibilityOffOutlinedIcon className="w-5 h-5" />
              ) : (
                <VisibilityOutlinedIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <Button type="submit" variant="primary" fullWidth disabled={isPending}>
          {isPending ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      {/* Sign up link */}
      <p className="text-center text-sm text-[#6B7280]">
        Don't have an account?{' '}
        <Link
          href="/auth/signup"
          className="text-[#2F6F4E] hover:text-[#265940] font-semibold"
        >
          Sign up
        </Link>
      </p>
    </div>
  )
}
