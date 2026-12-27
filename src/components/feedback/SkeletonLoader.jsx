import { cn } from '@/utils/cn';

export function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-[var(--radius-badge)] bg-white/10', className)}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="glass-card flex flex-col overflow-hidden rounded-[var(--radius-card)]"
    >
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-16" />
        </div>
        <Skeleton className="h-5 w-5/6" />
        <Skeleton className="h-5 w-2/3" />
        <div className="flex gap-1.5 pt-1">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-14" />
          <Skeleton className="h-6 w-20" />
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-border-subtle pt-4">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-28 rounded-[var(--radius-control)]" />
        </div>
      </div>
    </div>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="glass-card flex items-center gap-3.5 rounded-[var(--radius-card)] p-5"
    >
      <Skeleton className="h-11 w-11 shrink-0 rounded-[var(--radius-control)]" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}
