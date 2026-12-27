import { CATALOGUE_PRICE_BOUNDS } from '@/constants/categories';
import { formatCurrency } from '@/utils/formatters';

export function PriceRangeFilter({ minPrice, maxPrice, onChange }) {
  const minLimit = CATALOGUE_PRICE_BOUNDS.MIN;
  const maxLimit = CATALOGUE_PRICE_BOUNDS.MAX;
  const step = CATALOGUE_PRICE_BOUNDS.STEP;

  const currentMin =
    minPrice !== null && minPrice !== '' && !Number.isNaN(Number(minPrice))
      ? Math.max(minLimit, Math.min(Number(minPrice), maxLimit))
      : minLimit;
  const currentMax =
    maxPrice !== null && maxPrice !== '' && !Number.isNaN(Number(maxPrice))
      ? Math.max(minLimit, Math.min(Number(maxPrice), maxLimit))
      : maxLimit;

  const safeMin = Math.min(currentMin, currentMax);
  const safeMax = Math.max(currentMin, currentMax);

  const leftPct = ((safeMin - minLimit) / (maxLimit - minLimit)) * 100;
  const rightPct = 100 - ((safeMax - minLimit) / (maxLimit - minLimit)) * 100;

  const handleMinSlider = (event) => {
    const nextMin = Math.min(Number(event.target.value), safeMax - step);
    onChange?.({
      minPrice: nextMin <= minLimit ? null : Math.max(minLimit, nextMin),
      maxPrice: safeMax >= maxLimit ? null : safeMax,
    });
  };

  const handleMaxSlider = (event) => {
    const nextMax = Math.max(Number(event.target.value), safeMin + step);
    onChange?.({
      minPrice: safeMin <= minLimit ? null : safeMin,
      maxPrice: nextMax >= maxLimit ? null : Math.min(maxLimit, nextMax),
    });
  };

  const handleMinInput = (event) => {
    const raw = event.target.value;
    if (raw === '') {
      onChange?.({ minPrice: null, maxPrice: maxPrice ?? null });
      return;
    }
    const parsed = Math.max(minLimit, Math.min(Number(raw) || 0, maxLimit));
    onChange?.({ minPrice: parsed, maxPrice: maxPrice ?? null });
  };

  const handleMaxInput = (event) => {
    const raw = event.target.value;
    if (raw === '') {
      onChange?.({ minPrice: minPrice ?? null, maxPrice: null });
      return;
    }
    const parsed = Math.max(minLimit, Math.min(Number(raw) || 0, maxLimit));
    onChange?.({ minPrice: minPrice ?? null, maxPrice: parsed });
  };

  return (
    <div className="space-y-4">
      {/* Live Formatted Range Readout */}
      <div className="flex items-center justify-between font-mono text-xs font-bold text-brand-cyan tabular-nums">
        <span>{formatCurrency(safeMin)}</span>
        <span className="text-ink-muted">—</span>
        <span>{formatCurrency(safeMax)}</span>
      </div>

      {/* Dual Range Slider Track */}
      <div className="relative flex h-6 items-center">
        <div className="h-1.5 w-full rounded-full bg-white/12" />
        <div
          aria-hidden="true"
          className="absolute h-1.5 rounded-full bg-gradient-to-r from-[#3478ff] to-[#7846e8]"
          style={{ left: `${leftPct}%`, right: `${rightPct}%` }}
        />
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={step}
          value={safeMin}
          onChange={handleMinSlider}
          aria-label="Minimum price slider"
          className="range-slider-thumb absolute inset-0 w-full"
        />
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step={step}
          value={safeMax}
          onChange={handleMaxSlider}
          aria-label="Maximum price slider"
          className="range-slider-thumb absolute inset-0 w-full"
        />
      </div>

      {/* Numeric Min / Max Inputs */}
      <div className="grid grid-cols-2 gap-2.5">
        <label className="flex flex-col gap-1 text-xs text-ink-muted">
          <span>Min (₹)</span>
          <input
            type="number"
            min={minLimit}
            max={maxLimit}
            step={step}
            placeholder="0"
            value={minPrice ?? ''}
            onChange={handleMinInput}
            className="h-9.5 w-full rounded-[var(--radius-control)] border border-white/16 bg-[#091124] px-2.5 font-mono text-xs text-white placeholder:text-ink-muted focus:border-brand-cobalt focus:outline-none tabular-nums"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-ink-muted">
          <span>Max (₹)</span>
          <input
            type="number"
            min={minLimit}
            max={maxLimit}
            step={step}
            placeholder="100000"
            value={maxPrice ?? ''}
            onChange={handleMaxInput}
            className="h-9.5 w-full rounded-[var(--radius-control)] border border-white/16 bg-[#091124] px-2.5 font-mono text-xs text-white placeholder:text-ink-muted focus:border-brand-cobalt focus:outline-none tabular-nums"
          />
        </label>
      </div>
    </div>
  );
}
