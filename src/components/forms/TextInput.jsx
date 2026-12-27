import { forwardRef, useId } from 'react';
import { FormField } from './FormField';
import { cn } from '@/utils/cn';

export const TextInput = forwardRef(function TextInput(
  {
    id: providedId,
    label,
    type = 'text',
    required = false,
    helperText = '',
    error = '',
    leftIcon = null,
    rightElement = null,
    disabled = false,
    className = '',
    containerClassName = '',
    ...props
  },
  ref
) {
  const autoId = useId();
  const inputId = providedId || autoId;
  const describedBy = error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined;

  return (
    <FormField
      id={inputId}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
      className={containerClassName}
    >
      <div className="relative flex items-center">
        {leftIcon ? (
          <span
            className="pointer-events-none absolute left-3.5 inline-flex text-ink-muted"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        ) : null}

        <input
          ref={ref}
          id={inputId}
          type={type}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-11 w-full rounded-[var(--radius-control)] border bg-[#0b1328]/90 text-[15px] text-white placeholder:text-ink-muted transition-all duration-150',
            'focus:border-brand-cobalt focus:outline-none focus:ring-2 focus:ring-brand-cobalt/30',
            'disabled:cursor-not-allowed disabled:bg-white/[0.03] disabled:text-ink-muted/70',
            error
              ? 'border-status-error focus:border-status-error focus:ring-status-error/25'
              : 'border-white/18 hover:border-brand-violet-border',
            leftIcon ? 'pl-10' : 'pl-3.5',
            rightElement ? 'pr-10' : 'pr-3.5',
            className
          )}
          {...props}
        />

        {rightElement ? (
          <div className="absolute right-2 flex items-center">{rightElement}</div>
        ) : null}
      </div>
    </FormField>
  );
});
