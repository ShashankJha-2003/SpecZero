import { Heart } from 'lucide-react';
import { cn } from '@/utils/cn';

export function WishlistButton({
  isWishlisted = false,
  onToggle,
  size = 'sm',
  productName = 'product',
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onToggle?.();
      }}
      aria-pressed={isWishlisted}
      aria-label={
        isWishlisted
          ? `Remove ${productName} from wishlist`
          : `Add ${productName} to wishlist`
      }
      className={cn(
        'inline-flex items-center justify-center rounded-[var(--radius-control)] border backdrop-blur-md transition-all duration-150 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan',
        size === 'sm' ? 'h-8.5 w-8.5' : 'h-9.5 w-9.5',
        isWishlisted
          ? 'border-status-error-border bg-status-error-bg text-status-error'
          : 'border-white/20 bg-[#080d1b]/75 text-slate-200 hover:border-brand-cobalt hover:text-white',
        className
      )}
    >
      <Heart
        className={cn(
          'h-4 w-4 transition-transform duration-150',
          isWishlisted ? 'fill-current scale-105' : 'scale-100'
        )}
        aria-hidden="true"
      />
    </button>
  );
}
