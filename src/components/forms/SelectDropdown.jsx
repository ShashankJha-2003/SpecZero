import { forwardRef, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { FormField } from './FormField';
import { cn } from '@/utils/cn';

export const SelectDropdown = forwardRef(function SelectDropdown(
  {
    id: providedId,
    label,
    options = [],
    placeholder = '',
    required = false,
    helperText = '',
    error = '',
    disabled = false,
    className = '',
    containerClassName = '',
    ...props
  },
  ref
) {
  const autoId = useId();
  const selectId = providedId || autoId;
  const describedBy = error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined;

  return (
    <FormField
      id={selectId}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
      className={containerClassName}
    >
      <div className="relative flex items-center">
        <select
          ref={ref}
          id={selectId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-11 w-full appearance-none rounded-[var(--radius-control)] border bg-[#0b1328]/90 pl-3.5 pr-9 text-[15px] text-white transition-all duration-150 cursor-pointer',
            'focus:border-brand-cobalt focus:outline-none focus:ring-2 focus:ring-brand-cobalt/30',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error
              ? 'border-status-error focus:border-status-error focus:ring-status-error/25'
              : 'border-white/18 hover:border-brand-violet-border',
            className
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled={required} className="bg-[#0b1328] text-slate-300">
              {placeholder}
            </option>
          ) : null}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
              className="bg-[#0b1328] text-white"
            >
              {opt.label}
            </option>
          ))}
        </select>

        <ChevronDown
          className="pointer-events-none absolute right-3 h-4 w-4 text-ink-muted"
          aria-hidden="true"
        />
      </div>
    </FormField>
  );
});
