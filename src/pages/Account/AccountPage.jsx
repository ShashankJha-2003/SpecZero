import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  Shield,
  User,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { accountService } from '@/services/accountService';
import { productService } from '@/services/productService';
import { getCustomerInitials } from '@/utils/authValidation';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { AccountOverviewSection } from './sections/AccountOverviewSection';
import { ProfileSection } from './sections/ProfileSection';
import { OrdersSection } from './sections/OrdersSection';
import { AddressesSection } from './sections/AddressesSection';
import { AccountWishlistSection } from './sections/AccountWishlistSection';
import { SecuritySection } from './sections/SecuritySection';
import { cn } from '@/utils/cn';

const DASHBOARD_TABS = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'profile', label: 'My Profile', icon: User },
  { key: 'orders', label: 'My Orders', icon: Package },
  { key: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { key: 'wishlist', label: 'My Wishlist', icon: Heart },
  { key: 'security', label: 'Security', icon: Shield },
];

const VALID_TAB_KEYS = new Set(DASHBOARD_TABS.map((t) => t.key));

export function AccountPage({ defaultTab = 'overview' }) {
  const { customer, isMockAuth, updateProfile, changePassword, logout } = useAuth();
  const { totalItems: cartCount, addToCart } = useCart();
  const {
    wishlistEntries,
    wishlistIds,
    wishlistCount,
    removeFromWishlist,
  } = useWishlist();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const requestedTab = searchParams.get('tab');
  const activeTab = VALID_TAB_KEYS.has(requestedTab)
    ? requestedTab
    : VALID_TAB_KEYS.has(defaultTab)
      ? defaultTab
      : 'overview';

  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [liveProductsMap, setLiveProductsMap] = useState({});

  const activeTabMeta = useMemo(
    () => DASHBOARD_TABS.find((t) => t.key === activeTab) || DASHBOARD_TABS[0],
    [activeTab]
  );

  useEffect(() => {
    document.title = `${activeTabMeta.label} · My Account | SpecZero`;
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, [activeTabMeta.label]);

  // Load saved addresses & order history for active customer
  useEffect(() => {
    if (!customer?.id) return undefined;
    let active = true;
    setAddresses(accountService.getAddresses(customer.id));
    accountService.getOrderHistory(customer.id).then((list) => {
      if (active) setOrders(Array.isArray(list) ? list : []);
    });
    return () => {
      active = false;
    };
  }, [customer?.id]);

  // Hydrate saved wishlist items with latest product metadata
  const wishlistIdsKey = useMemo(() => [...wishlistIds].sort().join(','), [wishlistIds]);
  useEffect(() => {
    if (!wishlistIdsKey) {
      setLiveProductsMap({});
      return undefined;
    }

    const controller = new AbortController();
    const ids = wishlistIdsKey.split(',').filter(Boolean);
    productService
      .getProductsByIds(ids, { limit: ids.length, signal: controller.signal })
      .then((list) => {
        if (controller.signal.aborted) return;
        const map = {};
        list.forEach((p) => {
          map[p.id] = p;
        });
        setLiveProductsMap(map);
      })
      .catch(() => {
        // Fallback to snapshots cleanly
      });

    return () => controller.abort();
  }, [wishlistIdsKey]);

  const hydratedWishlist = useMemo(
    () =>
      wishlistEntries
        .map((entry) => liveProductsMap[entry.id] || entry.snapshot)
        .filter(Boolean),
    [wishlistEntries, liveProductsMap]
  );

  const handleSelectTab = useCallback(
    (tabKey) => {
      if (!VALID_TAB_KEYS.has(tabKey)) return;
      if (tabKey === 'overview') {
        setSearchParams(new URLSearchParams());
      } else {
        setSearchParams({ tab: tabKey });
      }
    },
    [setSearchParams]
  );

  const handleSaveAddresses = useCallback(
    (nextList) => {
      setAddresses(nextList);
      if (customer?.id) {
        accountService.saveAddresses(customer.id, nextList);
      }
    },
    [customer?.id]
  );

  const handleMoveWishlistToCart = useCallback(
    (product) => {
      const res = addToCart(product, 1, { silent: false });
      if (res.ok) {
        removeFromWishlist(product.id, { silent: true });
      }
    },
    [addToCart, removeFromWishlist]
  );

  const handleLogout = useCallback(async () => {
    await logout();
    navigate(ROUTES.HOME, { replace: true });
  }, [logout, navigate]);

  const initials = getCustomerInitials(customer?.fullName, customer?.email);

  return (
    <div className="pb-22 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-6 sm:space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'My Account', to: activeTab === 'overview' ? undefined : ROUTES.ACCOUNT },
            ...(activeTab !== 'overview' ? [{ label: activeTabMeta.label }] : []),
          ]}
        />

        {/* Mobile & Tablet Horizontal Scrollable Dashboard Nav (< lg) */}
        <nav
          aria-label="Account sections"
          className="flex items-center gap-2 overflow-x-auto pb-1.5 lg:hidden"
        >
          {DASHBOARD_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleSelectTab(tab.key)}
                className={cn(
                  'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer',
                  active
                    ? 'border-brand-cobalt bg-gradient-to-r from-[#3478ff] to-[#6842e8] text-white shadow-[0_0_18px_-4px_rgba(52,120,255,0.65)]'
                    : 'border-white/15 bg-white/[0.045] text-ink-secondary hover:border-brand-cobalt/60 hover:text-white'
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Main 2-Column Dashboard Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar Navigation */}
          <aside className="glass-card hidden rounded-[var(--radius-card-lg)] p-5 lg:sticky lg:top-28 lg:col-span-3 lg:block">
            <div className="flex items-center gap-3.5 border-b border-white/12 pb-5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3478ff] to-[#7846e8] font-[var(--font-display)] text-base font-extrabold text-white shadow-[0_0_18px_-4px_rgba(52,120,255,0.7)]">
                {initials}
              </span>
              <div className="min-w-0">
                <p className="truncate font-[var(--font-display)] text-base font-bold text-white">
                  {customer?.fullName || 'Customer'}
                </p>
                <p className="truncate text-xs text-ink-muted">{customer?.email}</p>
              </div>
            </div>

            <nav aria-label="Customer account sidebar" className="mt-4 space-y-1.5">
              {DASHBOARD_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.key;
                const badgeCount =
                  tab.key === 'wishlist'
                    ? wishlistCount
                    : tab.key === 'orders'
                      ? orders.length
                      : tab.key === 'addresses'
                        ? addresses.length
                        : null;

                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleSelectTab(tab.key)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-[var(--radius-control)] px-3.5 py-2.5 text-left font-[var(--font-display)] text-[15px] font-semibold transition-all cursor-pointer',
                      active
                        ? 'border border-brand-cobalt-border bg-brand-cobalt-soft text-white shadow-[0_0_18px_-8px_rgba(52,120,255,0.7)]'
                        : 'border border-transparent text-ink-secondary hover:bg-white/[0.05] hover:text-white'
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={cn(
                          'h-4.5 w-4.5',
                          active ? 'text-brand-cyan' : 'text-ink-muted'
                        )}
                        aria-hidden="true"
                      />
                      <span>{tab.label}</span>
                    </span>
                    {badgeCount !== null ? (
                      <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-200 tabular-nums">
                        {badgeCount}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-white/12 pt-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-[var(--radius-control)] px-3.5 py-2.5 font-[var(--font-display)] text-[15px] font-semibold text-rose-200 transition-colors hover:bg-status-error-bg hover:text-white cursor-pointer"
              >
                <LogOut className="h-4.5 w-4.5 text-status-error" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          </aside>

          {/* Active Dashboard Content Panel */}
          <main className="min-w-0 lg:col-span-9">
            {activeTab === 'overview' ? (
              <AccountOverviewSection
                customer={customer}
                orders={orders}
                addressesCount={addresses.length}
                wishlistCount={wishlistCount}
                wishlistPreview={hydratedWishlist}
                cartCount={cartCount}
                onNavigateTab={handleSelectTab}
              />
            ) : activeTab === 'profile' ? (
              <ProfileSection customer={customer} onUpdateProfile={updateProfile} />
            ) : activeTab === 'orders' ? (
              <OrdersSection orders={orders} />
            ) : activeTab === 'addresses' ? (
              <AddressesSection
                addresses={addresses}
                customer={customer}
                onSaveAddresses={handleSaveAddresses}
              />
            ) : activeTab === 'wishlist' ? (
              <AccountWishlistSection
                products={hydratedWishlist}
                onRemove={removeFromWishlist}
                onMoveToCart={handleMoveWishlistToCart}
              />
            ) : (
              <SecuritySection
                isMockAuth={isMockAuth}
                onChangePassword={changePassword}
                onLogout={handleLogout}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
