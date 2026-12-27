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
    category = '',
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

  const tiltRef = useTilt3D({ maxTilt: 4, liftPx: 5, disabled: !enableTilt });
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
        'floating-showcase group relative flex h-full flex-col overflow-visible',
        isUnavailable && actionVariant === 'cart' && 'opacity-80',
        className
      )}
    >
      {/* Floating Hardware Showcase Stage */}
      <Link to={`/products/${id}`} className="relative z-10 block focus:outline-none">
        <ProductImageContainer
          src={image}
          alt={name}
          category={category}
          itemId={id}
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

      {/* Tapered Light Horizon Separating Hardware from Information */}
      <div aria-hidden="true" className="floating-horizon relative z-10 my-1 w-full" />

      {/* Unboxed Floating Editorial Product Info */}
      <div
        className={cn(
          'relative z-10 flex flex-1 flex-col transition-transform duration-300 ease-[var(--ease-apple)] group-hover:-translate-y-0.5',
          compactMobile ? 'px-1 pt-2.5 pb-1 sm:px-2 sm:pt-3.5' : 'px-1.5 pt-3.5 pb-1 sm:px-2'
        )}
      >
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          <span
            className={cn(
              'font-mono font-bold uppercase tracking-wider text-[#3984ff] truncate',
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
            'line-clamp-2 font-display font-bold leading-snug text-[#f5f6fa] transition-colors duration-200 group-hover:text-[#3984ff]',
            compactMobile
              ? 'mt-1.5 text-[14px] sm:mt-2 sm:text-[20px] xl:text-[22px]'
              : 'mt-2 text-[21px] xl:text-[23px]'
          )}
        >
          {name}
        </Link>

        {specs.length > 0 ? (
          <div
            className={cn(
              'flex flex-wrap',
              compactMobile ? 'mt-2 gap-1 sm:mt-3.5 sm:gap-1.5' : 'mt-3.5 gap-1.5'
            )}
          >
            {specs.slice(0, 3).map((spec, idx) => (
              <span
                key={spec}
                className={cn(
                  'rounded-[var(--radius-badge)] border border-[#303744]/75 bg-[#12151d]/55 font-sans font-medium text-[#929baa] transition-colors duration-200 group-hover:border-[#3984ff]/35 group-hover:text-[#b8c0cc]',
                  compactMobile
                    ? cn(
                        'px-1.5 py-0.5 text-[10.5px] sm:px-2.5 sm:py-1 sm:text-[13.5px] xl:text-[14px]',
                        idx === 2 && 'hidden sm:inline-block'
                      )
                    : 'px-2.5 py-1 text-[13.5px] xl:text-[14.5px]'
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
            compactMobile ? 'mb-2.5 mt-2.5 sm:mb-3.5 sm:mt-3.5' : 'mb-3.5 mt-3.5'
          )}
        >
          <AvailabilityIndicator status={status} stock={stock} />
          {warranty ? (
            <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted">
              <Shield className="h-3.5 w-3.5 text-[#3984ff] shrink-0" aria-hidden="true" />
              <span>{warranty}</span>
            </span>
          ) : null}
        </div>

        <div
          className={cn(
            'mt-auto border-t border-white/[0.08]',
            compactMobile
              ? 'flex flex-col gap-2.5 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pt-3.5'
              : 'flex flex-wrap items-center justify-between gap-3 pt-3.5'
          )}
        >
          <PriceDisplay
            price={price}
            originalPrice={originalPrice}
            size={compactMobile ? 'sm' : 'md'}
            className={
              compactMobile
                ? '[&>span:first-child]:text-[17px] sm:[&>span:first-child]:text-2xl'
                : ''
            }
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
                      : 'border-[#303744] bg-[#151923]/90 text-[#c5cbd5] hover:border-[#3984ff]/75 hover:bg-[#192338] hover:text-white hover:shadow-[0_6px_18px_-6px_rgba(57,132,255,0.4)] cursor-pointer'
                  )}
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  {cartQuantity > 0 ? (
                    <span
                      key={cartQuantity}
                      className="animate-badge-pop absolute -right-1.5 -top-1.5 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#3984ff] px-1 font-mono text-[10px] font-bold text-white"
                    >
                      {cartQuantity}
                    </span>
                  ) : null}
                </button>
              ) : null}

              <Link
                to={`/products/${id}`}
                className={cn(
                  'group/cta inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-control)] bg-gradient-to-r from-[#ffffff] via-[#f0f2f5] to-[#dfe2e8] font-bold text-[#08090b] shadow-[0_6px_20px_-6px_rgba(255,255,255,0.28)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_10px_26px_-6px_rgba(255,255,255,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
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
