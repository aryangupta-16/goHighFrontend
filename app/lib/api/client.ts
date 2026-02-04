import { isTokenExpiringSoon } from '@/app/lib/utils/token'
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'

// API Base URL - can be environment specific
// Note: Backend does NOT use /api prefix, routes are directly at root
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

// Track if we're currently refreshing the token
let isRefreshing = false
let refreshSubscribers: ((token: string) => void)[] = []

// Function to notify all subscribers when token is refreshed
const onTokenRefreshed = (newToken: string) => {
  refreshSubscribers.forEach(callback => callback(newToken))
  refreshSubscribers = []
}

// Function to add a callback to be executed when token is refreshed
const addRefreshSubscriber = (callback: (token: string) => void) => {
  refreshSubscribers.push(callback)
}

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
})

// Request interceptor - Add auth token to requests and proactively refresh if expiring soon
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Skip auth header for refresh endpoint to avoid circular dependency
    if (config.url === '/auth/refresh') {
      return config
    }

    // Get token from localStorage
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null

    if (token && config.headers) {
      // Proactively refresh if token is expiring soon (within 5 minutes)
      if (isTokenExpiringSoon(token) && !isRefreshing) {
        try {
          const newToken = await refreshAccessToken()
          if (newToken) {
            config.headers.Authorization = `Bearer ${newToken}`
            return config
          }
        } catch {
          // If proactive refresh fails, continue with current token
          // The 401 handler will deal with it
        }
      }
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => {
    return Promise.reject(error)
  },
)

/**
 * Attempt to refresh the access token using the refresh token cookie
 */
async function refreshAccessToken(): Promise<string | null> {
  if (typeof window === 'undefined') {
    return null
  }

  isRefreshing = true

  try {
    // Direct axios call to avoid interceptor recursion
    const response = await axios.post(
      `${API_BASE_URL}/auth/refresh`,
      {},
      { withCredentials: true },
    )

    const newToken = response.data.access_token
    if (newToken) {
      // Update token in localStorage
      localStorage.setItem('auth_token', newToken)

      // Update auth store if available
      try {
        const { useAuthStore } = await import('@/app/lib/store/auth.store')
        useAuthStore.getState().setToken(newToken)
      } catch {
        // Store might not be available, that's ok
      }

      // Notify all waiting requests
      onTokenRefreshed(newToken)

      return newToken
    }

    return null
  } catch (error) {
    // Refresh failed - clear auth and redirect to login
    localStorage.removeItem('auth_token')

    try {
      const { useAuthStore } = await import('@/app/lib/store/auth.store')
      useAuthStore.getState().clearAuth()
    } catch {
      // Store might not be available
    }

    refreshSubscribers = []
    return null
  } finally {
    isRefreshing = false
  }
}

// Response interceptor - Handle errors globally with token refresh
apiClient.interceptors.response.use(
  response => {
    return response
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean
    }

    // Log API errors for debugging
    if (error.config) {
      console.error(
        `API Error: ${error.config.method?.toUpperCase()} ${error.config.url}`,
        {
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
        },
      )
    }

    // Handle different error cases
    if (error.response) {
      const status = error.response.status

      // Unauthorized - attempt token refresh
      if (status === 401 && originalRequest && !originalRequest._retry) {
        // Don't retry refresh endpoint
        if (originalRequest.url === '/auth/refresh') {
          clearAuthAndRedirect()
          return Promise.reject(error)
        }

        originalRequest._retry = true

        // If already refreshing, wait for the new token
        if (isRefreshing) {
          return new Promise(resolve => {
            addRefreshSubscriber((newToken: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${newToken}`
              }
              resolve(apiClient(originalRequest))
            })
          })
        }

        // Attempt to refresh the token
        const newToken = await refreshAccessToken()
        if (newToken) {
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`
          }
          return apiClient(originalRequest)
        }

        // Refresh failed
        clearAuthAndRedirect()
        return Promise.reject(error)
      }

      // Forbidden
      if (status === 403) {
        if (
          typeof window !== 'undefined' &&
          !window.location.pathname.startsWith('/auth')
        ) {
          window.location.href = '/auth/unauthorized'
        }
      }

      // Server error (only log in production)
      if (status >= 500 && process.env.NODE_ENV === 'production') {
        console.error('Server error:', error.response.data)
      }
    } else if (error.request) {
      // Network error (silently fail in development, we have fallback mock data)
      if (process.env.NODE_ENV === 'production') {
        console.error('Network error:', error.message)
      }
    }

    return Promise.reject(error)
  },
)

/**
 * Clear auth state and redirect to login
 */
function clearAuthAndRedirect() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token')

    // Clear auth store
    import('@/app/lib/store/auth.store')
      .then(({ useAuthStore }) => {
        useAuthStore.getState().clearAuth()
      })
      .catch(() => {
        // Store might not be available
      })

    // Only redirect if not already on auth pages
    if (!window.location.pathname.startsWith('/auth')) {
      window.location.href = '/auth/login'
    }
  }
}

// Helper to get error message from API response
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as any
    return data?.message || error.message || 'An error occurred'
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'An unknown error occurred'
}
