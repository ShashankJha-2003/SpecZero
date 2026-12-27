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
          'group inline-flex h-10 items-center gap-1.5 rounded-full border border-sky-300/45 bg-gradient-to-r from-[#2563eb] via-[#3478ff] to-[#6842e8] px-3.5 font-[var(--font-display)] text-[14px] font-semibold text-white whitespace-nowrap shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_0_26px_-4px_rgba(52,120,255,0.78)] transition-all duration-200 xl:h-11.5 xl:gap-2.5 xl:px-5.5 xl:text-[16px] 2xl:h-12 2xl:px-7 2xl:text-[17px]',
          'hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_0_34px_-2px_rgba(52,120,255,0.92)]',
          className
        )}
      >
        <User
          className="h-4.5 w-4.5 shrink-0 transition-transform duration-200 group-hover:scale-110 2xl:h-5 2xl:w-5"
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
          'group inline-flex h-10.5 items-center gap-2 rounded-full border px-2.5 pr-3 font-[var(--font-display)] text-[14.5px] font-semibold text-white transition-all duration-200 cursor-pointer xl:h-11.5 xl:gap-2.5 xl:px-3 xl:pr-4 xl:text-[15.5px] 2xl:h-12 2xl:text-[16px]',
          menuOpen
            ? 'border-brand-cobalt bg-brand-cobalt/20 shadow-[0_0_22px_-6px_rgba(52,120,255,0.65)]'
            : 'border-brand-violet-border bg-brand-violet-soft/80 hover:-translate-y-0.5 hover:border-brand-cobalt hover:bg-brand-cobalt/20'
        )}
      >
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3478ff] to-[#7846e8] font-mono text-xs font-bold text-white shadow-sm">
          {initials}
        </span>
        <span className="hidden max-w-24 truncate xl:inline">{firstName}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-ink-muted transition-transform duration-200',
            menuOpen && 'rotate-180 text-brand-cyan'
          )}
          aria-hidden="true"
        />
      </button>

      {menuOpen ? (
        <div
          role="menu"
          className="absolute right-0 mt-2.5 w-64 overflow-hidden rounded-[var(--radius-card)] border border-brand-violet-border/60 bg-[#091228]/96 shadow-[var(--shadow-dropdown)] backdrop-blur-xl"
        >
          <div className="border-b border-white/10 px-4 py-3.5">
            <p className="truncate font-[var(--font-display)] text-sm font-bold text-white">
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
