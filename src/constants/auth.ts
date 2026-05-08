export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_EXISTS: 'User with this email already exists',
  WEAK_PASSWORD: 'Password must be at least 8 characters',
  UNKNOWN: 'Something went wrong. Please try again',
} as const;

export const PASSWORD_MIN_LENGTH = 8;