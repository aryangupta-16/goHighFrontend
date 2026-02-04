'use client'

import posthog from 'posthog-js'
import { PostHogProvider } from 'posthog-js/react'
import { ReactNode, useEffect } from 'react'

export function PostHogWrapper({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Only initialize in browser and if API key exists
    if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
      try {
        posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
          api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
          // autocapture: false,
          // Opt out by default, user can enable in preferences
          opt_out_capturing_by_default: true,
          // Session recording
          session_recording: {
            recordCrossOriginIframes: false,
          },
          // Enable debug mode in development
          debug: process.env.NODE_ENV === 'development',
        })
      } catch (error) {
        console.warn('PostHog initialization failed:', error)
      }
    }
  }, [])

  return (
    <PostHogProvider client={posthog}>
      {children}
    </PostHogProvider>
  )
}
