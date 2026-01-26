import { apiClient } from '../client'
import type {
  SignupDto,
  SigninDto,
  AuthResponseDto,
  UserProfileDto,
  ChangePasswordDto,
  LogoutResponseDto,
} from '@/app/lib/api/types'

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
}
