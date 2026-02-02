// Email Verification DTOs

export interface VerifyEmailDto {
  token: string
}

export interface ResendVerificationDto {
  email: string
}

export interface VerifyEmailResponseDto {
  message: string
}

export interface ResendVerificationResponseDto {
  message: string
}
