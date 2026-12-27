import { X } from 'lucide-react';
import {
  AVAILABILITY_FILTER_OPTIONS,
  CATALOGUE_PRICE_BOUNDS,
  getCategoryBySlug,
  getSpecFiltersForSelection,
  getSubcategoryBySlug,
} from '@/constants/categories';
import { formatCurrency } from '@/utils/formatters';

export function ActiveFilterChips({ state, onRemoveFilter, onClearAll }) {
  const chips = [];

  if (state.q) {
    chips.push({ id: 'q', label: `Search: "${state.q}"`, type: 'q' });
  }

  if (state.category) {
    const cat = getCategoryBySlug(state.category);
    chips.push({
      id: `cat-${state.category}`,
      label: `Category: ${cat?.name || state.category}`,
      type: 'category',
    });
  }

  if (state.subcategory) {
    const sub = getSubcategoryBySlug(state.category, state.subcategory);
    chips.push({
      id: `sub-${state.subcategory}`,
      label: `Type: ${sub?.name || state.subcategory}`,
      type: 'subcategory',
    });
  }

  const hasMin = state.minPrice !== null && state.minPrice > CATALOGUE_PRICE_BOUNDS.MIN;
  const hasMax = state.maxPrice !== null && state.maxPrice < CATALOGUE_PRICE_BOUNDS.MAX;
  if (hasMin || hasMax) {
    const minStr = hasMin ? formatCurrency(state.minPrice) : formatCurrency(0);
    const maxStr = hasMax
      ? formatCurrency(state.maxPrice)
      : `${formatCurrency(CATALOGUE_PRICE_BOUNDS.MAX)}+`;
    chips.push({
      id: 'price-range',
      label: `Price: ${minStr} – ${maxStr}`,
      type: 'price',
    });
  }

  state.conditions.forEach((cond) => {
    chips.push({
      id: `cond-${cond}`,
      label: `Condition: ${cond}`,
      type: 'condition',
      value: cond,
    });
  });

  state.brands.forEach((brand) => {
    chips.push({
      id: `brand-${brand}`,
      label: `Brand: ${brand}`,
      type: 'brand',
      value: brand,
    });
  });

  state.availability.forEach((avail) => {
    const match = AVAILABILITY_FILTER_OPTIONS.find((opt) => opt.value === avail);
    chips.push({
      id: `avail-${avail}`,
      label: match?.label || avail,
      type: 'availability',
      value: avail,
    });
  });

  const specSchema = getSpecFiltersForSelection(state.category, state.subcategory);
  Object.entries(state.specs || {}).forEach(([specKey, values]) => {
    const def = specSchema.find((s) => s.key === specKey);
    const keyLabel = def?.label || specKey;
    values.forEach((val) => {
      chips.push({
        id: `spec-${specKey}-${val}`,
        label: `${keyLabel}: ${val}`,
        type: 'spec',
        value: val,
        specKey,
      });
    });
  });

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted mr-1">
        Active ({chips.length}):
      </span>

      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={() => onRemoveFilter?.(chip.type, chip.value, chip.specKey)}
          aria-label={`Remove filter ${chip.label}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-cobalt-border bg-brand-cobalt-soft px-3 py-1 text-xs font-semibold text-white transition-all hover:border-brand-cyan hover:bg-brand-cobalt/30 cursor-pointer"
        >
          <span>{chip.label}</span>
          <X className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
        </button>
      ))}

      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 rounded-[var(--radius-badge)] px-2.5 py-1 text-xs font-semibold text-status-error transition-colors hover:bg-status-error-bg cursor-pointer"
      >
        Clear All
      </button>
    </div>
  );
}
