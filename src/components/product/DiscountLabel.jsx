import { cn } from '@/utils/cn';

export function DiscountLabel({ percentage, label = '', variant = 'electric', className = '' }) {
  const numeric = Math.round(Number(percentage) || 0);
  if (!label && numeric <= 0) return null;

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[var(--radius-badge)] px-2 py-1 font-mono text-[11px] font-bold leading-none tabular-nums shadow-sm',
        variant === 'soft'
          ? 'border border-brand-violet-border bg-brand-violet-soft text-violet-200'
          : 'bg-gradient-to-r from-[#3478ff] to-[#7846e8] text-white',
        className
      )}
    >
      {label || `-${numeric}%`}
    </span>
  );
}
