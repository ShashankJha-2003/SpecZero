import { forwardRef, useId } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/utils/cn';

export const Checkbox = forwardRef(function Checkbox(
  {
    id: providedId,
    label,
    description = '',
    checked,
    defaultChecked,
    disabled = false,
    error = '',
    className = '',
    ...props
  },
  ref
) {
  const autoId = useId();
  const checkboxId = providedId || autoId;

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label
        htmlFor={checkboxId}
        className={cn(
          'inline-flex items-start gap-2.5 select-none',
          disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'
        )}
      >
        <span className="relative mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            aria-invalid={Boolean(error) || undefined}
            className={cn(
              'peer h-4.5 w-4.5 appearance-none rounded-[4px] border bg-[#0b1328] transition-colors duration-150 cursor-pointer',
              'checked:border-brand-cobalt checked:bg-brand-cobalt',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan',
              'disabled:cursor-not-allowed',
              error ? 'border-status-error' : 'border-white/30 hover:border-brand-cobalt'
            )}
            {...props}
          />
          <Check
            className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition-opacity peer-checked:opacity-100"
            strokeWidth={3}
            aria-hidden="true"
          />
        </span>

        <span className="flex flex-col">
          <span className="text-sm font-medium text-white leading-snug">{label}</span>
          {description ? (
            <span className="mt-0.5 text-xs text-ink-muted leading-relaxed">{description}</span>
          ) : null}
        </span>
      </label>

      {error ? (
        <p role="alert" className="pl-7 text-xs font-medium text-status-error">
          {error}
        </p>
      ) : null}
    </div>
  );
});
