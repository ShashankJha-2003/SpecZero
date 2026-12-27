import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

const SIZE_CLASSES = {
  xs: 'h-3.5 w-3.5',
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
};

export function LoadingSpinner({
  size = 'md',
  label = '',
  centered = false,
  className = '',
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'inline-flex items-center gap-2.5 text-ink-secondary',
        centered && 'flex w-full flex-col justify-center py-10 text-center',
        className
      )}
    >
      <Loader2
        className={cn('animate-spin text-brand-cobalt', SIZE_CLASSES[size] || SIZE_CLASSES.md)}
        aria-hidden="true"
      />
      {label ? (
        <span className="text-sm font-medium text-ink-secondary">{label}</span>
      ) : (
        <span className="sr-only">Loading...</span>
      )}
    </div>
  );
}
