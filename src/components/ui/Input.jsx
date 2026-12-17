
import { forwardRef } from 'react'

const Input = forwardRef(function Input({
  label,
  error,
  id,
  className = '',
  ...props
}, ref) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          {label}
        </label>
      )}

      <input
        ref={ref}
        id={id}
        className={`
          w-full rounded-xl border bg-white px-4 py-3
          text-sm text-slate-900 outline-none
          transition placeholder:text-slate-400
          focus:border-blue-500 focus:ring-4 focus:ring-blue-50
          ${error ? 'border-red-500' : 'border-slate-300'}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
})

export default Input
