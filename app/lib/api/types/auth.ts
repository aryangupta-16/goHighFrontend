// Auth Types
export type UserRole = 'traveller' | 'operator' | 'admin'

export interface AuthResponseDto {
  id: string
  email: string
  name: string
  role: UserRole
  emailVerified: boolean
  access_token: string
}

export interface UserProfileDto {
  id: string
  email: string
  name: string
  role: UserRole
  phoneNumber?: string
  avatar?: string
}

export interface SignupDto {
  email: string
  password: string
  name: string
}

export interface SigninDto {
  email: string
  password: string
}

export interface ChangePasswordDto {
  oldPassword: string
  newPassword: string
}

export interface LogoutResponseDto {
  message: string
}

export interface RefreshTokenResponseDto {
  access_token: string
}
