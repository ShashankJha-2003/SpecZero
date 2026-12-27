import { forwardRef, useId } from 'react';
import { cn } from '@/utils/cn';

export const RadioButton = forwardRef(function RadioButton(
  {
    id: providedId,
    name,
    value,
    label,
    description = '',
    checked,
    disabled = false,
    className = '',
    ...props
  },
  ref
) {
  const autoId = useId();
  const radioId = providedId || autoId;

  return (
    <label
      htmlFor={radioId}
      className={cn(
        'inline-flex items-start gap-2.5 select-none',
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
        className
      )}
    >
      <span className="relative mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center">
        <input
          ref={ref}
          id={radioId}
          type="radio"
          name={name}
          value={value}
          checked={checked}
          disabled={disabled}
          className={cn(
            'peer h-4.5 w-4.5 appearance-none rounded-full border border-white/30 bg-[#0b1328] transition-colors duration-150 cursor-pointer',
            'hover:border-brand-cobalt checked:border-brand-cobalt',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan',
            'disabled:cursor-not-allowed'
          )}
          {...props}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-2 w-2 scale-0 rounded-full bg-brand-cyan transition-transform duration-150 peer-checked:scale-100"
        />
      </span>

      <span className="flex flex-col">
        <span className="text-sm font-medium text-white leading-snug">{label}</span>
        {description ? (
          <span className="mt-0.5 text-xs text-ink-muted leading-relaxed">{description}</span>
        ) : null}
      </span>
    </label>
  );
});

export function RadioGroup({
  legend,
  name,
  value,
  onChange,
  options = [],
  orientation = 'vertical',
  error = '',
  className = '',
}) {
  return (
    <fieldset className={cn('space-y-2.5', className)}>
      {legend ? (
        <legend className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
          {legend}
        </legend>
      ) : null}
      <div
        className={cn(
          'flex gap-3',
          orientation === 'horizontal' ? 'flex-wrap items-start' : 'flex-col'
        )}
      >
        {options.map((opt) => (
          <RadioButton
            key={opt.value}
            name={name}
            value={opt.value}
            label={opt.label}
            description={opt.description}
            checked={value === opt.value}
            disabled={opt.disabled}
            onChange={(event) => onChange?.(event.target.value)}
          />
        ))}
      </div>
      {error ? (
        <p role="alert" className="text-xs font-medium text-status-error">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
