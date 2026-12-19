interface Props {
  name: string
  error?: boolean
  errorMessage?: string
  label: string
  onChange: (_value: string) => void
  placeholder?: string
  type?: "text" | "email" | "area"
  autoComplete?: string
  maxLength?: number
}

/**
 * Labelled underline field (or textarea): a mono label over a line that
 * lights up on focus, with an inline error message.
 */
const FormInput = ({
  name,
  error,
  errorMessage,
  label,
  onChange,
  placeholder,
  type,
  autoComplete,
  maxLength,
}: Props) => {
  const id = `contact-${name}`
  const errorId = `${id}-error`
  const fieldProps = {
    id,
    name,
    placeholder,
    maxLength,
    required: true,
    "aria-invalid": error || undefined,
    "aria-describedby": error ? errorId : undefined,
  }

  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      {type === "area" ? (
        <textarea
          {...fieldProps}
          rows={5}
          className="line-field resize-none leading-[1.5]"
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          {...fieldProps}
          type={type ?? "text"}
          autoComplete={autoComplete}
          className="line-field"
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {error && errorMessage && (
        <p id={errorId} role="alert" className="mt-2 mb-0 text-[14px] text-red-300">
          {errorMessage}
        </p>
      )}
    </div>
  )
}

export default FormInput
