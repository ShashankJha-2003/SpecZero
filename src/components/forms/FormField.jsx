import { AlertCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

export function FormField({
  id,
  label,
  required = false,
  helperText = '',
  error = '',
  className = '',
  children,
}) {
  const helperId = helperText && id ? `${id}-helper` : undefined;
  const errorId = error && id ? `${id}-error` : undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label ? (
        <label
          htmlFor={id}
          className="text-xs font-medium text-ink-primary flex items-center gap-1"
        >
          <span>{label}</span>
          {required ? (
            <span className="text-status-error" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {children}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-status-error"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-ink-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
