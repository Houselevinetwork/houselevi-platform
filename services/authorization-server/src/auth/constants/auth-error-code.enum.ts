/**
 * Stable, machine-readable error codes for auth responses.
 * Frontend should branch on `code`, not on `message` (message text may change).
 */
export enum AuthErrorCode {
  OTP_INVALID = 'OTP_INVALID',
  OTP_EXPIRED = 'OTP_EXPIRED',
  OTP_MAX_ATTEMPTS = 'OTP_MAX_ATTEMPTS',
  DEVICE_LIMIT_REACHED = 'DEVICE_LIMIT_REACHED',
  TOKEN_INVALID = 'TOKEN_INVALID',
}
