'use client'

import { useAuthStore, useUIStore } from '@/app/lib/store'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function GoogleCallbackPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isProcessing, setIsProcessing] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const addToast = useUIStore(state => state.addToast)
  const setAuth = useAuthStore(state => state.setAuth)

  useEffect(() => {
    const processCallback = async () => {
      try {
        // Get the authorization code or error from URL params
        const code = searchParams.get('code')
        const errorParam = searchParams.get('error')
        const errorDescription = searchParams.get('error_description')

        if (errorParam) {
          const message = errorDescription || errorParam
          setError(message)
          addToast({
            message: `Google login failed: ${message}`,
            variant: 'error',
          })
          // Redirect to login after 2 seconds
          setTimeout(() => {
            router.push('/auth/login')
          }, 2000)
          return
        }

        if (!code) {
          const message = 'No authorization code received from Google'
          setError(message)
          addToast({
            message,
            variant: 'error',
          })
          setTimeout(() => {
            router.push('/auth/login')
          }, 2000)
          return
        }

        // Backend returns complete auth response with user data and token
        const token = searchParams.get('token')
        const userId = searchParams.get('userId')
        const userEmail = searchParams.get('email')
        const userName = searchParams.get('name')
        const userRole = searchParams.get('role') as
          | 'traveller'
          | 'operator'
          | 'admin'
        const userAvatar = searchParams.get('avatar')

        if (token && userId && userEmail && userName && userRole) {
          // Set the auth state with user data and token
          const user = {
            id: userId,
            email: userEmail,
            name: userName,
            role: userRole,
            emailVerified: true, // Google OAuth always verifies email
            ...(userAvatar && { avatar: userAvatar }),
          }

          setAuth(user, token)
          addToast({
            message: `Welcome, ${userName}!`,
            variant: 'success',
          })

          // Redirect based on role
          if (userRole === 'admin') {
            router.push('/admin')
          } else if (userRole === 'operator') {
            // Check if operator has completed onboarding
            try {
              const { operatorService } = await import('@/app/lib/api/services')
              const profile = await operatorService.getProfile()

              if (!profile.operatorId) {
                router.push('/operator/onboarding')
              } else {
                router.push('/operator/dashboard')
              }
            } catch (error) {
              router.push('/operator/onboarding')
            }
          } else {
            router.push('/')
          }
        } else {
          // Missing required user data
          const message = 'Incomplete user data from OAuth provider'
          setError(message)
          addToast({
            message,
            variant: 'error',
          })
          setTimeout(() => {
            router.push('/auth/login')
          }, 2000)
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'An error occurred'
        setError(message)
        addToast({
          message: `Error processing login: ${message}`,
          variant: 'error',
        })
        setTimeout(() => {
          router.push('/auth/login')
        }, 2000)
      } finally {
        setIsProcessing(false)
      }
    }

    processCallback()
  }, [searchParams, router, addToast, setAuth])

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-red-600">Login Failed</h2>
          <p className="text-[#6B7280]">{error}</p>
          <p className="text-sm text-[#6B7280]">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  if (isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#E5E7EB] border-t-[#2F6F4E] rounded-full animate-spin mx-auto" />
          <p className="text-[#6B7280]">Completing your Google login...</p>
        </div>
      </div>
    )
  }

  return null
}
