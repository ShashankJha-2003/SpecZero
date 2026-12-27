import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cn } from '@/utils/cn';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-[#ffffff] via-[#f0f2f5] to-[#dfe2e8] text-[#08090b] font-bold border border-white/80 shadow-[0_8px_24px_-6px_rgba(255,255,255,0.34)] hover:bg-white hover:brightness-105 hover:shadow-[0_10px_30px_-4px_rgba(255,255,255,0.48)] active:scale-[0.99]',
  secondary:
    'bg-gradient-to-r from-[#24262b] to-[#32353d] text-white border border-white/22 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.85)] hover:border-white/45 hover:from-[#2c2f36] hover:to-[#3b3f49] active:scale-[0.99]',
  outline:
    'bg-[#16181c]/75 text-white border border-white/24 backdrop-blur-xs hover:border-white/55 hover:bg-[#24262b] hover:text-white active:bg-[#2d3038]',
  ghost:
    'bg-transparent text-zinc-300 border border-transparent hover:bg-white/[0.08] hover:text-white',
  danger:
    'bg-status-error-bg text-status-error border border-status-error-border hover:bg-rose-700 hover:text-white hover:border-rose-500',
};

const SIZE_CLASSES = {
  sm: 'h-9.5 px-4 text-sm gap-1.5',
  md: 'h-11.5 px-5.5 text-base gap-2',
  lg: 'h-13.5 px-7.5 text-base sm:text-[17px] gap-2.5',
};

export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    type = 'button',
    magnetic = false,
    loading = false,
    disabled = false,
    fullWidth = false,
    leftIcon = null,
    rightIcon = null,
    className = '',
    children,
    ...props
  },
  forwardedRef
) {
  const isDisabled = disabled || loading;
  const magneticRef = useMagnetic({ enabled: magnetic && !isDisabled });

  const setMergedRef = (node) => {
    magneticRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  return (
    <button
      ref={setMergedRef}
      type={type}
      disabled={isDisabled}
      data-cursor-interactive="true"
      aria-busy={loading || undefined}
      className={cn(
        'group/btn inline-flex items-center justify-center rounded-[var(--radius-control)] font-sans font-bold transition-all duration-200 ease-[var(--ease-sport)] select-none cursor-pointer will-change-transform',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan',
        'disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none disabled:transform-none',
        !magnetic && 'hover:-translate-y-0.5 active:translate-y-0',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4.5 w-4.5 animate-spin shrink-0" aria-hidden="true" />
      ) : leftIcon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {!loading && rightIcon ? (
        <span
          className="inline-flex shrink-0 transition-transform duration-200 ease-[var(--ease-sport)] group-hover/btn:translate-x-1"
          style={magnetic ? { transform: 'translate3d(var(--mag-icon-x, 0px), 0, 0)' } : undefined}
          aria-hidden="true"
        >
          {rightIcon}
        </span>
      ) : null}
    </button>
  );
});
