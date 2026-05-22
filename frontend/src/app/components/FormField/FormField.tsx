import "./FormField.css";

interface FormFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  className?: string;
  error?: string;
}

export function FormField({
  label,
  placeholder,
  value,
  onChange,
  multiline = false,
  className = "",
  error,
}: FormFieldProps) {
  return (
    <div className={`form-field ${className}`.trim()}>
      <p className="form-field__label">{label}</p>

      <div className={`form-field__control ${multiline ? "form-field__control--multiline" : ""}`}>
        {multiline ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="form-field__textarea"
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="form-field__input"
          />
        )}
      </div>
    {error && <span className="error-text">{error}</span>}
    </div>
  );
}