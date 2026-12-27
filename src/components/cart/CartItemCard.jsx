import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookmarkPlus,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';
import { calculateItemSubtotal } from '@/utils/cartPricing';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { AvailabilityIndicator } from '@/components/product/AvailabilityIndicator';
import { cn } from '@/utils/cn';

export function CartItemCard({
  item,
  onIncrement,
  onDecrement,
  onAdjustToStock,
  onRemove,
  onSaveForLater,
}) {
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    },
    []
  );

  const subtotal = calculateItemSubtotal(item);
  const stock = Math.max(0, Number(item.stock) || 0);
  const isUnavailable = Boolean(item.isUnavailable) || stock <= 0;
  const exceedsStock = Boolean(item.exceedsStock) || (!isUnavailable && item.quantity > stock);

  const triggerWithExit = (callback) => {
    if (isExiting) return;
    setIsExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      callback?.();
    }, 200);
  };

  return (
    <article
      className={cn(
        'glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] p-4 sm:p-6 transition-all duration-200 ease-[var(--ease-sport)]',
        isUnavailable
          ? 'border-status-error-border/60 bg-[#1a1126]/80'
          : exceedsStock
            ? 'border-status-warning-border/65'
            : 'hover:border-brand-cobalt/55',
        isExiting && 'scale-[0.97] opacity-0'
      )}
    >
      {/* Stock or Availability Warning Banner */}
      {isUnavailable ? (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-3.5 py-2.5 text-xs font-medium text-rose-100 sm:text-sm"
        >
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-status-error" aria-hidden="true" />
            <span>{item.unavailableReason || 'This unit is currently unavailable.'}</span>
          </span>
          <button
            type="button"
            onClick={() => triggerWithExit(() => onRemove?.(item.id))}
            className="font-semibold text-white underline hover:text-brand-cyan cursor-pointer"
          >
            Remove
          </button>
        </div>
      ) : exceedsStock ? (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-control)] border border-status-warning-border bg-status-warning-bg px-3.5 py-2.5 text-xs font-medium text-amber-100 sm:text-sm"
        >
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-status-warning" aria-hidden="true" />
            <span>
              Quantity ({item.quantity}) exceeds available stock ({stock}).
            </span>
          </span>
          <button
            type="button"
            onClick={() => onAdjustToStock?.(item.id, stock)}
            className="rounded-[var(--radius-badge)] bg-amber-400/20 px-2.5 py-1 font-semibold text-amber-200 transition-colors hover:bg-amber-400/35 cursor-pointer"
          >
            Adjust to {stock}
          </button>
        </div>
      ) : null}

      <div className="flex flex-col gap-5 sm:flex-row">
        {/* Product Thumbnail */}
        <Link
          to={`/products/${item.id}`}
          className={cn(
            'group relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[var(--radius-card)] border border-white/12 sm:w-40 md:w-44',
            item.imageFit === 'contain'
              ? 'hardware-studio-stage flex items-center justify-center p-3'
              : 'bg-[#070b18]'
          )}
        >
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className={cn(
                'transition-transform duration-500 ease-[var(--ease-apple)]',
                item.imageFit === 'contain'
                  ? 'hardware-cutout-float max-h-full max-w-full object-contain group-hover:-translate-y-1 group-hover:scale-[1.07]'
                  : 'h-full w-full object-cover group-hover:scale-105'
              )}
            />
          ) : null}
        </Link>

        {/* Details, Price & Controls */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                  {item.brand}
                </span>
                {item.model ? (
                  <>
                    <span className="text-ink-muted" aria-hidden="true">·</span>
                    <span className="font-mono text-xs text-ink-muted">{item.model}</span>
                  </>
                ) : null}
              </div>

              <Link
                to={`/products/${item.id}`}
                className="mt-1.5 block font-[var(--font-display)] text-lg font-bold leading-snug text-white transition-colors hover:text-brand-cyan sm:text-xl"
              >
                {item.name}
              </Link>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <ConditionBadge condition={item.condition} size="sm" showGradeCode />
                <AvailabilityIndicator status={item.status} stock={stock} />
                {!isUnavailable ? (
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    ({stock} available)
                  </span>
                ) : null}
              </div>
            </div>

            {/* Unit Price & Item Subtotal */}
            <div className="flex flex-row items-baseline justify-between gap-4 border-t border-white/10 pt-3 md:flex-col md:items-end md:border-t-0 md:pt-0 md:text-right tabular-nums">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Unit Price
                </p>
                <p className="font-mono text-sm font-semibold text-slate-200">
                  {formatCurrency(item.price)}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Subtotal
                </p>
                <p
                  key={subtotal}
                  className={cn(
                    'font-[var(--font-display)] text-xl font-bold sm:text-2xl',
                    isUnavailable ? 'text-ink-muted line-through' : 'text-white'
                  )}
                >
                  {formatCurrency(subtotal)}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Quantity Controls + Save for Later + Remove */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            {/* Quantity Stepper */}
            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center rounded-[var(--radius-control)] border border-white/18 bg-[#091124]">
                <button
                  type="button"
                  disabled={isUnavailable || item.quantity <= 1}
                  onClick={() => onDecrement?.(item.id)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  key={item.quantity}
                  aria-live="polite"
                  className="animate-badge-pop inline-flex min-w-10 items-center justify-center font-mono text-sm font-bold text-white tabular-nums"
                >
                  {item.quantity}
                </span>
                <button
                  type="button"
                  disabled={isUnavailable || item.quantity >= stock}
                  onClick={() => onIncrement?.(item.id, stock)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {!isUnavailable && item.quantity >= stock ? (
                <span className="font-mono text-[11px] font-semibold text-status-warning">
                  Max stock reached
                </span>
              ) : null}
            </div>

            {/* Save for Later & Remove Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => triggerWithExit(() => onSaveForLater?.(item))}
                className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-control)] border border-brand-violet-border/60 bg-brand-violet-soft/60 px-3.5 text-xs font-semibold text-slate-100 transition-all hover:border-brand-cyan hover:bg-brand-cobalt/25 hover:text-white cursor-pointer sm:text-sm"
              >
                <BookmarkPlus className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                <span>Save for Later</span>
              </button>

              <button
                type="button"
                onClick={() => triggerWithExit(() => onRemove?.(item.id))}
                aria-label={`Remove ${item.name} from cart`}
                className="inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-control)] border border-white/15 bg-white/[0.04] px-3.5 text-xs font-semibold text-ink-secondary transition-all hover:border-status-error-border hover:bg-status-error-bg hover:text-status-error cursor-pointer sm:text-sm"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
