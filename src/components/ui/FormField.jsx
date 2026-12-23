/**
 * Label + input wrapper with an optional error message.
 * The input itself is passed as children.
 */
function FormField({ id, label, error, optional, className = '', children }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 flex justify-between text-xs font-medium text-ink"
      >
        {label}
        {optional && <span className="font-normal text-muted">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
