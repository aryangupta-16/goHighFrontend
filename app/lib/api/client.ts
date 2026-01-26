import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'

// API Base URL - can be environment specific
// Note: Backend does NOT use /api prefix, routes are directly at root
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
})

// Request interceptor - Add auth token to requests
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => {
    return Promise.reject(error)
  },
)

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
  response => {
    return response
  },
  (error: AxiosError) => {
    // Log API errors for debugging
    if (error.config) {
      console.error(`API Error: ${error.config.method?.toUpperCase()} ${error.config.url}`, {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      })
    }

    // Handle different error cases
    if (error.response) {
      const status = error.response.status

      // Unauthorized - clear auth and redirect to login
      if (status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user_data')
          // Only redirect if not already on auth pages
          if (!window.location.pathname.startsWith('/auth')) {
            window.location.href = '/auth/login'
          }
        }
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
