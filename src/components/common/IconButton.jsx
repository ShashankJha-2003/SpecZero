import { forwardRef } from 'react';
import { cn } from '@/utils/cn';

const VARIANT_CLASSES = {
  default:
    'bg-white/[0.05] text-ink-secondary border border-white/15 hover:border-brand-cobalt hover:text-white hover:bg-brand-cobalt/15',
  outline:
    'bg-transparent text-white border border-white/25 hover:border-brand-cobalt hover:bg-brand-cobalt/15',
  ghost:
    'bg-transparent text-ink-secondary border border-transparent hover:bg-white/[0.08] hover:text-white',
  primary:
    'bg-brand-cobalt text-white border border-brand-cobalt hover:bg-brand-cobalt-hover shadow-[0_0_16px_-4px_rgba(52,120,255,0.7)]',
  secondary:
    'bg-brand-violet text-white border border-brand-violet-electric/50 hover:bg-brand-violet-electric',
};

const SIZE_CLASSES = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-11 w-11',
};

export const IconButton = forwardRef(function IconButton(
  {
    variant = 'default',
    size = 'md',
    type = 'button',
    active = false,
    disabled = false,
    className = '',
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center rounded-[var(--radius-control)] transition-all duration-150 cursor-pointer shrink-0',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        active && 'border-brand-cobalt bg-brand-cobalt/20 text-brand-cyan',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});
