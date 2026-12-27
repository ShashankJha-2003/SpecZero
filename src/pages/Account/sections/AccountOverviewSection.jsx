import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  MapPin,
  Package,
  ShoppingCart,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/utils/formatters';
import { getCustomerInitials } from '@/utils/authValidation';

function formatShortDate(iso) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso || '—';
  }
}

export function AccountOverviewSection({
  customer,
  orders = [],
  addressesCount = 0,
  wishlistCount = 0,
  wishlistPreview = [],
  cartCount = 0,
  onNavigateTab,
}) {
  const initials = getCustomerInitials(customer?.fullName, customer?.email);

  const summaryCards = [
    {
      label: 'Total Orders',
      value: orders.length,
      icon: Package,
      onClick: () => onNavigateTab('orders'),
    },
    {
      label: 'Saved Wishlist',
      value: wishlistCount,
      icon: Heart,
      onClick: () => onNavigateTab('wishlist'),
    },
    {
      label: 'Saved Addresses',
      value: addressesCount,
      icon: MapPin,
      onClick: () => onNavigateTab('addresses'),
    },
    {
      label: 'Active Cart Units',
      value: cartCount,
      icon: ShoppingCart,
      to: ROUTES.CART,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Hero Card */}
      <div className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] border-brand-cobalt-border/50 p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(52,120,255,0.25),transparent_68%)]"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3478ff] to-[#7846e8] font-[var(--font-display)] text-xl font-extrabold text-white shadow-[0_0_24px_-4px_rgba(52,120,255,0.75)]">
              {initials}
            </span>
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
                Account Overview
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                Welcome back, {customer?.fullName || 'Customer'}
              </h2>
              <p className="mt-0.5 text-sm text-ink-secondary">{customer?.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            className="inline-flex h-10 items-center gap-2 self-start rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-cobalt sm:self-auto cursor-pointer"
          >
            <span>Edit Profile</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* KPI Summary Grid */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          const inner = (
            <>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-brand-violet-border/60 bg-brand-violet-soft text-brand-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-cyan"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 font-[var(--font-display)] text-3xl font-extrabold text-white tabular-nums">
                {card.value}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-muted">
                {card.label}
              </p>
            </>
          );

          if (card.to) {
            return (
              <Link
                key={card.label}
                to={card.to}
                className="glass-card glass-card-hover group rounded-[var(--radius-card)] p-5 text-left"
              >
                {inner}
              </Link>
            );
          }

          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className="glass-card glass-card-hover group rounded-[var(--radius-card)] p-5 text-left cursor-pointer"
            >
              {inner}
            </button>
          );
        })}
      </div>

      {/* Bottom 2-Column Preview: Recent Orders & Wishlist Summary */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent Orders Preview */}
        <section className="glass-card rounded-[var(--radius-card-lg)] p-6">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
              Recent Orders
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="text-xs font-semibold text-brand-cyan hover:underline cursor-pointer"
            >
              View All →
            </button>
          </div>

          {orders.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-ink-secondary">You have not placed any orders yet.</p>
              <Link
                to={ROUTES.PRODUCTS}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white"
              >
                <span>Explore Refurbished Hardware</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {orders.slice(0, 3).map((order) => (
                <li
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] px-4 py-3.5"
                >
                  <div>
                    <p className="font-mono text-sm font-bold text-white">
                      #{order.orderNumber}
                    </p>
                    <p className="text-xs text-ink-muted">{formatShortDate(order.date)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-bold text-brand-cyan tabular-nums">
                      {formatCurrency(order.total)}
                    </p>
                    <p className="text-xs font-semibold text-slate-200">{order.status}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Wishlist Summary Preview */}
        <section className="glass-card rounded-[var(--radius-card-lg)] p-6">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
              Wishlist Summary
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('wishlist')}
              className="text-xs font-semibold text-brand-cyan hover:underline cursor-pointer"
            >
              Manage ({wishlistCount}) →
            </button>
          </div>

          {wishlistPreview.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-ink-secondary">No hardware saved in your wishlist yet.</p>
              <Link
                to={ROUTES.PRODUCTS}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {wishlistPreview.slice(0, 3).map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <Link
                    to={`/products/${item.id}`}
                    className="min-w-0 flex-1 truncate font-[var(--font-display)] text-sm font-semibold text-white hover:text-brand-cyan"
                  >
                    {item.name}
                  </Link>
                  <span className="shrink-0 font-mono text-sm font-bold text-brand-cyan tabular-nums">
                    {formatCurrency(item.price)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
