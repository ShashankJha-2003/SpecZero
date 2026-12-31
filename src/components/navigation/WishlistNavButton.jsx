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
          'group/wish relative inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] xl:h-9.5 xl:gap-1.5 xl:px-3 2xl:h-10 2xl:px-3.5',
          isActive
            ? 'border-[#3984ff]/80 bg-[#2457d6]/22 text-white shadow-[0_0_18px_-6px_rgba(57,132,255,0.45)]'
            : 'border-[#303744]/90 bg-[#131720]/95 text-[#c5cbd5] hover:-translate-y-0.5 hover:border-[#3984ff]/70 hover:bg-[#192338] hover:text-white hover:shadow-[0_6px_18px_-8px_rgba(57,132,255,0.38)]',
          className
        )
      }
    >
      <Heart
        className={cn(
          'h-4 w-4 shrink-0 transition-transform duration-200 group-hover/wish:-translate-y-0.5 group-hover/wish:scale-110',
          numericCount > 0
            ? 'fill-status-error text-status-error'
            : 'text-[#b8c0cc] group-hover/wish:text-[#3984ff]'
        )}
        aria-hidden="true"
      />
      <span className="sr-only 2xl:not-sr-only 2xl:inline font-sans text-[14px] font-semibold">
        Wishlist
      </span>
      <span
        key={numericCount}
        className={cn(
          'animate-badge-pop inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--radius-badge)] px-1.5 font-mono text-[11px] font-bold tabular-nums',
          numericCount > 0
            ? 'bg-[#3984ff] text-white shadow-[0_0_12px_rgba(57,132,255,0.5)]'
            : 'bg-white/10 text-[#c5cbd5]'
        )}
      >
        {numericCount > 99 ? '99+' : numericCount}
      </span>
      <span className="sr-only">{numericCount === 1 ? ' saved item' : ' saved items'}</span>
    </NavLink>
  );
}
