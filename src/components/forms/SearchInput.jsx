import { forwardRef, useId } from 'react';
import { Search, X } from 'lucide-react';
import { FormField } from './FormField';
import { cn } from '@/utils/cn';

export const SearchInput = forwardRef(function SearchInput(
  {
    id: providedId,
    label = '',
    value = '',
    onChange,
    onClear,
    placeholder = 'Search laptops, GPUs, RAM, models...',
    helperText = '',
    error = '',
    size = 'md',
    disabled = false,
    className = '',
    containerClassName = '',
    ...props
  },
  ref
) {
  const autoId = useId();
  const inputId = providedId || autoId;
  const hasValue = String(value).length > 0;

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && hasValue && onClear) {
      onClear();
    }
    props.onKeyDown?.(event);
  };

  return (
    <FormField
      id={inputId}
      label={label}
      helperText={helperText}
      error={error}
      className={containerClassName}
    >
      <div className="relative flex items-center">
        <Search
          className={cn(
            'pointer-events-none absolute text-[#8994a5]',
            size === 'lg' ? 'left-4.5 h-5 w-5 text-[#20c5e8]' : 'left-3.5 h-4 w-4'
          )}
          aria-hidden="true"
        />
        <input
          ref={ref}
          id={inputId}
          type="search"
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={!label ? placeholder : undefined}
          className={cn(
            'w-full border border-[#303744] bg-[#151923] text-[#dce3ed] placeholder:text-[#8994a5] transition-all duration-150',
            'hover:border-[#3984ff]/65 focus:border-[#3984ff] focus:bg-[#151923] focus:outline-none focus:ring-2 focus:ring-[#3984ff]/25',
            'disabled:cursor-not-allowed disabled:opacity-50',
            '[&::-webkit-search-cancel-button]:hidden',
            size === 'lg'
              ? 'h-13 rounded-full pl-12 text-base'
              : size === 'sm'
                ? 'h-10 rounded-[var(--radius-control)] pl-10 text-sm'
                : 'h-11 rounded-[var(--radius-control)] pl-10 text-[15px]',
            hasValue && onClear ? (size === 'lg' ? 'pr-11' : 'pr-9') : 'pr-4',
            className
          )}
          {...props}
        />
        {hasValue && onClear && !disabled ? (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-[var(--radius-badge)] text-ink-muted hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </FormField>
  );
});
