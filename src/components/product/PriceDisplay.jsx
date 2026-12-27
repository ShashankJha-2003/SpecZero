import { calculateDiscountPercent, formatCurrency } from '@/utils/formatters';
import { DiscountLabel } from './DiscountLabel';
import { cn } from '@/utils/cn';

const SIZE_STYLES = {
  sm: {
    price: 'text-lg font-bold',
    original: 'text-xs',
  },
  md: {
    price: 'text-2xl font-bold',
    original: 'text-xs',
  },
  lg: {
    price: 'text-3xl font-bold sm:text-4xl',
    original: 'text-sm',
  },
};

export function PriceDisplay({
  price,
  originalPrice = null,
  showDiscount = false,
  size = 'md',
  className = '',
}) {
  const discountPercent = calculateDiscountPercent(price, originalPrice);
  const styles = SIZE_STYLES[size] || SIZE_STYLES.md;

  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums', className)}>
      <span className={cn('font-[var(--font-display)] tracking-tight text-white', styles.price)}>
        {formatCurrency(price)}
      </span>
      {originalPrice && Number(originalPrice) > Number(price) ? (
        <span className={cn('text-ink-muted line-through', styles.original)}>
          {formatCurrency(originalPrice)}
        </span>
      ) : null}
      {showDiscount && discountPercent > 0 ? (
        <DiscountLabel percentage={discountPercent} variant="soft" />
      ) : null}
    </div>
  );
}
