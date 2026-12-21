/**
 * Validates the donation form and returns an object of error messages.
 * An empty object means the form is valid.
 */
export function validateDonation(values) {
  const errors = {}
  const amount = Number(values.amount)

  if (!values.amount || Number.isNaN(amount) || amount < 1) {
    errors.amount = 'Please choose or enter an amount of at least $1.'
  } else if (amount > 100000) {
    errors.amount = 'For gifts above $100,000 please contact our team directly.'
  }

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  // Allow +, spaces and dashes — but require 10 to 13 digits
  const digits = values.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid phone number (10 digits).'
  }

  if (values.message.length > 300) {
    errors.message = 'Message can be up to 300 characters.'
  }

  return errors
}
