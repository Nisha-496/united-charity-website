/**
 * Shared form validation helpers.
 */

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

// Accepts +, spaces and dashes but needs 10–13 digits
export const isValidPhone = (value) => {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13
}
