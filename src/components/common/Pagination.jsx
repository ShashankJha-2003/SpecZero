import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

function buildPageList(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis-left');
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (end < total - 1) pages.push('ellipsis-right');
  pages.push(total);
  return pages;
}

export function Pagination({
  page = 1,
  totalPages = 1,
  total = 0,
  startItem = 0,
  endItem = 0,
  onPageChange,
  className = '',
}) {
  if (total === 0) return null;

  const pageNumbers = buildPageList(page, totalPages);

  return (
    <div
      className={cn(
        'glass-card flex flex-col items-center justify-between gap-4 rounded-[var(--radius-card)] px-5 py-4 sm:flex-row',
        className
      )}
    >
      <p className="font-mono text-xs text-ink-secondary sm:text-sm tabular-nums">
        Showing <span className="font-bold text-white">{startItem}–{endItem}</span> of{' '}
        <span className="font-bold text-brand-cyan">{total}</span>{' '}
        {total === 1 ? 'product' : 'products'}
      </p>

      {totalPages > 1 ? (
        <nav aria-label="Catalogue pagination" className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange?.(page - 1)}
            aria-label="Previous page"
            className="inline-flex h-10 items-center gap-1 rounded-[var(--radius-control)] border border-white/14 bg-[#181a1f]/80 px-3 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-[#24262b] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {pageNumbers.map((entry) =>
              typeof entry === 'string' ? (
                <span
                  key={entry}
                  aria-hidden="true"
                  className="px-2 font-mono text-sm text-ink-muted"
                >
                  …
                </span>
              ) : (
                <button
                  key={entry}
                  type="button"
                  onClick={() => onPageChange?.(entry)}
                  aria-current={entry === page ? 'page' : undefined}
                  aria-label={`Page ${entry}`}
                  className={cn(
                    'inline-flex h-10 min-w-10 items-center justify-center rounded-[var(--radius-control)] px-2.5 font-mono text-sm font-bold transition-all cursor-pointer tabular-nums',
                    entry === page
                      ? 'bg-gradient-to-r from-[#ffffff] via-[#f0f2f5] to-[#dfe2e8] text-[#08090b] shadow-[0_0_16px_-4px_rgba(255,255,255,0.35)]'
                      : 'border border-white/14 bg-[#181a1f]/80 text-zinc-300 hover:border-white/40 hover:bg-[#24262b] hover:text-white'
                  )}
                >
                  {entry}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange?.(page + 1)}
            aria-label="Next page"
            className="inline-flex h-10 items-center gap-1 rounded-[var(--radius-control)] border border-white/14 bg-[#181a1f]/80 px-3 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-[#24262b] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      ) : null}
    </div>
  );
}
