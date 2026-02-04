/**
 * Token utility functions for JWT validation and management
 */

interface JWTPayload {
  exp?: number
  iat?: number
  sub?: string
  [key: string]: unknown
}

/**
 * Decode a JWT token without verification
 * Only use for reading claims, not for security validation
 */
export function decodeToken(token: string): JWTPayload | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) {
      return null
    }

    // Decode the payload (second part)
    const payload = parts[1]
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decoded)
  } catch {
    return null
  }
}

/**
 * Check if a JWT token is expired
 * Returns true if expired or invalid, false if still valid
 */
export function isTokenExpired(token: string | null): boolean {
  if (!token) {
    return true
  }

  const payload = decodeToken(token)
  if (!payload || !payload.exp) {
    return true
  }

  // Check if token has expired (exp is in seconds, Date.now() is in ms)
  const expirationTime = payload.exp * 1000
  const now = Date.now()

  // Consider token expired if it expires within 30 seconds (buffer)
  return now >= expirationTime - 30000
}

/**
 * Check if a token is about to expire (within a threshold)
 * Useful for proactive token refresh
 */
export function isTokenExpiringSoon(
  token: string | null,
  thresholdMs: number = 5 * 60 * 1000, // 5 minutes default
): boolean {
  if (!token) {
    return true
  }

  const payload = decodeToken(token)
  if (!payload || !payload.exp) {
    return true
  }

  const expirationTime = payload.exp * 1000
  const now = Date.now()

  return now >= expirationTime - thresholdMs
}

/**
 * Get the remaining time until token expires (in milliseconds)
 * Returns 0 if token is invalid or already expired
 */
export function getTokenRemainingTime(token: string | null): number {
  if (!token) {
    return 0
  }

  const payload = decodeToken(token)
  if (!payload || !payload.exp) {
    return 0
  }

  const expirationTime = payload.exp * 1000
  const now = Date.now()
  const remaining = expirationTime - now

  return remaining > 0 ? remaining : 0
}

/**
 * Validate that a token has a valid structure and is not expired
 */
export function isTokenValid(token: string | null): boolean {
  if (!token) {
    return false
  }

  // Check basic structure
  const parts = token.split('.')
  if (parts.length !== 3) {
    return false
  }

  // Check if not expired
  return !isTokenExpired(token)
}
