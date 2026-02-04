import type {
  AuthResponseDto,
  ChangePasswordDto,
  LogoutResponseDto,
  RefreshTokenResponseDto,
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
  // Signup as traveller - withCredentials to receive refresh token cookie
  signupTraveller: async (data: SignupDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>(
      '/auth/signup-traveller',
      data,
      {
        withCredentials: true, // Required to receive refresh token cookie
      },
    )
    return response.data
  },

  // Signup as operator - withCredentials to receive refresh token cookie
  signupOperator: async (data: SignupDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>(
      '/auth/signup-operator',
      data,
      {
        withCredentials: true, // Required to receive refresh token cookie
      },
    )
    return response.data
  },

  // Signin - withCredentials to receive refresh token cookie
  signin: async (data: SigninDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>(
      '/auth/signin',
      data,
      {
        withCredentials: true, // Required to receive refresh token cookie
      },
    )
    return response.data
  },

  // Get current user profile
  getMe: async (): Promise<UserProfileDto> => {
    const response = await apiClient.get<UserProfileDto>('/auth/me')
    return response.data
  },

  // Change password
  changePassword: async (data: ChangePasswordDto): Promise<void> => {
    await apiClient.post('/auth/change-password', data)
  },

  // Logout - also clears refresh token cookie
  logout: async (): Promise<LogoutResponseDto> => {
    const response = await apiClient.post<LogoutResponseDto>(
      '/auth/logout',
      {},
      {
        withCredentials: true, // Required to clear refresh token cookie
      },
    )
    return response.data
  },

  // Refresh access token using refresh token cookie
  refreshToken: async (): Promise<RefreshTokenResponseDto> => {
    const response = await apiClient.post<RefreshTokenResponseDto>(
      '/auth/refresh',
      {},
      {
        withCredentials: true, // Required to send refresh token cookie
      },
    )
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
