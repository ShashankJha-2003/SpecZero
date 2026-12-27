import {
  ArrowUpDown,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
} from 'lucide-react';
import { PAGE_SIZE_OPTIONS, SORT_OPTIONS } from '@/constants/categories';
import { SelectDropdown } from '@/components/forms/SelectDropdown';
import { cn } from '@/utils/cn';

export function CatalogueToolbar({
  pagination,
  loading = false,
  sort = 'featured',
  limit = 12,
  activeFilterCount = 0,
  sidebarOpen = true,
  onToggleSidebar,
  onOpenMobileDrawer,
  onSortChange,
  onLimitChange,
  className = '',
}) {
  const { total = 0, startItem = 0, endItem = 0 } = pagination || {};

  return (
    <div
      className={cn(
        'glass-card flex flex-col gap-3 rounded-[var(--radius-card)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5',
        className
      )}
    >
      {/* Left: Filter Triggers & Result Summary */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Mobile & Tablet (< lg) Filter Drawer Trigger */}
        <button
          type="button"
          onClick={onOpenMobileDrawer}
          className="inline-flex h-10.5 items-center gap-2 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-cobalt lg:hidden cursor-pointer"
        >
          <SlidersHorizontal className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
          <span>Filters</span>
          {activeFilterCount > 0 ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-cyan px-1.5 font-mono text-[11px] font-bold text-[#080d1b]">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        {/* Desktop & Large Tablet (>= lg) Collapsible Sidebar Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-pressed={sidebarOpen}
          className="hidden h-10.5 items-center gap-2 rounded-[var(--radius-control)] border border-white/15 bg-white/[0.05] px-3.5 text-sm font-semibold text-white transition-all hover:border-brand-cobalt hover:bg-brand-cobalt/15 lg:inline-flex cursor-pointer"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
          ) : (
            <PanelLeftOpen className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
          )}
          <span>{sidebarOpen ? 'Hide Filters' : 'Show Filters'}</span>
          {activeFilterCount > 0 ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-cobalt/40 px-1.5 font-mono text-[11px] font-bold text-brand-cyan">
              {activeFilterCount}
            </span>
          ) : null}
        </button>

        <p className="font-mono text-xs text-ink-secondary sm:text-sm tabular-nums">
          {loading ? (
            <span>Updating inventory…</span>
          ) : total === 0 ? (
            <span>0 matching products</span>
          ) : (
            <>
              Showing <span className="font-bold text-white">{startItem}–{endItem}</span> of{' '}
              <span className="font-bold text-brand-cyan">{total}</span>{' '}
              {total === 1 ? 'product' : 'products'}
            </>
          )}
        </p>
      </div>

      {/* Right: Sort & Page Size Selectors */}
      <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-2.5">
        <div className="flex min-w-[140px] flex-1 items-center gap-2 sm:min-w-[200px] sm:flex-initial">
          <ArrowUpDown
            className="hidden h-4 w-4 shrink-0 text-ink-muted sm:block"
            aria-hidden="true"
          />
          <SelectDropdown
            aria-label="Sort products"
            value={sort}
            onChange={(event) => onSortChange?.(event.target.value)}
            options={SORT_OPTIONS}
            containerClassName="w-full"
            className="h-10.5 text-sm"
          />
        </div>

        <div className="w-[136px] shrink-0 sm:w-[144px]">
          <SelectDropdown
            aria-label="Products per page"
            value={String(limit)}
            onChange={(event) => onLimitChange?.(Number(event.target.value))}
            options={PAGE_SIZE_OPTIONS}
            containerClassName="w-full"
            className="h-10.5 pl-3 pr-9 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
