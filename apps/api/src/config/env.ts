import 'dotenv/config'

/**
 * Validates and exports required security-critical environment variables.
 * Importing this module fails fast at startup if secrets are missing, too
 * short, or left as the known placeholder — instead of silently running
 * the app with an insecure configuration.
 */

const PLACEHOLDER = 'change-this-before-production'
const MIN_SECRET_LENGTH = 32

function requireSecret(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`[config] Missing required environment variable: ${name}`)
  }
  if (value === PLACEHOLDER) {
    throw new Error(
      `[config] ${name} is set to the placeholder value "${PLACEHOLDER}". Set a real secret before starting the server.`
    )
  }
  if (value.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `[config] ${name} must be at least ${MIN_SECRET_LENGTH} characters long (got ${value.length}).`
    )
  }
  return value
}

export const JWT_SECRET = requireSecret('JWT_SECRET')
export const JWT_REFRESH_SECRET = requireSecret('JWT_REFRESH_SECRET')
