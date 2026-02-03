import { Input } from "./Input.js";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  error?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}

export function FormField({
  label,
  name,
  type = "text",
  error,
  value,
  onChange,
  placeholder,
  required,
  autoComplete,
}: FormFieldProps) {
  return (
    <Input
      label={label}
      name={name}
      type={type}
      error={error}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      autoComplete={autoComplete}
    />
  );
}
