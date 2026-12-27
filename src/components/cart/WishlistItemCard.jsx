import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Trash2 } from 'lucide-react';
import { AVAILABILITY_STATES } from '@/constants/conditions';
import { isProductPurchasable } from '@/hooks/useCart';
import { Button } from '@/components/common/Button';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { AvailabilityIndicator } from '@/components/product/AvailabilityIndicator';
import { PriceDisplay } from '@/components/product/PriceDisplay';
import { cn } from '@/utils/cn';

export function WishlistItemCard({
  product,
  onRemove,
  onMoveToCart,
}) {
  const [isExiting, setIsExiting] = useState(false);
  const exitTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    },
    []
  );

  const purchasable = isProductPurchasable(product);
  const stock = Math.max(0, Number(product.stock) || 0);

  const unavailableLabel =
    product.status === AVAILABILITY_STATES.RESERVED ? 'Reserved' : 'Sold Out';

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
        'glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] transition-all duration-200 ease-[var(--ease-sport)]',
        !purchasable && 'opacity-85',
        isExiting && 'scale-[0.95] opacity-0'
      )}
    >
      {/* Image Header */}
      <div
        className={cn(
          'relative aspect-[4/3] w-full overflow-hidden border-b border-white/10',
          product.imageFit === 'contain' ? 'hardware-studio-stage' : 'bg-[#070b18]'
        )}
      >
        <Link
          to={`/products/${product.id}`}
          className={cn(
            'block h-full w-full',
            product.imageFit === 'contain' && 'flex items-center justify-center p-4'
          )}
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className={cn(
                'transition-transform duration-500 ease-[var(--ease-apple)]',
                product.imageFit === 'contain'
                  ? 'hardware-cutout-float max-h-full max-w-full object-contain group-hover:-translate-y-1 group-hover:scale-[1.07]'
                  : 'h-full w-full object-cover group-hover:scale-105'
              )}
            />
          ) : null}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3">
          <ConditionBadge condition={product.condition} size="sm" showGradeCode />
        </div>

        <button
          type="button"
          onClick={() => triggerWithExit(() => onRemove?.(product.id))}
          aria-label={`Remove ${product.name} from wishlist`}
          title="Remove from wishlist"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080d1b]/82 text-ink-secondary backdrop-blur-md transition-all hover:border-status-error-border hover:bg-status-error-bg hover:text-status-error cursor-pointer"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
            {product.brand}
          </span>
          {product.model ? (
            <span className="truncate font-mono text-xs text-ink-muted">{product.model}</span>
          ) : null}
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mt-2 line-clamp-2 font-[var(--font-display)] text-lg font-bold leading-snug text-white transition-colors group-hover:text-brand-cobalt-light sm:text-xl"
        >
          {product.name}
        </Link>

        {product.specs?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.specs.slice(0, 3).map((spec) => (
              <span
                key={spec}
                className="rounded-[var(--radius-badge)] border border-brand-violet-border/60 bg-white/[0.05] px-2 py-0.5 font-mono text-xs text-slate-200"
              >
                {spec}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <AvailabilityIndicator status={product.status} stock={stock} />
          <PriceDisplay
            price={product.price}
            originalPrice={product.originalPrice}
            size="md"
          />
        </div>

        {/* Actions: Move to Cart + View Details */}
        <div className="mt-auto space-y-2.5 border-t border-white/12 pt-4">
          <Button
            variant={purchasable ? 'primary' : 'outline'}
            size="md"
            fullWidth
            disabled={!purchasable}
            leftIcon={<ShoppingCart className="h-4.5 w-4.5" />}
            onClick={() => onMoveToCart?.(product)}
          >
            {purchasable ? 'Move to Cart' : unavailableLabel}
          </Button>

          <Link
            to={`/products/${product.id}`}
            className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-white/15 bg-white/[0.04] font-[var(--font-display)] text-sm font-semibold text-slate-200 transition-colors hover:border-brand-cobalt hover:text-white"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
