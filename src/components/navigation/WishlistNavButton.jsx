import { NavLink } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

export function WishlistNavButton({ count = 0, to = ROUTES.WISHLIST, className = '' }) {
  const numericCount = Math.max(0, Number(count) || 0);

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'group/wish relative inline-flex h-10 items-center gap-1.5 rounded-full border px-2.5 text-white transition-all duration-200 xl:h-10.5 xl:gap-2 xl:px-3 2xl:h-11 2xl:px-3.5',
          isActive
            ? 'border-brand-cobalt bg-brand-cobalt/20 shadow-[0_0_20px_-6px_rgba(52,120,255,0.65)]'
            : 'border-white/16 bg-white/[0.05] hover:-translate-y-0.5 hover:border-brand-cobalt hover:bg-brand-cobalt/15 hover:shadow-[0_6px_18px_-6px_rgba(52,120,255,0.45)]',
          className
        )
      }
    >
      <Heart
        className={cn(
          'h-4.5 w-4.5 shrink-0 transition-transform duration-200 group-hover/wish:-translate-y-0.5 group-hover/wish:scale-110',
          numericCount > 0
            ? 'fill-status-error text-status-error'
            : 'text-brand-cobalt-light group-hover/wish:text-brand-cyan'
        )}
        aria-hidden="true"
      />
      <span className="sr-only 2xl:not-sr-only 2xl:inline font-[var(--font-display)] text-[17px] font-medium">
        Wishlist
      </span>
      <span
        key={numericCount}
        className={cn(
          'animate-badge-pop inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-[var(--radius-badge)] px-1.5 font-mono text-xs font-bold tabular-nums',
          numericCount > 0
            ? 'bg-gradient-to-r from-[#e11d48] to-[#7846e8] text-white shadow-[0_0_12px_rgba(244,63,94,0.55)]'
            : 'bg-white/10 text-ink-secondary'
        )}
      >
        {numericCount > 99 ? '99+' : numericCount}
      </span>
      <span className="sr-only">{numericCount === 1 ? ' saved item' : ' saved items'}</span>
    </NavLink>
  );
}
