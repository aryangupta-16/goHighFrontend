import type {
  AuthResponseDto,
  ChangePasswordDto,
  LogoutResponseDto,
  SigninDto,
  SignupDto,
  UserProfileDto,
} from '@/app/lib/api/types'
import type {
  ResendVerificationDto,
  ResendVerificationResponseDto,
  VerifyEmailDto,
  VerifyEmailResponseDto,
} from '@/app/lib/api/types/email-verification'
import { apiClient } from '../client'

export const authService = {
  // Signup as traveller
  signupTraveller: async (data: SignupDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>(
      '/auth/signup-traveller',
      data,
    )
    return response.data
  },

  // Signup as operator
  signupOperator: async (data: SignupDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>(
      '/auth/signup-operator',
      data,
    )
    return response.data
  },

  // Signin
  signin: async (data: SigninDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>('/auth/signin', data)
    return response.data
  },

  // // Google OAuth login - Initiates OAuth flow
  // googleLogin: async (): Promise<void> => {
  //   const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
  //   // Redirect to backend OAuth endpoint
  //   window.location.href = `${apiUrl}/auth/google`
  // },

  // Get current user profile
  getMe: async (): Promise<UserProfileDto> => {
    const response = await apiClient.get<UserProfileDto>('/auth/me')
    return response.data
  },

  // Change password
  changePassword: async (data: ChangePasswordDto): Promise<void> => {
    await apiClient.post('/auth/change-password', data)
  },

  // Logout
  logout: async (): Promise<LogoutResponseDto> => {
    const response = await apiClient.post<LogoutResponseDto>('/auth/logout')
    return response.data
  },

  // Verify email with token
  verifyEmail: async (
    data: VerifyEmailDto,
  ): Promise<VerifyEmailResponseDto> => {
    const response = await apiClient.post<VerifyEmailResponseDto>(
      '/auth/verify-email',
      data,
    )
    return response.data
  },

  // Resend verification email
  resendVerificationEmail: async (
    data: ResendVerificationDto,
  ): Promise<ResendVerificationResponseDto> => {
    const response = await apiClient.post<ResendVerificationResponseDto>(
      '/auth/resend-verification',
      data,
    )
    return response.data
  },
}
