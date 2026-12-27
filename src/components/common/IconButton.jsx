import { forwardRef } from 'react';
import { cn } from '@/utils/cn';

const VARIANT_CLASSES = {
  default:
    'bg-[#151923]/90 text-[#b8c0cc] border border-[#303744] hover:border-[#3984ff]/75 hover:text-white hover:bg-[#192338]',
  outline:
    'bg-transparent text-[#f5f6fa] border border-[#303744] hover:border-[#3984ff]/75 hover:bg-[#192338]',
  ghost:
    'bg-transparent text-[#c5cbd5] border border-transparent hover:bg-white/[0.08] hover:text-white',
  primary:
    'bg-white text-[#08090b] border border-white hover:bg-zinc-200 shadow-[0_0_16px_-4px_rgba(255,255,255,0.4)]',
  secondary:
    'bg-[#24262b] text-white border border-white/20 hover:border-white/45 hover:bg-[#2f323a]',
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
        active && 'border-[#3984ff]/80 bg-[#2457d6]/22 text-white',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});
