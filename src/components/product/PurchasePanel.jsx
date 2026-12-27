import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Zap,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { AVAILABILITY_STATES } from '@/constants/conditions';
import { isProductPurchasable, useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { Button } from '@/components/common/Button';
import { ConditionBadge } from './ConditionBadge';
import { PriceDisplay } from './PriceDisplay';
import { AvailabilityIndicator } from './AvailabilityIndicator';
import { cn } from '@/utils/cn';

export function PurchasePanel({
  product,
  categoryName = '',
  onScrollToCondition,
  className = '',
}) {
  const navigate = useNavigate();
  const { addToCart, getItemQuantity } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const purchasable = isProductPurchasable(product);
  const totalStock = Math.max(0, Number(product?.stock) || 0);
  const inCartQty = getItemQuantity(product?.id);
  const remainingStock = Math.max(0, totalStock - inCartQty);

  const [quantity, setQuantity] = useState(1);

  // Reset quantity cleanly when switching products or when remaining stock shrinks
  useEffect(() => {
    setQuantity((prev) => {
      if (remainingStock <= 0) return 1;
      return Math.min(Math.max(1, prev), remainingStock);
    });
  }, [product?.id, remainingStock]);

  const wishlisted = isWishlisted(product?.id);

  const handleDecrease = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrease = () =>
    setQuantity((q) => Math.min(Math.max(1, remainingStock), q + 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    if (!purchasable) return;
    if (remainingStock > 0) {
      const result = addToCart(product, quantity, { silent: false });
      if (!result.ok && inCartQty <= 0) return;
    }
    navigate(ROUTES.CHECKOUT);
  };

  const unavailableLabel =
    product.status === AVAILABILITY_STATES.RESERVED
      ? 'Currently Reserved'
      : 'Currently Out of Stock / Sold';

  return (
    <div
      className={cn(
        'glass-card flex flex-col rounded-[var(--radius-card-lg)] border-brand-violet-border/50 p-6 sm:p-8',
        className
      )}
    >
      {/* Brand, Model & Product ID Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-sm font-bold uppercase tracking-[0.14em] text-brand-cyan">
          {product.brand}
        </span>
        <span className="rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink-muted">
          ID: {product.id}
        </span>
      </div>

      {/* Prominent Product Name */}
      <h1 className="mt-3 font-[var(--font-display)] text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-4xl xl:text-[40px]">
        {product.name}
      </h1>

      {/* Model Number & SKU Strip */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-ink-muted sm:text-sm">
        {product.model ? (
          <span>
            Model: <strong className="font-semibold text-slate-200">{product.model}</strong>
          </span>
        ) : null}
        {product.sku ? (
          <span>
            SKU: <strong className="font-semibold text-slate-200">{product.sku}</strong>
          </span>
        ) : null}
      </div>

      {/* Interactive Physical Condition Strip */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <ConditionBadge
          condition={product.condition}
          size="md"
          showGradeCode
          className="transition-transform duration-200 hover:scale-105"
        />
        <button
          type="button"
          onClick={onScrollToCondition}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan transition-colors hover:text-white cursor-pointer"
        >
          <span>Inspect Condition Report</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Prominent INR Price Block */}
      <div className="mt-6 rounded-[var(--radius-card)] border border-brand-cobalt-border/45 bg-gradient-to-br from-brand-cobalt/[0.12] via-[#0c1530]/85 to-brand-violet/[0.12] p-5">
        <PriceDisplay
          price={product.price}
          originalPrice={product.originalPrice}
          showDiscount
          size="lg"
        />
        <p className="mt-2 text-sm text-ink-secondary">
          INR price · Individually tracked unit
        </p>

        {/* Live Availability & Stock Status */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
          <AvailabilityIndicator status={product.status} stock={totalStock} />
          {purchasable ? (
            <span className="font-mono text-xs font-bold text-slate-200 tabular-nums">
              {inCartQty > 0
                ? `${inCartQty} in cart · ${remainingStock} more available`
                : `${totalStock} verified ${totalStock === 1 ? 'unit' : 'units'} ready`}
            </span>
          ) : (
            <span className="font-mono text-xs font-bold text-status-error">
              0 units available
            </span>
          )}
        </div>
      </div>

      {/* Quick Core Spec Pills */}
      {product.specs?.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {product.specs.map((spec) => (
            <span
              key={spec}
              className="rounded-[var(--radius-badge)] border border-brand-violet-border/60 bg-white/[0.05] px-3 py-1.5 font-mono text-xs font-semibold text-slate-100 sm:text-sm"
            >
              {spec}
            </span>
          ))}
        </div>
      ) : null}

      {/* Purchase Controls OR Unavailable Notice */}
      <div className="mt-7 space-y-4">
        {!purchasable ? (
          <div className="space-y-4 rounded-[var(--radius-control)] border border-status-error-border/60 bg-status-error-bg/60 p-4.5">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-status-error"
                aria-hidden="true"
              />
              <div>
                <p className="font-[var(--font-display)] text-base font-bold text-white">
                  {unavailableLabel}
                </p>
                <p className="mt-1 text-sm text-rose-100/90">
                  Second-hand hardware is tracked per individual unit and cannot be ordered once
                  sold or reserved.
                </p>
              </div>
            </div>

            <Link
              to={
                product.category
                  ? `${ROUTES.PRODUCTS}?category=${encodeURIComponent(product.category)}&availability=in_stock,limited_stock`
                  : ROUTES.PRODUCTS
              }
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-control)] border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition-all hover:border-brand-cyan hover:bg-brand-cobalt/30"
            >
              <span>Browse Available {categoryName || 'Hardware'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            {/* Quantity Selector (Strictly capped to remaining available stock) */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Quantity
                </span>
                <p className="text-xs text-ink-secondary">
                  Max {remainingStock > 0 ? remainingStock : totalStock} per stock limit
                </p>
              </div>

              <div className="inline-flex items-center rounded-[var(--radius-control)] border border-white/18 bg-[#091124]">
                <button
                  type="button"
                  onClick={handleDecrease}
                  disabled={remainingStock <= 0 || quantity <= 1}
                  aria-label="Decrease quantity"
                  className="inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="inline-flex min-w-12 items-center justify-center font-mono text-base font-bold text-white tabular-nums"
                >
                  {remainingStock > 0 ? quantity : 0}
                </span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  disabled={remainingStock <= 0 || quantity >= remainingStock}
                  aria-label="Increase quantity"
                  className="inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Cart Limit Helper when user already placed all stock into cart */}
            {remainingStock === 0 && inCartQty > 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-4 py-3 text-sm text-white">
                <span>All {totalStock} available unit(s) are already in your cart.</span>
                <Link
                  to={ROUTES.CART}
                  className="font-semibold text-brand-cyan underline hover:text-white"
                >
                  View Cart
                </Link>
              </div>
            ) : null}

            {/* Primary & Buy Now CTAs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button
                variant="primary"
                size="lg"
                magnetic
                fullWidth
                disabled={remainingStock <= 0}
                leftIcon={<ShoppingCart className="h-5 w-5" />}
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>

              <Button
                variant="secondary"
                size="lg"
                magnetic
                fullWidth
                leftIcon={<Zap className="h-5 w-5" />}
                onClick={handleBuyNow}
              >
                Buy Now
              </Button>
            </div>
          </>
        )}

        {/* Shared Wishlist Toggle Button (Available even on sold/reserved items to save for reference) */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-pressed={wishlisted}
          className={cn(
            'inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[var(--radius-control)] border font-[var(--font-display)] text-[16px] font-semibold transition-all duration-200 cursor-pointer',
            wishlisted
              ? 'border-status-error-border bg-status-error-bg text-rose-200 hover:bg-rose-900/60'
              : 'border-white/18 bg-white/[0.045] text-white hover:border-brand-cobalt hover:bg-brand-cobalt/15'
          )}
        >
          <Heart
            className={cn(
              'h-5 w-5 transition-transform duration-200',
              wishlisted && 'fill-status-error text-status-error scale-110'
            )}
            aria-hidden="true"
          />
          <span>{wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
        </button>
      </div>
    </div>
  );
}
