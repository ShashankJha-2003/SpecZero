import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  Package,
  User,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { getCustomerInitials } from '@/utils/authValidation';
import { cn } from '@/utils/cn';

export function AccountButton({
  isAuthenticated = false,
  customer = null,
  userName = '',
  wishlistCount = 0,
  onLogout,
  className = '',
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef(null);
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onOutsideClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onOutsideClick);
    };
  }, [menuOpen]);

  if (!isAuthenticated) {
    return (
      <Link
        to={ROUTES.LOGIN}
        className={cn(
          'group inline-flex h-9 items-center gap-1.5 rounded-full border border-[#5b97ff]/55 bg-[linear-gradient(110deg,#2457D6,#3478F6)] px-3.5 font-sans text-[13.5px] font-bold text-white whitespace-nowrap shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),0_6px_20px_-6px_rgba(52,120,246,0.55)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] xl:h-9.5 xl:gap-2 xl:px-4.5 xl:text-[14px] 2xl:h-10 2xl:px-5 2xl:text-[14.5px]',
          'hover:-translate-y-0.5 hover:border-[#20c5e8]/75 hover:brightness-110 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_8px_26px_-4px_rgba(32,197,232,0.42),0_0_18px_-4px_rgba(57,132,255,0.5)]',
          className
        )}
      >
        <User
          className="h-4 w-4 shrink-0 text-white transition-transform duration-200 group-hover:scale-110"
          aria-hidden="true"
        />
        <span>Sign In</span>
      </Link>
    );
  }

  const displayName = customer?.fullName || userName || 'Account';
  const firstName = displayName.split(/\s+/)[0] || displayName;
  const initials = getCustomerInitials(displayName, customer?.email);

  const handleLogoutClick = async () => {
    setMenuOpen(false);
    await onLogout?.();
    navigate(ROUTES.HOME);
  };

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={`Customer account menu for ${displayName}`}
        className={cn(
          'group inline-flex h-9 items-center gap-2 rounded-full border px-2 pr-2.5 font-sans text-[13.5px] font-semibold transition-all duration-200 cursor-pointer xl:h-9.5 xl:gap-2 xl:px-2.5 xl:pr-3.5 xl:text-[14.5px] 2xl:h-10 2xl:text-[15px]',
          menuOpen
            ? 'border-[#3984ff]/80 bg-[#2457d6]/22 text-white shadow-[0_0_20px_-6px_rgba(57,132,255,0.45)]'
            : 'border-[#303744] bg-[#151923]/90 text-[#c5cbd5] hover:-translate-y-0.5 hover:border-[#3984ff]/75 hover:bg-[#192338] hover:text-white'
        )}
      >
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(110deg,#2457D6,#3478F6)] font-mono text-xs font-extrabold text-white shadow-sm">
          {initials}
        </span>
        <span className="hidden max-w-24 truncate xl:inline">{firstName}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-[#929baa] transition-transform duration-200',
            menuOpen && 'rotate-180 text-white'
          )}
          aria-hidden="true"
        />
      </button>

      {menuOpen ? (
        <div
          role="menu"
          className="absolute right-0 mt-2.5 w-64 overflow-hidden rounded-[var(--radius-card)] border border-[#303744] bg-[#0e1118]/96 shadow-[var(--shadow-dropdown)] backdrop-blur-xl"
        >
          <div className="border-b border-white/10 px-4 py-3.5">
            <p className="truncate font-display text-sm font-bold text-white">
              {displayName}
            </p>
            {customer?.email ? (
              <p className="truncate text-xs text-ink-muted">{customer.email}</p>
            ) : null}
          </div>

          <div className="p-1.5 space-y-0.5">
            <Link
              to={ROUTES.ACCOUNT}
              role="menuitem"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              <LayoutDashboard className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
              <span>My Account</span>
            </Link>

            <Link
              to={`${ROUTES.ACCOUNT}?tab=orders`}
              role="menuitem"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              <Package className="h-4 w-4 text-brand-cobalt-light" aria-hidden="true" />
              <span>My Orders</span>
            </Link>

            <Link
              to={`${ROUTES.ACCOUNT}?tab=wishlist`}
              role="menuitem"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between gap-2.5 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              <span className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 text-status-error" aria-hidden="true" />
                <span>My Wishlist</span>
              </span>
              {wishlistCount > 0 ? (
                <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-brand-cyan tabular-nums">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
          </div>

          <div className="border-t border-white/10 p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={handleLogoutClick}
              className="flex w-full items-center gap-2.5 rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-semibold text-rose-200 transition-colors hover:bg-status-error-bg hover:text-white cursor-pointer"
            >
              <LogOut className="h-4 w-4 text-status-error" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
