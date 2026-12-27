import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, LogOut, Package, ShoppingCart, User, X } from 'lucide-react';
import { PRIMARY_NAV_LINKS, ROUTES } from '@/constants/routes';
import { getCustomerInitials } from '@/utils/authValidation';
import { Logo } from './Logo';
import { NavLinks } from './NavLinks';
import { SearchBar } from './SearchBar';

export function MobileMenu({
  isOpen,
  onClose,
  cartCount = 0,
  wishlistCount = 0,
  isAuthenticated = false,
  customer = null,
  onLogout,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation drawer"
      className="fixed inset-0 z-50 flex justify-end lg:hidden"
    >
      {/* Dimmed Atmospheric Backdrop */}
      <button
        type="button"
        aria-label="Close navigation drawer"
        onClick={onClose}
        className="fixed inset-0 bg-[#040712]/78 backdrop-blur-sm cursor-pointer"
      />

      {/* Slide-Over Glass Navigation Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[360px] flex-col border-l border-brand-violet-border/55 bg-[#091126]/96 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/12 px-5 py-4">
          <Logo size="sm" theme="dark" animate={false} asLink={false} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/15 bg-white/[0.06] text-ink-secondary transition-colors hover:border-brand-cobalt hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6">
          <SearchBar
            placeholder="Search hardware, models, SKUs..."
            size="md"
          />

          <div>
            <p className="mb-2 px-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
              Navigation
            </p>
            <NavLinks
              links={PRIMARY_NAV_LINKS}
              orientation="vertical"
              onLinkClick={onClose}
            />
          </div>
        </div>

        <div className="border-t border-white/12 bg-[#070d1d]/90 p-5 space-y-3">
          {isAuthenticated && customer ? (
            <div className="flex items-center justify-between gap-2 rounded-[var(--radius-control)] border border-brand-violet-border/50 bg-brand-violet-soft/50 px-3.5 py-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#3478ff] to-[#7846e8] font-mono text-xs font-bold text-white">
                  {getCustomerInitials(customer.fullName, customer.email)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">{customer.fullName}</p>
                  <p className="truncate text-[11px] text-ink-muted">{customer.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  onClose?.();
                  await onLogout?.();
                }}
                aria-label="Sign out"
                className="inline-flex h-8 items-center gap-1 rounded-[var(--radius-badge)] border border-status-error-border/60 bg-status-error-bg px-2.5 text-[11px] font-semibold text-rose-200 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          ) : null}

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={ROUTES.CART}
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 rounded-[var(--radius-control)] border border-white/15 bg-white/[0.05] py-3 font-[var(--font-display)] text-xs font-semibold text-white transition-colors hover:border-brand-cobalt"
            >
              <ShoppingCart className="h-4.5 w-4.5 text-brand-cobalt-light" aria-hidden="true" />
              <span>Cart ({cartCount})</span>
            </Link>
            <Link
              to={ROUTES.WISHLIST}
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 rounded-[var(--radius-control)] border border-white/15 bg-white/[0.05] py-3 font-[var(--font-display)] text-xs font-semibold text-white transition-colors hover:border-brand-cobalt"
            >
              <Heart className="h-4.5 w-4.5 text-status-error" aria-hidden="true" />
              <span>Wishlist ({wishlistCount})</span>
            </Link>
            <Link
              to={isAuthenticated ? `${ROUTES.ACCOUNT}?tab=orders` : ROUTES.ORDERS}
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 rounded-[var(--radius-control)] border border-white/15 bg-white/[0.05] py-3 font-[var(--font-display)] text-xs font-semibold text-white transition-colors hover:border-brand-cobalt"
            >
              <Package className="h-4.5 w-4.5 text-brand-cobalt-light" aria-hidden="true" />
              <span>Orders</span>
            </Link>
            <Link
              to={isAuthenticated ? ROUTES.ACCOUNT : ROUTES.LOGIN}
              onClick={onClose}
              className="flex flex-col items-center gap-1.5 rounded-[var(--radius-control)] bg-gradient-to-r from-[#3478ff] to-[#6842e8] py-3 font-[var(--font-display)] text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(52,120,255,0.65)]"
            >
              <User className="h-4.5 w-4.5" aria-hidden="true" />
              <span>{isAuthenticated ? 'My Account' : 'Sign In'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
