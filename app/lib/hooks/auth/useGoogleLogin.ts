import { useRouter } from 'next/navigation'
import { useCallback } from 'react'

/**
 * Hook for handling Google OAuth login flow
 */
export function useGoogleLogin() {
  const router = useRouter()

  const initiateGoogleLogin = useCallback(() => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
      window.location.href = `${apiUrl}/auth/google`
    } catch (error) {
      console.error('Failed to initiate Google login:', error)
      throw error
    }
  }, [router])

  return {
    initiateGoogleLogin,
  }
}
