import { PackageSearch } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { cn } from '@/utils/cn';

export function EmptyState({
  icon = PackageSearch,
  title = 'No items found',
  description = 'Try adjusting your filters or browse another hardware category.',
  actionLabel = '',
  onAction = null,
  secondaryActionLabel = '',
  onSecondaryAction = null,
  className = '',
}) {
  const IconComponent = icon;

  return (
    <div
      className={cn(
        'glass-card flex flex-col items-center justify-center rounded-[var(--radius-card)] border-dashed px-6 py-12 text-center',
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-card)] border border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan">
        <IconComponent className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-ink-secondary">{description}</p>
      {actionLabel || secondaryActionLabel ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {actionLabel && onAction ? (
            <Button variant="primary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          ) : null}
          {secondaryActionLabel && onSecondaryAction ? (
            <Button variant="outline" size="sm" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
