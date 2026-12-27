import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Trash2 } from 'lucide-react';
import { AVAILABILITY_STATES } from '@/constants/conditions';
import { isProductPurchasable } from '@/hooks/useCart';
import { useTilt3D } from '@/hooks/useTilt3D';
import { Button } from '@/components/common/Button';
import { ProductImageContainer } from '@/components/product/ProductImageContainer';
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
  const tiltRef = useTilt3D({ maxTilt: 3.8, liftPx: 5 });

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
      ref={tiltRef}
      className={cn(
        'floating-showcase group relative flex h-full flex-col overflow-visible transition-all duration-200 ease-[var(--ease-sport)]',
        !purchasable && 'opacity-80',
        isExiting && 'scale-[0.95] opacity-0'
      )}
    >
      {/* Floating Hardware Stage */}
      <Link to={`/products/${product.id}`} className="relative z-10 block focus:outline-none">
        <ProductImageContainer
          src={product.image}
          alt={product.name}
          category={product.category}
          itemId={product.id}
          aspectRatio="4:3"
          imageFit={product.imageFit || 'cover'}
          topLeft={<ConditionBadge condition={product.condition} size="sm" showGradeCode />}
          topRight={
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                triggerWithExit(() => onRemove?.(product.id));
              }}
              aria-label={`Remove ${product.name} from wishlist`}
              title="Remove from wishlist"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#303744] bg-[#151923]/90 text-[#b8c0cc] backdrop-blur-md transition-all hover:border-status-error-border hover:bg-status-error-bg hover:text-status-error cursor-pointer"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          }
        />
      </Link>

      <div aria-hidden="true" className="floating-horizon relative z-10 my-1 w-full" />

      {/* Unboxed Floating Info */}
      <div className="relative z-10 flex flex-1 flex-col px-1.5 pt-3.5 pb-1 transition-transform duration-300 ease-[var(--ease-apple)] group-hover:-translate-y-0.5 sm:px-2">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-xs font-bold uppercase tracking-wider text-[#3984ff]">
            {product.brand}
          </span>
          {product.model ? (
            <span className="truncate font-mono text-xs text-ink-muted">{product.model}</span>
          ) : null}
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mt-2 line-clamp-2 font-display text-lg font-bold leading-snug text-[#f5f6fa] transition-colors group-hover:text-[#3984ff] sm:text-xl"
        >
          {product.name}
        </Link>

        {product.specs?.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.specs.slice(0, 3).map((spec) => (
              <span
                key={spec}
                className="rounded-[var(--radius-badge)] border border-[#303744]/75 bg-[#12151d]/55 px-2 py-0.5 font-sans text-xs font-medium text-[#929baa]"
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
        <div className="mt-auto space-y-2.5 border-t border-white/[0.08] pt-4">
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
            className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[var(--radius-control)] border border-[#303744] bg-[#151923]/80 font-sans text-sm font-bold text-[#c5cbd5] transition-colors hover:border-[#3984ff]/75 hover:bg-[#192338] hover:text-white"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
