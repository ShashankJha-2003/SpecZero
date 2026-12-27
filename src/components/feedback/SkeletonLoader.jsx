import { cn } from '@/utils/cn';

export function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-[var(--radius-badge)] bg-white/[0.08]', className)}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col">
      <div className="relative flex aspect-[4/3] w-full items-center justify-center">
        <Skeleton className="h-[72%] w-[78%] rounded-2xl" />
      </div>
      <div className="floating-horizon my-1 w-full opacity-50" />
      <div className="flex flex-1 flex-col gap-3 px-2 pt-3.5">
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
        <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-3.5">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-28 rounded-[var(--radius-control)]" />
        </div>
      </div>
    </div>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col">
      <div className="relative flex aspect-[16/10] w-full items-center justify-center">
        <Skeleton className="h-[72%] w-[78%] rounded-2xl" />
      </div>
      <div className="floating-horizon my-1 w-full opacity-50" />
      <div className="space-y-2.5 px-2 pt-3.5">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  );
}
