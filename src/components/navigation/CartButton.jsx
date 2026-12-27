import { NavLink } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

export function CartButton({ count = 0, onClick, to = ROUTES.CART, className = '' }) {
  const numericCount = Math.max(0, Number(count) || 0);
  const content = (
    <>
      <ShoppingCart
        className="h-4.5 w-4.5 shrink-0 text-brand-cobalt-light transition-transform duration-200 group-hover/cart:-translate-y-0.5 group-hover/cart:scale-110 group-hover/cart:text-brand-cyan"
        aria-hidden="true"
      />
      <span className="sr-only xl:not-sr-only xl:inline font-[var(--font-display)] text-[17px] font-medium">
        Cart
      </span>
      <span
        key={numericCount}
        className={cn(
          'animate-badge-pop inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-[var(--radius-badge)] px-1.5 font-mono text-xs font-bold tabular-nums',
          numericCount > 0
            ? 'bg-brand-cobalt text-white shadow-[0_0_14px_rgba(52,120,255,0.75)]'
            : 'bg-white/10 text-ink-secondary'
        )}
      >
        {numericCount > 99 ? '99+' : numericCount}
      </span>
      <span className="sr-only">{numericCount === 1 ? ' item' : ' items'}</span>
    </>
  );

  const baseClasses =
    'group/cart inline-flex h-10 items-center gap-1.5 rounded-full border px-2.5 text-white transition-all duration-200 xl:h-10.5 xl:gap-2 xl:px-3.5 2xl:h-11';

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          baseClasses,
          'border-white/16 bg-white/[0.05] hover:-translate-y-0.5 hover:border-brand-cobalt hover:bg-brand-cobalt/15 hover:shadow-[0_6px_18px_-6px_rgba(52,120,255,0.45)] cursor-pointer',
          className
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          baseClasses,
          isActive
            ? 'border-brand-cobalt bg-brand-cobalt/20 shadow-[0_0_20px_-6px_rgba(52,120,255,0.65)]'
            : 'border-white/16 bg-white/[0.05] hover:-translate-y-0.5 hover:border-brand-cobalt hover:bg-brand-cobalt/15 hover:shadow-[0_6px_18px_-6px_rgba(52,120,255,0.45)]',
          className
        )
      }
    >
      {content}
    </NavLink>
  );
}
