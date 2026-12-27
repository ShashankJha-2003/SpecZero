import { Link } from 'react-router-dom';
import { ArrowRight, Shield, ShoppingCart } from 'lucide-react';
import { AVAILABILITY_STATES } from '@/constants/conditions';
import { calculateDiscountPercent } from '@/utils/formatters';
import { useTilt3D } from '@/hooks/useTilt3D';
import { Button } from '@/components/common/Button';
import { ProductImageContainer } from './ProductImageContainer';
import { ConditionBadge } from './ConditionBadge';
import { DiscountLabel } from './DiscountLabel';
import { WishlistButton } from './WishlistButton';
import { AvailabilityIndicator } from './AvailabilityIndicator';
import { PriceDisplay } from './PriceDisplay';
import { cn } from '@/utils/cn';

export function ProductCard({
  product,
  actionVariant = 'cart',
  enableTilt = true,
  compactMobile = false,
  isWishlisted = false,
  cartQuantity = 0,
  onToggleWishlist,
  onAddToCart,
  className = '',
}) {
  const {
    id,
    sku,
    name,
    brand,
    model = '',
    condition,
    price,
    originalPrice,
    stock = 0,
    status = AVAILABILITY_STATES.AVAILABLE,
    image,
    imageFit = 'cover',
    specs = [],
    warranty = '',
  } = product;

  const isUnavailable =
    status === AVAILABILITY_STATES.SOLD ||
    status === AVAILABILITY_STATES.RESERVED ||
    Number(stock) <= 0;

  const tiltRef = useTilt3D({ maxTilt: 4, liftPx: 6, disabled: !enableTilt });
  const discountPercent = calculateDiscountPercent(price, originalPrice);

  const cartCtaLabel =
    status === AVAILABILITY_STATES.RESERVED
      ? 'Reserved'
      : status === AVAILABILITY_STATES.SOLD || Number(stock) <= 0
        ? 'Sold Out'
        : 'Add to Cart';

  return (
    <article
      ref={tiltRef}
      className={cn(
        'glass-card tilt-card group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)]',
        'hover:border-brand-cobalt/65 hover:shadow-[var(--shadow-card-hover)]',
        isUnavailable && actionVariant === 'cart' && 'opacity-85',
        className
      )}
    >
      <Link to={`/products/${id}`} className="block focus:outline-none">
        <ProductImageContainer
          src={image}
          alt={name}
          aspectRatio="4:3"
          imageFit={imageFit}
          interactive={!isUnavailable || actionVariant === 'details'}
          topLeft={
            <>
              <ConditionBadge
                condition={condition}
                size={compactMobile ? 'sm' : 'md'}
                className={compactMobile ? 'sm:px-3 sm:py-1 sm:text-xs' : ''}
              />
              {discountPercent > 0 ? <DiscountLabel percentage={discountPercent} /> : null}
            </>
          }
          topRight={
            onToggleWishlist ? (
              <WishlistButton
                isWishlisted={isWishlisted}
                onToggle={() => onToggleWishlist(product)}
                productName={name}
              />
            ) : null
          }
        />
      </Link>

      <div
        className={cn(
          'flex flex-1 flex-col',
          compactMobile ? 'p-3 sm:p-5 lg:p-6' : 'p-5 sm:p-6'
        )}
      >
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          <span
            className={cn(
              'font-mono font-bold uppercase tracking-wider text-brand-cyan truncate',
              compactMobile ? 'text-[11px] sm:text-[13px]' : 'text-[13px]'
            )}
          >
            {brand}
          </span>
          {model ? (
            <span
              className={cn(
                'truncate font-mono text-ink-muted',
                compactMobile ? 'hidden sm:inline sm:text-[13px]' : 'text-[13px]'
              )}
            >
              {model}
            </span>
          ) : sku ? (
            <span
              className={cn(
                'font-mono text-ink-muted shrink-0',
                compactMobile ? 'hidden sm:inline sm:text-[13px]' : 'text-[13px]'
              )}
            >
              {sku}
            </span>
          ) : null}
        </div>

        <Link
          to={`/products/${id}`}
          className={cn(
            'line-clamp-2 font-[var(--font-display)] font-bold leading-snug text-white transition-colors group-hover:text-brand-cobalt-light',
            compactMobile
              ? 'mt-1.5 text-[14px] sm:mt-2.5 sm:text-[21px] xl:text-[23px]'
              : 'mt-2.5 text-[22px] xl:text-[24px]'
          )}
        >
          {name}
        </Link>

        {specs.length > 0 ? (
          <div
            className={cn(
              'flex flex-wrap',
              compactMobile ? 'mt-2 gap-1 sm:mt-4 sm:gap-2' : 'mt-4 gap-2'
            )}
          >
            {specs.slice(0, 3).map((spec, idx) => (
              <span
                key={spec}
                className={cn(
                  'rounded-[var(--radius-badge)] border border-brand-violet-border/60 bg-white/[0.055] font-mono font-normal text-slate-200',
                  compactMobile
                    ? cn(
                        'px-1.5 py-0.5 text-[10.5px] sm:px-2.5 sm:py-1 sm:text-[14px] xl:text-[15px]',
                        idx === 2 && 'hidden sm:inline-block'
                      )
                    : 'px-2.5 py-1 text-[14px] xl:text-[15px]'
                )}
              >
                {spec}
              </span>
            ))}
          </div>
        ) : null}

        <div
          className={cn(
            'flex flex-wrap items-center justify-between gap-2 text-sm',
            compactMobile ? 'mb-3 mt-2.5 sm:mb-4 sm:mt-4' : 'mb-4 mt-4'
          )}
        >
          <AvailabilityIndicator status={status} stock={stock} />
          {warranty ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted">
              <Shield className="h-3.5 w-3.5 text-brand-cobalt-light shrink-0" aria-hidden="true" />
              <span>{warranty}</span>
            </span>
          ) : null}
        </div>

        <div
          className={cn(
            'mt-auto border-t border-white/12',
            compactMobile
              ? 'flex flex-col gap-2.5 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pt-4'
              : 'flex flex-wrap items-center justify-between gap-3 pt-4'
          )}
        >
          <PriceDisplay
            price={price}
            originalPrice={originalPrice}
            size={compactMobile ? 'sm' : 'md'}
            className={compactMobile ? '[&>span:first-child]:text-[17px] sm:[&>span:first-child]:text-2xl' : ''}
          />

          {actionVariant === 'details' ? (
            <div
              className={cn(
                'flex items-center gap-2',
                compactMobile ? 'w-full sm:w-auto' : ''
              )}
            >
              {onAddToCart ? (
                <button
                  type="button"
                  disabled={isUnavailable}
                  onClick={() => onAddToCart(product)}
                  title={
                    isUnavailable
                      ? cartCtaLabel
                      : cartQuantity > 0
                        ? `Add another to cart (${cartQuantity} in cart)`
                        : 'Add to cart'
                  }
                  aria-label={
                    isUnavailable
                      ? `${name} is ${cartCtaLabel}`
                      : `Add ${name} to cart`
                  }
                  className={cn(
                    'relative inline-flex shrink-0 items-center justify-center rounded-[var(--radius-control)] border transition-all duration-200',
                    compactMobile ? 'h-9 w-9 sm:h-10.5 sm:w-10.5' : 'h-10.5 w-10.5',
                    isUnavailable
                      ? 'cursor-not-allowed border-white/12 bg-white/[0.03] text-ink-muted opacity-45'
                      : 'border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan hover:border-brand-cyan hover:bg-brand-cobalt hover:text-white hover:shadow-[var(--shadow-glow-blue)] cursor-pointer'
                  )}
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  {cartQuantity > 0 ? (
                    <span
                      key={cartQuantity}
                      className="animate-badge-pop absolute -right-1.5 -top-1.5 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-brand-cyan px-1 font-mono text-[10px] font-bold text-[#070c1a]"
                    >
                      {cartQuantity}
                    </span>
                  ) : null}
                </button>
              ) : null}

              <Link
                to={`/products/${id}`}
                className={cn(
                  'group/cta inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-gradient-to-r from-[#3478ff] to-[#2146c7] font-semibold text-white shadow-[0_6px_20px_-6px_rgba(52,120,255,0.6)] transition-all duration-200 hover:brightness-110 hover:shadow-[var(--shadow-glow-blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan',
                  compactMobile
                    ? 'h-9 flex-1 px-2.5 text-xs sm:h-10.5 sm:flex-initial sm:gap-2 sm:px-4 sm:text-[15px]'
                    : 'h-10.5 gap-2 px-4 text-[15px]'
                )}
              >
                <span>View Details</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-sport)] group-hover/cta:translate-x-1 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </Link>
            </div>
          ) : (
            <Button
              variant={isUnavailable ? 'outline' : 'primary'}
              size="sm"
              disabled={isUnavailable}
              leftIcon={!isUnavailable ? <ShoppingCart className="h-4 w-4" /> : null}
              onClick={() => onAddToCart?.(product)}
            >
              {cartCtaLabel}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
