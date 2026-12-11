import { ReactNode } from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optionalNote?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  optionalNote = false,
  error,
  hint,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="font-label text-label-md uppercase text-on-surface-variant"
        >
          {label}
          {required && (
            <span className="text-deep-teal ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {optionalNote && !required && (
          <span className="font-body text-xs text-on-surface-variant/80">
            Optional
          </span>
        )}
      </div>

      {children}

      {hint && !error && (
        <p className="font-body text-xs text-on-surface-variant/85">{hint}</p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="font-body text-body-sm text-deep-teal bg-warm-sand/15 border border-warm-sand/60 rounded-sm px-2 py-1"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function getControlClassName(hasError: boolean): string {
  return `w-full rounded-md border bg-warm-white px-4 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/50 transition-colors duration-150 focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-warm-sand focus:border-deep-teal focus:ring-warm-sand/40'
      : 'border-outline focus:border-deep-teal focus:ring-accent/40'
  }`;
}
