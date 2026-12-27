import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Cpu,
  Filter,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  AVAILABILITY_FILTER_OPTIONS,
  CATALOGUE_PRICE_BOUNDS,
  CORE_BRANDS,
} from '@/constants/categories';
import { CONDITION_CONFIG, PRODUCT_CONDITIONS } from '@/constants/conditions';
import { productService } from '@/services/productService';
import { Button } from '@/components/common/Button';
import { Checkbox } from '@/components/forms/Checkbox';
import { PriceRangeFilter } from './PriceRangeFilter';
import { cn } from '@/utils/cn';

const CONDITION_ITEMS = [
  {
    value: PRODUCT_CONDITIONS.EXCELLENT,
    label: 'Excellent (Grade A)',
    dotClass: 'bg-emerald-400',
    summary: CONDITION_CONFIG[PRODUCT_CONDITIONS.EXCELLENT].shortSummary,
  },
  {
    value: PRODUCT_CONDITIONS.GOOD,
    label: 'Good (Grade B)',
    dotClass: 'bg-sky-400',
    summary: CONDITION_CONFIG[PRODUCT_CONDITIONS.GOOD].shortSummary,
  },
  {
    value: PRODUCT_CONDITIONS.FAIR,
    label: 'Fair (Grade C)',
    dotClass: 'bg-amber-400',
    summary: CONDITION_CONFIG[PRODUCT_CONDITIONS.FAIR].shortSummary,
  },
];

const AVAILABILITY_DOTS = {
  in_stock: 'bg-emerald-400',
  limited_stock: 'bg-amber-400',
  out_of_stock: 'bg-rose-400',
};

function createDraftFromState(appliedState) {
  const clonedSpecs = {};
  Object.entries(appliedState.specs || {}).forEach(([k, v]) => {
    clonedSpecs[k] = [...v];
  });
  return {
    category: appliedState.category || '',
    subcategory: appliedState.subcategory || '',
    minPrice: appliedState.minPrice ?? null,
    maxPrice: appliedState.maxPrice ?? null,
    conditions: [...(appliedState.conditions || [])],
    brands: [...(appliedState.brands || [])],
    availability: [...(appliedState.availability || [])],
    specs: clonedSpecs,
  };
}

function serializeDraft(draft) {
  const sortedSpecs = Object.keys(draft.specs || {})
    .sort()
    .reduce((acc, key) => {
      const vals = [...(draft.specs[key] || [])].sort();
      if (vals.length) acc[key] = vals;
      return acc;
    }, {});

  return JSON.stringify({
    category: draft.category || '',
    subcategory: draft.subcategory || '',
    minPrice:
      draft.minPrice !== null && draft.minPrice > CATALOGUE_PRICE_BOUNDS.MIN
        ? Number(draft.minPrice)
        : null,
    maxPrice:
      draft.maxPrice !== null && draft.maxPrice < CATALOGUE_PRICE_BOUNDS.MAX
        ? Number(draft.maxPrice)
        : null,
    conditions: [...(draft.conditions || [])].sort(),
    brands: [...(draft.brands || [])].sort(),
    availability: [...(draft.availability || [])].sort(),
    specs: sortedSpecs,
  });
}

function FilterAccordion({
  title,
  count = 0,
  defaultOpen = true,
  icon = null,
  children,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const IconComponent = icon;

  return (
    <div className="border-b border-white/10 py-4 first:pt-1 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-left cursor-pointer group"
      >
        <span className="flex items-center gap-2 font-[var(--font-display)] text-sm font-bold uppercase tracking-wider text-white group-hover:text-brand-cyan transition-colors">
          {IconComponent ? (
            <IconComponent className="h-4 w-4 text-brand-cobalt-light" aria-hidden="true" />
          ) : null}
          <span>{title}</span>
          {count > 0 ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-cobalt/30 px-1.5 font-mono text-[11px] font-bold text-brand-cyan">
              {count}
            </span>
          ) : null}
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-ink-muted transition-transform duration-200',
            open && 'rotate-180 text-white'
          )}
          aria-hidden="true"
        />
      </button>

      {open ? <div className="mt-3.5">{children}</div> : null}
    </div>
  );
}

export function FilterSidebar({
  appliedState,
  categories = [],
  availableBrands = CORE_BRANDS,
  onApply,
  onClearAll,
  isDrawer = false,
  className = '',
}) {
  const {
    category: appliedCategory,
    subcategory: appliedSubcategory,
    minPrice: appliedMinPrice,
    maxPrice: appliedMaxPrice,
    conditions: appliedConditions,
    brands: appliedBrands,
    availability: appliedAvailability,
    specs: appliedSpecs,
  } = appliedState;

  const appliedDraft = useMemo(
    () =>
      createDraftFromState({
        category: appliedCategory,
        subcategory: appliedSubcategory,
        minPrice: appliedMinPrice,
        maxPrice: appliedMaxPrice,
        conditions: appliedConditions,
        brands: appliedBrands,
        availability: appliedAvailability,
        specs: appliedSpecs,
      }),
    [
      appliedCategory,
      appliedSubcategory,
      appliedMinPrice,
      appliedMaxPrice,
      appliedConditions,
      appliedBrands,
      appliedAvailability,
      appliedSpecs,
    ]
  );

  const [draft, setDraft] = useState(appliedDraft);
  const [showAllBrands, setShowAllBrands] = useState(false);

  const appliedSignature = useMemo(() => serializeDraft(appliedDraft), [appliedDraft]);

  // Sync local draft only when URL-applied filter criteria actually change
  useEffect(() => {
    setDraft(appliedDraft);
  }, [appliedSignature, appliedDraft]);

  const draftSignature = useMemo(() => serializeDraft(draft), [draft]);
  const hasUnappliedChanges = draftSignature !== appliedSignature;

  const draftFilterCount = useMemo(() => {
    let count = 0;
    if (draft.category) count += 1;
    if (draft.subcategory) count += 1;
    if (draft.minPrice !== null && draft.minPrice > CATALOGUE_PRICE_BOUNDS.MIN) count += 1;
    if (draft.maxPrice !== null && draft.maxPrice < CATALOGUE_PRICE_BOUNDS.MAX) count += 1;
    count += draft.conditions.length;
    count += draft.brands.length;
    count += draft.availability.length;
    Object.values(draft.specs || {}).forEach((vals) => {
      count += vals.length;
    });
    return count;
  }, [draft]);

  const activeSpecCount = useMemo(
    () => Object.values(draft.specs || {}).reduce((sum, list) => sum + list.length, 0),
    [draft.specs]
  );

  const priceFilterCount = useMemo(() => {
    let c = 0;
    if (draft.minPrice !== null && draft.minPrice > CATALOGUE_PRICE_BOUNDS.MIN) c += 1;
    if (draft.maxPrice !== null && draft.maxPrice < CATALOGUE_PRICE_BOUNDS.MAX) c += 1;
    return c;
  }, [draft.minPrice, draft.maxPrice]);

  const selectedCategoryObj = useMemo(
    () => categories.find((c) => c.slug === draft.category) || null,
    [categories, draft.category]
  );

  const dynamicSpecFacets = useMemo(
    () => productService.getSpecFacetsForSelection(draft.category, draft.subcategory),
    [draft.category, draft.subcategory]
  );

  const orderedBrands = useMemo(() => {
    const coreSet = new Set(CORE_BRANDS.map((b) => b.toLowerCase()));
    const extras = availableBrands.filter((b) => !coreSet.has(b.toLowerCase()));
    return { core: CORE_BRANDS, extras };
  }, [availableBrands]);

  const toggleArrayValue = (field, value) => {
    setDraft((prev) => {
      const list = prev[field] || [];
      const exists = list.some((item) => item.toLowerCase() === value.toLowerCase());
      const nextList = exists
        ? list.filter((item) => item.toLowerCase() !== value.toLowerCase())
        : [...list, value];
      return { ...prev, [field]: nextList };
    });
  };

  const toggleSpecValue = (specKey, value) => {
    setDraft((prev) => {
      const current = prev.specs?.[specKey] || [];
      const exists = current.some((item) => item.toLowerCase() === value.toLowerCase());
      const nextValues = exists
        ? current.filter((item) => item.toLowerCase() !== value.toLowerCase())
        : [...current, value];

      const nextSpecs = { ...(prev.specs || {}) };
      if (nextValues.length > 0) nextSpecs[specKey] = nextValues;
      else delete nextSpecs[specKey];

      return { ...prev, specs: nextSpecs };
    });
  };

  const handleSelectCategory = (slug) => {
    setDraft((prev) => ({
      ...prev,
      category: slug,
      subcategory: '',
      specs: {},
    }));
  };

  const handleSelectSubcategory = (subSlug) => {
    setDraft((prev) => ({
      ...prev,
      subcategory: subSlug,
      specs: {},
    }));
  };

  const handleApply = (event) => {
    event?.preventDefault();
    onApply?.(draft);
  };

  const handleClear = () => {
    onClearAll?.();
  };

  const visibleBrands = showAllBrands
    ? [...orderedBrands.core, ...orderedBrands.extras]
    : orderedBrands.core;

  return (
    <form
      onSubmit={handleApply}
      aria-label="Product filters"
      className={cn(
        'flex flex-col',
        !isDrawer && 'glass-card rounded-[var(--radius-card)] p-5',
        className
      )}
    >
      {/* Sidebar Header (desktop card mode) */}
      {!isDrawer ? (
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/12 pb-3.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4.5 w-4.5 text-brand-cyan" aria-hidden="true" />
            <h2 className="font-[var(--font-display)] text-base font-bold text-white">
              Filters
            </h2>
            {draftFilterCount > 0 ? (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#3478ff] to-[#7846e8] px-1.5 font-mono text-[11px] font-bold text-white">
                {draftFilterCount}
              </span>
            ) : null}
          </div>

          {draftFilterCount > 0 || Boolean(appliedState.q) ? (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted transition-colors hover:text-status-error cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear All</span>
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Scrollable Filter Groups */}
      <div className={cn('divide-y divide-white/10', isDrawer ? 'flex-1' : '')}>
        {/* 1. Category & Subcategory */}
        <FilterAccordion
          title="Category"
          count={(draft.category ? 1 : 0) + (draft.subcategory ? 1 : 0)}
          defaultOpen
        >
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => handleSelectCategory('')}
              className={cn(
                'flex w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2 text-left text-sm font-medium transition-all cursor-pointer',
                !draft.category
                  ? 'border border-brand-cobalt-border bg-brand-cobalt-soft text-white'
                  : 'border border-transparent text-ink-secondary hover:bg-white/[0.05] hover:text-white'
              )}
            >
              <span>All Categories</span>
            </button>

            {categories.map((cat) => {
              const active = draft.category === cat.slug;
              return (
                <div key={cat.slug} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(cat.slug)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2 text-left text-sm font-medium transition-all cursor-pointer',
                      active
                        ? 'border border-brand-cobalt-border bg-brand-cobalt-soft text-white'
                        : 'border border-transparent text-ink-secondary hover:bg-white/[0.05] hover:text-white'
                    )}
                  >
                    <span>{cat.name}</span>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {cat.itemCount ?? 0}
                    </span>
                  </button>

                  {active && cat.subcategories?.length ? (
                    <div className="ml-3 space-y-1 border-l border-brand-violet-border/50 pl-3 pt-1 pb-1">
                      <button
                        type="button"
                        onClick={() => handleSelectSubcategory('')}
                        className={cn(
                          'flex w-full items-center justify-between rounded-[var(--radius-badge)] px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer',
                          !draft.subcategory
                            ? 'bg-white/10 text-brand-cyan font-semibold'
                            : 'text-ink-muted hover:text-white'
                        )}
                      >
                        <span>All {cat.name}</span>
                      </button>
                      {cat.subcategories.map((sub) => (
                        <button
                          key={sub.slug}
                          type="button"
                          onClick={() => handleSelectSubcategory(sub.slug)}
                          className={cn(
                            'flex w-full items-center justify-between rounded-[var(--radius-badge)] px-2.5 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer',
                            draft.subcategory === sub.slug
                              ? 'bg-white/10 text-brand-cyan font-semibold'
                              : 'text-ink-muted hover:text-white'
                          )}
                        >
                          <span>{sub.name}</span>
                          {typeof sub.itemCount === 'number' ? (
                            <span className="font-mono text-[11px] opacity-75">
                              {sub.itemCount}
                            </span>
                          ) : null}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </FilterAccordion>

        {/* 2. Price Range */}
        <FilterAccordion title="Price Range (INR)" count={priceFilterCount} defaultOpen>
          <PriceRangeFilter
            minPrice={draft.minPrice}
            maxPrice={draft.maxPrice}
            onChange={({ minPrice, maxPrice }) =>
              setDraft((prev) => ({ ...prev, minPrice, maxPrice }))
            }
          />
        </FilterAccordion>

        {/* 3. Physical Condition */}
        <FilterAccordion title="Condition" count={draft.conditions.length} defaultOpen>
          <div className="space-y-3">
            {CONDITION_ITEMS.map((item) => {
              const checked = draft.conditions.some(
                (c) => c.toLowerCase() === item.value.toLowerCase()
              );
              return (
                <Checkbox
                  key={item.value}
                  checked={checked}
                  onChange={() => toggleArrayValue('conditions', item.value)}
                  label={
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={cn('h-2 w-2 rounded-full', item.dotClass)}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                  }
                  description={item.summary}
                />
              );
            })}
          </div>
        </FilterAccordion>

        {/* 4. Brand */}
        <FilterAccordion title="Brand" count={draft.brands.length} defaultOpen>
          <div className="grid grid-cols-2 gap-x-2 gap-y-2.5">
            {visibleBrands.map((brand) => {
              const checked = draft.brands.some(
                (b) => b.toLowerCase() === brand.toLowerCase()
              );
              return (
                <Checkbox
                  key={brand}
                  checked={checked}
                  onChange={() => toggleArrayValue('brands', brand)}
                  label={brand}
                />
              );
            })}
          </div>

          {orderedBrands.extras.length > 0 ? (
            <button
              type="button"
              onClick={() => setShowAllBrands((prev) => !prev)}
              className="mt-3 text-xs font-semibold text-brand-cyan hover:underline cursor-pointer"
            >
              {showAllBrands
                ? 'Show core brands only'
                : `+ Show ${orderedBrands.extras.length} more brands`}
            </button>
          ) : null}
        </FilterAccordion>

        {/* 5. Availability */}
        <FilterAccordion
          title="Availability"
          count={draft.availability.length}
          defaultOpen
        >
          <div className="space-y-2.5">
            {AVAILABILITY_FILTER_OPTIONS.map((opt) => {
              const checked = draft.availability.includes(opt.value);
              return (
                <Checkbox
                  key={opt.value}
                  checked={checked}
                  onChange={() => toggleArrayValue('availability', opt.value)}
                  label={
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full',
                          AVAILABILITY_DOTS[opt.value] || 'bg-slate-400'
                        )}
                        aria-hidden="true"
                      />
                      <span>{opt.label}</span>
                    </span>
                  }
                  description={opt.description}
                />
              );
            })}
          </div>
        </FilterAccordion>

        {/* 6. Dynamic Category-Specific Specification Filters */}
        <FilterAccordion
          title="Specifications"
          icon={Cpu}
          count={activeSpecCount}
          defaultOpen
        >
          {!draft.category ? (
            <div className="rounded-[var(--radius-control)] border border-dashed border-brand-violet-border/60 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-ink-secondary">
              <div className="mb-1 flex items-center gap-1.5 font-semibold text-brand-cyan">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dynamic Hardware Filters</span>
              </div>
              Select a category above (such as Laptops, Desktops, Monitors, Graphics Cards, or
              RAM &amp; Storage) to unlock specification filters.
            </div>
          ) : dynamicSpecFacets.length === 0 ? (
            <p className="rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-3 text-xs leading-relaxed text-ink-muted">
              Use Subcategory, Brand, Condition, and Price filters to refine{' '}
              <span className="text-white font-medium">
                {selectedCategoryObj?.name || draft.category}
              </span>
              .
            </p>
          ) : (
            <div className="space-y-4">
              {dynamicSpecFacets.map((group) => {
                const selectedValues = draft.specs?.[group.key] || [];
                return (
                  <div
                    key={group.key}
                    className="rounded-[var(--radius-control)] border border-white/10 bg-white/[0.025] p-3"
                  >
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                        {group.label}
                      </span>
                      {selectedValues.length > 0 ? (
                        <span className="font-mono text-[11px] font-bold text-white">
                          {selectedValues.length} selected
                        </span>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      {group.options.map((opt) => {
                        const checked = selectedValues.some(
                          (v) => v.toLowerCase() === opt.value.toLowerCase()
                        );
                        return (
                          <div
                            key={opt.value}
                            className="flex items-center justify-between gap-2"
                          >
                            <Checkbox
                              checked={checked}
                              onChange={() => toggleSpecValue(group.key, opt.value)}
                              label={opt.label}
                            />
                            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                              ({opt.count})
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </FilterAccordion>
      </div>

      {/* Action Controls: Apply Filters & Clear All */}
      <div
        className={cn(
          'mt-4 flex flex-col gap-2.5 border-t border-white/12 pt-4',
          isDrawer && 'sticky bottom-0 bg-[#0b1328]/95 pb-1 backdrop-blur-md'
        )}
      >
        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          leftIcon={<Filter className="h-4 w-4" />}
        >
          <span>
            Apply Filters
            {draftFilterCount > 0 ? ` (${draftFilterCount})` : ''}
          </span>
          {hasUnappliedChanges ? (
            <span
              className="ml-1 inline-block h-2 w-2 rounded-full bg-brand-cyan animate-pulse"
              aria-label="Unapplied changes"
            />
          ) : null}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          fullWidth
          onClick={handleClear}
          disabled={draftFilterCount === 0 && !appliedState.q}
        >
          Clear All Filters
        </Button>
      </div>
    </form>
  );
}
