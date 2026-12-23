/**
 * Shared input styles. Red border when the field has an error;
 * `dark` switches to the translucent style used on dark sections.
 */
export const inputClasses = (hasError, { dark = false } = {}) => {
  const theme = dark
    ? 'bg-white/5 text-white placeholder:text-white/40'
    : 'bg-white placeholder:text-muted/70'
  const border = hasError ? 'border-red-400' : dark ? 'border-white/15' : 'border-line'

  return `w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-forest-700 focus:ring-2 focus:ring-mint-300/50 focus:outline-none ${theme} ${border}`
}
