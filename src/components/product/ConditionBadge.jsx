import { CheckCircle2, ShieldCheck, Wrench } from 'lucide-react';
import { CONDITION_CONFIG, PRODUCT_CONDITIONS } from '@/constants/conditions';
import { cn } from '@/utils/cn';

const CONDITION_ICONS = {
  [PRODUCT_CONDITIONS.EXCELLENT]: ShieldCheck,
  [PRODUCT_CONDITIONS.GOOD]: CheckCircle2,
  [PRODUCT_CONDITIONS.FAIR]: Wrench,
};

const SIZE_CLASSES = {
  sm: 'px-2.5 py-1 text-[11px] gap-1',
  md: 'px-3 py-1 text-xs gap-1.5',
};

export function ConditionBadge({
  condition = PRODUCT_CONDITIONS.GOOD,
  size = 'sm',
  showGradeCode = false,
  className = '',
}) {
  const normalized =
    Object.values(PRODUCT_CONDITIONS).find(
      (item) => item.toLowerCase() === String(condition).trim().toLowerCase()
    ) || PRODUCT_CONDITIONS.GOOD;

  const meta = CONDITION_CONFIG[normalized];
  const Icon = CONDITION_ICONS[normalized] || CheckCircle2;

  return (
    <span
      title={`${meta.label} (${meta.gradeCode}) — ${meta.shortSummary}`}
      className={cn(
        'inline-flex items-center rounded-[var(--radius-badge)] border font-semibold leading-none tracking-tight backdrop-blur-md select-none shadow-sm',
        meta.classes,
        SIZE_CLASSES[size] || SIZE_CLASSES.sm,
        className
      )}
    >
      <Icon className={size === 'sm' ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} aria-hidden="true" />
      <span>{meta.label}</span>
      {showGradeCode ? (
        <span className="font-mono text-[10px] font-bold opacity-85">· {meta.gradeCode}</span>
      ) : null}
    </span>
  );
}
