import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { isProductPurchasable, useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { cartService } from '@/services/cartService';
import { productService } from '@/services/productService';
import { calculateCartPricing } from '@/utils/cartPricing';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { Modal } from '@/components/feedback/Modal';
import { notify } from '@/components/feedback/toast';
import { CartItemCard } from '@/components/cart/CartItemCard';
import { OrderSummaryCard } from '@/components/cart/OrderSummaryCard';
import { EmptyCartState } from '@/components/cart/EmptyCartState';
import { WishlistItemCard } from '@/components/cart/WishlistItemCard';

export function CartPage() {
  const {
    items,
    totalItems,
    addToCart,
    incrementQuantity,
    decrementQuantity,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const {
    wishlistEntries,
    wishlistIds,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const [liveProductsMap, setLiveProductsMap] = useState({});
  const [clearModalOpen, setClearModalOpen] = useState(false);

  useEffect(() => {
    document.title = `Shopping Cart (${totalItems}) | SpecZero`;
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, [totalItems]);

  // Reconcile cart + saved wishlist items against latest known product inventory
  const allTrackedIdsKey = useMemo(() => {
    const merged = [...new Set([...items.map((i) => i.id), ...wishlistIds])];
    return merged.sort().join(',');
  }, [items, wishlistIds]);

  useEffect(() => {
    if (!allTrackedIdsKey) {
      setLiveProductsMap({});
      return undefined;
    }

    const controller = new AbortController();
    const ids = allTrackedIdsKey.split(',').filter(Boolean);

    productService
      .getProductsByIds(ids, { limit: ids.length, signal: controller.signal })
      .then((list) => {
        if (controller.signal.aborted) return;
        const map = {};
        list.forEach((prod) => {
          map[prod.id] = prod;
        });
        setLiveProductsMap(map);
      })
      .catch(() => {
        // Fallback gracefully to stored snapshot values
      });

    return () => controller.abort();
  }, [allTrackedIdsKey]);

  const reconciledItems = useMemo(() => {
    const liveList = Object.values(liveProductsMap);
    if (liveList.length === 0) {
      return items.map((item) => {
        const purchasable = isProductPurchasable(item);
        const stock = Math.max(0, Number(item.stock) || 0);
        return {
          ...item,
          isUnavailable: !purchasable,
          exceedsStock: purchasable && item.quantity > stock,
        };
      });
    }
    return cartService.reconcileWithInventory(items, liveList);
  }, [items, liveProductsMap]);

  const reconciledPricing = useMemo(
    () => calculateCartPricing(reconciledItems),
    [reconciledItems]
  );

  const hasUnavailableItems = reconciledItems.some((item) => item.isUnavailable);
  const hasExceedingStock = reconciledItems.some((item) => item.exceedsStock);
  const hasBlockingIssues = hasUnavailableItems || hasExceedingStock;

  const blockingMessage = hasUnavailableItems
    ? 'One or more units in your cart are sold or reserved. Remove or Save them for Later before checkout.'
    : hasExceedingStock
      ? 'One or more quantities exceed remaining stock. Adjust them before checkout.'
      : '';

  // Saved-for-Later / Wishlist products not already in the active cart
  const savedForLaterProducts = useMemo(() => {
    const inCartSet = new Set(items.map((i) => i.id));
    return wishlistEntries
      .filter((entry) => !inCartSet.has(entry.id))
      .map((entry) => liveProductsMap[entry.id] || entry.snapshot)
      .filter(Boolean)
      .slice(0, 4);
  }, [wishlistEntries, items, liveProductsMap]);

  const handleSaveForLater = useCallback(
    (item) => {
      const latest = liveProductsMap[item.id] || item;
      const res = addToWishlist(latest, { silent: true });
      removeFromCart(item.id, { silent: true });
      const label = `${item.brand || ''} ${item.model || item.name}`.trim();
      if (res.duplicate) {
        notify.info(`Removed ${label} from cart (already saved in your wishlist).`);
      } else {
        notify.success(`Saved ${label} for later in your wishlist.`);
      }
    },
    [liveProductsMap, addToWishlist, removeFromCart]
  );

  const handleMoveSavedToCart = useCallback(
    (product) => {
      const result = addToCart(product, 1, { silent: false });
      if (result.ok) {
        removeFromWishlist(product.id, { silent: true });
      }
    },
    [addToCart, removeFromWishlist]
  );

  const handleConfirmClearCart = () => {
    clearCart();
    setClearModalOpen(false);
  };

  return (
    <div className="pb-22 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-8 sm:space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'Shopping Cart' },
          ]}
        />

        {items.length === 0 ? (
          <EmptyCartState wishlistCount={wishlistCount} />
        ) : (
          <>
            {/* Header Band */}
            <header className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(52,120,255,0.22),transparent_68%)]"
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-section-heading font-extrabold text-white">
                    Shopping <span className="text-gradient-sport">Cart</span>
                  </h1>
                  <p className="text-body-copy mt-2 text-ink-secondary">
                    Review your selected items, adjust quantities, or save hardware for later.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-[var(--radius-control)] border border-white/15 bg-[#080d1b]/80 px-4 py-2.5 font-mono text-xs font-bold text-white sm:text-sm tabular-nums">
                    {totalItems} {totalItems === 1 ? 'Unit' : 'Units'} · {items.length}{' '}
                    {items.length === 1 ? 'Listing' : 'Listings'}
                  </span>

                  <button
                    type="button"
                    onClick={() => setClearModalOpen(true)}
                    className="inline-flex h-10.5 items-center gap-2 rounded-[var(--radius-control)] border border-white/16 bg-white/[0.04] px-4 text-sm font-semibold text-ink-secondary transition-all hover:border-status-error-border hover:bg-status-error-bg hover:text-status-error cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Clear Cart</span>
                  </button>
                </div>
              </div>
            </header>

            {/* Desktop 2-Column Layout: Cart Items Left (8 cols), Sticky Order Summary Right (4 cols) */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <section aria-label="Cart items" className="space-y-4 lg:col-span-8">
                {reconciledItems.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    onIncrement={incrementQuantity}
                    onDecrement={decrementQuantity}
                    onAdjustToStock={(id, stock) =>
                      updateQuantity(id, stock, { maxStockOverride: stock })
                    }
                    onRemove={removeFromCart}
                    onSaveForLater={handleSaveForLater}
                  />
                ))}
              </section>

              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <OrderSummaryCard
                  pricing={reconciledPricing}
                  hasBlockingIssues={hasBlockingIssues}
                  blockingMessage={blockingMessage}
                />
              </div>
            </div>
          </>
        )}

        {/* Quick Restore Tray: Saved for Later / Wishlist */}
        {savedForLaterProducts.length > 0 ? (
          <Reveal>
            <section
              aria-labelledby="saved-for-later-heading"
              className="border-t border-white/12 pt-10"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
                    <Heart className="h-3.5 w-3.5 fill-status-error text-status-error" aria-hidden="true" />
                    <span>Saved for Later · Wishlist</span>
                  </span>
                  <h2
                    id="saved-for-later-heading"
                    className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl"
                  >
                    Move Saved Hardware Back to Cart
                  </h2>
                </div>

                <Link
                  to={ROUTES.WISHLIST}
                  className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-cobalt"
                >
                  <span>View Full Wishlist ({wishlistCount})</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {savedForLaterProducts.map((product) => (
                  <WishlistItemCard
                    key={product.id}
                    product={product}
                    onRemove={removeFromWishlist}
                    onMoveToCart={handleMoveSavedToCart}
                  />
                ))}
              </div>
            </section>
          </Reveal>
        ) : null}
      </div>

      {/* Clear Cart Confirmation Modal */}
      <Modal
        isOpen={clearModalOpen}
        onClose={() => setClearModalOpen(false)}
        title="Clear Shopping Cart?"
        description="This will remove all hardware listings from your active cart. Saved wishlist items will remain intact."
        footer={
          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" size="sm" onClick={() => setClearModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmClearCart}>
              Yes, Clear Cart
            </Button>
          </div>
        }
      >
        <p className="text-sm text-ink-secondary">
          You currently have <strong className="text-white">{totalItems}</strong>{' '}
          {totalItems === 1 ? 'unit' : 'units'} across{' '}
          <strong className="text-white">{items.length}</strong>{' '}
          {items.length === 1 ? 'listing' : 'listings'}.
        </p>
      </Modal>
    </div>
  );
}
