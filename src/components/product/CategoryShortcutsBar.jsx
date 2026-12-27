import { cn } from '@/utils/cn';

export function CategoryShortcutsBar({
  categories = [],
  activeCategory = '',
  activeSubcategory = '',
  totalCount = 0,
  onSelectCategory,
  onSelectSubcategory,
}) {
  const selectedCategoryObj = categories.find((c) => c.slug === activeCategory);

  return (
    <div className="space-y-3">
      {/* Primary Category Pills */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="flex items-center gap-2 overflow-x-auto pb-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={!activeCategory}
          onClick={() => onSelectCategory?.('')}
          className={cn(
            'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap',
            !activeCategory
              ? 'border-brand-cobalt bg-gradient-to-r from-[#3478ff] to-[#6842e8] text-white shadow-[0_0_20px_-4px_rgba(52,120,255,0.65)]'
              : 'border-white/15 bg-white/[0.045] text-ink-secondary hover:border-brand-cobalt/60 hover:bg-white/[0.08] hover:text-white'
          )}
        >
          <span>All Products</span>
          {totalCount > 0 ? (
            <span className="font-mono text-xs opacity-85 tabular-nums">({totalCount})</span>
          ) : null}
        </button>

        {categories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory?.(cat.slug)}
              className={cn(
                'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap',
                isActive
                  ? 'border-brand-cobalt bg-gradient-to-r from-[#3478ff] to-[#6842e8] text-white shadow-[0_0_20px_-4px_rgba(52,120,255,0.65)]'
                  : 'border-white/15 bg-white/[0.045] text-ink-secondary hover:border-brand-cobalt/60 hover:bg-white/[0.08] hover:text-white'
              )}
            >
              <span>{cat.name}</span>
              <span className="font-mono text-xs opacity-80 tabular-nums">
                ({cat.itemCount ?? 0})
              </span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Subcategory Strip when a Category is Active */}
      {selectedCategoryObj?.subcategories?.length ? (
        <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-control)] border border-brand-violet-border/40 bg-white/[0.03] px-3.5 py-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan mr-1">
            {selectedCategoryObj.name}:
          </span>

          <button
            type="button"
            onClick={() => onSelectSubcategory?.('')}
            className={cn(
              'rounded-[var(--radius-badge)] border px-3 py-1 text-xs font-semibold transition-all cursor-pointer',
              !activeSubcategory
                ? 'border-brand-cyan/70 bg-brand-cobalt/25 text-white'
                : 'border-white/12 bg-white/[0.04] text-ink-secondary hover:border-brand-cobalt/60 hover:text-white'
            )}
          >
            All {selectedCategoryObj.name}
          </button>

          {selectedCategoryObj.subcategories.map((sub) => {
            const isSubActive = activeSubcategory === sub.slug;
            return (
              <button
                key={sub.slug}
                type="button"
                onClick={() => onSelectSubcategory?.(sub.slug)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-[var(--radius-badge)] border px-3 py-1 text-xs font-semibold transition-all cursor-pointer',
                  isSubActive
                    ? 'border-brand-cyan/70 bg-brand-cobalt/25 text-white'
                    : 'border-white/12 bg-white/[0.04] text-ink-secondary hover:border-brand-cobalt/60 hover:text-white'
                )}
              >
                <span>{sub.name}</span>
                {typeof sub.itemCount === 'number' ? (
                  <span className="font-mono text-[11px] opacity-75">({sub.itemCount})</span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
